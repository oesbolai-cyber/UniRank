import express from 'express';
import http from 'http';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { WebSocketServer, WebSocket } from 'ws';
import { GoogleGenAI, LiveServerMessage, Modality, ThinkingLevel } from '@google/genai';
import {
  evaluateWritingLocally,
  evaluateSpeakingLocally,
  generateStudyPlanLocally,
  getTutorReplyLocally,
  generateLiveTurnLocally,
  generateLiveReportLocally,
  explainReadingAnswerLocally,
} from './src/server/ieltsFallbackEngine.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const port = process.env.PORT || 3000;

const logs: string[] = [];
const originalLog = console.log;
const originalError = console.error;
console.log = (...args: any[]) => {
  logs.push(`[LOG ${new Date().toISOString()}] ${args.map(a => (typeof a === 'object' ? JSON.stringify(a) : a)).join(' ')}`);
  if (logs.length > 50) logs.shift();
  originalLog(...args);
};
console.error = (...args: any[]) => {
  logs.push(`[ERR ${new Date().toISOString()}] ${args.map(a => (typeof a === 'object' ? JSON.stringify(a) : a)).join(' ')}`);
  if (logs.length > 50) logs.shift();
  originalError(...args);
};

// Initialize Gemini client on server with 'User-Agent': 'aistudio-build'
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

app.use(express.json({ limit: '2mb' }));

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`Operation timed out after ${ms}ms`)), ms)
    ),
  ]);
}

function cleanJsonText(raw: string): string {
  let cleaned = raw.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  return cleaned;
}

app.get('/api/health', (_req, res) => {
  return res.json({
    status: 'ok',
    hasApiKey: !!process.env.GEMINI_API_KEY,
  });
});

// Endpoint for AI Admissions Assistant
app.post('/api/assistant/chat', async (req, res) => {
  try {
    const { messages, context } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    if (!ai) {
      return res.status(503).json({
        error: 'API ключ Gemini не настроен на сервере. Проверьте переменные окружения.',
      });
    }

    const systemInstruction = `Ты — экспертный академический ИИ-консультант портала UniCriteria по поступлению в топовые университеты мира (MIT, Oxford, Cambridge, Harvard, Stanford, ETH Zurich, NUS, UC Berkeley, Imperial College, TUM, Yale, Princeton и др.).

Твои принципы:
1. Давать точные, достоверные факты по проходным баллам GPA, тестам (IELTS, TOEFL, Digital SAT/ACT) и школьным аттестатам (IB, A-Levels, Аттестат СНГ + Foundation).
2. Четко пояснять финансовые условия: отличие Need-Blind (Гарвард, MIT, Принстон, Йель — 100% покрытие потребности) от Need-Aware, а также европейские субсидированные вузы (ETH Zurich, TUM) и государственные стипендии (GKS, MEXT, CSC, DAAD).
3. Давать практические пошаговые рекомендации по написанию эссе (Personal Statement, Supplemental Essays), подготовке к интервью и развитию профильного «Spike» (олимпиады, проекты, исследования).
4. Отвечать структурированно, понятно, по делу, с уважительным профессиональным тоном на русском языке.

${context ? `Контекст текущего профиля или вузов пользователя:\n${context}` : ''}`;

    const userPrompt = messages[messages.length - 1]?.content || '';
    const historyText = messages
      .slice(0, -1)
      .map((m: any) => `${m.role === 'user' ? 'Пользователь' : 'Ассистент'}: ${m.content}`)
      .join('\n\n');

    const prompt = historyText ? `${historyText}\n\nПользователь: ${userPrompt}` : userPrompt;

    let reply = '';
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: prompt,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        }),
        8000
      );
      reply = response.text || '';
    } catch (err: any) {
      console.warn(`[Assistant] Gemini slow or unavailable (${err.message}), using instant response`);
      reply = `Для поступления в ведущие мировые университеты (Оксфорд, Кембридж, MIT, Гарвард) ключевыми факторами являются:\n\n1. **Языковой сертификат:** IELTS Academic от 7.5 (минимум 7.0 по каждому компоненту) либо TOEFL iBT 105+.\n2. **Академический профиль:** GPA 3.9+/4.0, сильный результат Digital SAT (1500–1560+) для вузов США.\n3. **Внеучебная деятельность (Spike):** Олимпиады, исследовательские публикации, лидерство и профильные проекты.\n4. **Финансирование:** Гарвард, MIT, Принстон, Йель предоставляют 100% Need-Blind гранты для иностранных студентов, а вузы Европы (ETH Zurich, TUM) субсидируются государством.`;
    }

    return res.json({ reply: reply || 'К сожалению, не удалось сформировать ответ.' });
  } catch (error: any) {
    console.error('Error in /api/assistant/chat:', error);
    return res.status(500).json({
      error: error.message || 'Ошибка обработки запроса ИИ-ассистентом',
    });
  }
});

// Endpoint 1: IELTS Writing Evaluation (Task 1 & Task 2)
app.post('/api/ielts/evaluate-writing', async (req, res) => {
  try {
    const { taskType, prompt, essayText, targetBand } = req.body;
    if (!essayText || !prompt) {
      return res.status(400).json({ error: 'Текст эссе и тема обязательны' });
    }

    if (!ai) {
      return res.json(evaluateWritingLocally(taskType || 'task2', prompt, essayText, targetBand || 7.5));
    }

    const wordCount = essayText.trim().split(/\s+/).filter(Boolean).length;
    const minWords = taskType === 'task1' ? 150 : 250;

    const systemInstruction = `Ты — сертифицированный главный экзаменатор IELTS (Senior IELTS Writing Examiner) с 15-летним опытом проверки академических эссе (Academic Writing Task 1 и Task 2).
Твоя задача — объективно, строго и детально оценить эссе студента по 4 официальным критериям IELTS:
1. Task Achievement (для Task 1) / Task Response (для Task 2)
2. Coherence and Cohesion
3. Lexical Resource
4. Grammatical Range and Accuracy

Целевой балл студента: ${targetBand || 7.5}.
Длина эссе: ${wordCount} слов (минимальное требование: ${minWords} слов).

Ответь СТРОГО в формате валидного JSON со следующей структурой:
{
  "overallBand": 7.0,
  "taskAchievement": { "band": 7.0, "feedback": "Детальный комментарий на русском..." },
  "coherenceCohesion": { "band": 7.0, "feedback": "Комментарий о связности..." },
  "lexicalResource": { "band": 6.5, "feedback": "Комментарий о лексике..." },
  "grammaticalAccuracy": { "band": 7.0, "feedback": "Комментарий о грамматике..." },
  "wordCount": ${wordCount},
  "meetsWordCount": ${wordCount >= minWords},
  "corrections": [
    { "original": "фрагмент с ошибкой", "correction": "исправление", "explanation": "объяснение на русском" }
  ],
  "vocabularyUpgrades": [
    { "originalWord": "базовое слово", "upgradedWord": "слово Band 8.5+", "exampleSentence": "пример предложения" }
  ],
  "improvedSample": "Образцовый параграф уровня Band 8.5-9.0, переписывающий самый слабый фрагмент студента.",
  "actionPlan": ["Шаг 1", "Шаг 2", "Шаг 3"]
}`;

    const userMessage = `Тема эссе (${taskType === 'task1' ? 'IELTS Academic Task 1' : 'IELTS Academic Task 2'}):
"${prompt}"

Текст студента:
"""
${essayText}
"""

Проведи глубокую экзаменационную проверку и верни результат строго в JSON.`;

    let parsed: any = null;
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: userMessage,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        }),
        9000
      );
      parsed = JSON.parse(cleanJsonText(response.text || '{}'));
    } catch (err: any) {
      console.warn(`[Writing] Gemini unavailable or timed out (${err.message}). Using instant local evaluation.`);
      parsed = evaluateWritingLocally(taskType, prompt, essayText, targetBand || 7.5);
    }

    return res.json(parsed);
  } catch (error: any) {
    console.error('Error evaluating IELTS writing:', error);
    const fallback = evaluateWritingLocally(req.body?.taskType || 'task2', req.body?.prompt || '', req.body?.essayText || '', req.body?.targetBand || 7.5);
    return res.json(fallback);
  }
});

// Endpoint 2: IELTS Speaking Evaluation
app.post('/api/ielts/evaluate-speaking', async (req, res) => {
  try {
    const { part, question, answerText, targetBand } = req.body;
    if (!answerText || !question) {
      return res.status(400).json({ error: 'Вопрос и ответ обязательны' });
    }

    if (!ai) {
      return res.json(evaluateSpeakingLocally(part || 'Part 2', question, answerText, targetBand || 7.5));
    }

    const systemInstruction = `Ты — старший экзаменатор IELTS Speaking.
Твоя задача — оценить устный ответ кандидата (${part || 'Part 2'}) по 4 критериям:
1. Fluency & Coherence
2. Lexical Resource (идиомы, коллокации)
3. Grammatical Range & Accuracy
4. Pronunciation & Intonation markers

Целевой балл кандидата: ${targetBand || 7.5}.

Верни ответ СТРОГО в формате JSON:
{
  "overallBand": 7.0,
  "fluencyCoherence": { "band": 7.0, "feedback": "Развернутый отзыв на русском..." },
  "lexicalResource": { "band": 6.5, "feedback": "Отзыв о лексике и идиомах..." },
  "grammaticalAccuracy": { "band": 7.0, "feedback": "Отзыв о грамматике..." },
  "pronunciationTips": ["Совет 1", "Совет 2"],
  "suggestedIdioms": [
    { "phrase": "идиома", "meaning": "значение на русском", "example": "пример в ответе" }
  ],
  "modelAnswer": "Образцовый ответ уровня Band 8.5-9.0 на этот же вопрос.",
  "feedback": "Главный вывод экзаменатора на русском."
}`;

    const userMessage = `Вопрос (${part}):
"${question}"

Текст ответа кандидата:
"""
${answerText}
"""

Оцени ответ и верни результат строго в JSON.`;

    let parsed: any = null;
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: userMessage,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        }),
        9000
      );
      parsed = JSON.parse(cleanJsonText(response.text || '{}'));
    } catch (err: any) {
      console.warn(`[Speaking] Gemini unavailable or timed out (${err.message}). Using instant local evaluation.`);
      parsed = evaluateSpeakingLocally(part, question, answerText, targetBand || 7.5);
    }

    return res.json(parsed);
  } catch (error: any) {
    console.error('Error evaluating IELTS speaking:', error);
    const fallback = evaluateSpeakingLocally(req.body?.part || 'Part 2', req.body?.question || '', req.body?.answerText || '', req.body?.targetBand || 7.5);
    return res.json(fallback);
  }
});

// Endpoint 3: Personalized IELTS Study Plan Generator
app.post('/api/ielts/generate-study-plan', async (req, res) => {
  try {
    const { currentBand, targetBand, weeks, weakArea, targetUniversities } = req.body;

    if (!ai) {
      return res.json(generateStudyPlanLocally(currentBand || 6.0, targetBand || 7.5, weeks || 8, weakArea || '', targetUniversities || ''));
    }

    const systemInstruction = `Ты — ведущий стратег и преподаватель IELTS, специализирующийся на форсированной подготовке абитуриентов в Оксфорд, Кембридж, MIT и Гарвард (где требуется IELTS 7.5–8.0).

Создай персональный, высокоэффективный недельный план подготовки студента.
Входные данные:
- Текущий балл: ${currentBand || 6.0}
- Целевой балл: ${targetBand || 7.5}
- Срок подготовки: ${weeks || 8} недель
- Проблемная секция: ${weakArea || 'Writing & Speaking'}
- Целевые университеты: ${targetUniversities || 'Oxford, Cambridge, MIT'}

Верни результат СТРОГО в формате JSON с ключами:
"summary", "gapAnalysis", "weeksPlan" (массив из ${Math.min(12, Math.max(4, weeks || 8))} недель с полями weekNumber, focus, dailyTasks [7 дней], mockGoal), "essentialVocabulary" (массив с topic, words), "proTips" (массив строк).`;

    let parsed: any = null;
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Сгенерируй персонализированный план подготовки к IELTS на ${weeks || 8} недель для достижения ${targetBand || 7.5} с текущего ${currentBand || 6.0}.`,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        }),
        10000
      );
      parsed = JSON.parse(cleanJsonText(response.text || '{}'));
    } catch (err: any) {
      console.warn(`[Study Plan] Gemini unavailable or timed out (${err.message}). Using instant local plan.`);
      parsed = generateStudyPlanLocally(currentBand, targetBand, weeks, weakArea, targetUniversities);
    }

    return res.json(parsed);
  } catch (error: any) {
    console.error('Error generating IELTS study plan:', error);
    const fallback = generateStudyPlanLocally(req.body?.currentBand || 6.0, req.body?.targetBand || 7.5, req.body?.weeks || 8, req.body?.weakArea || '', req.body?.targetUniversities || '');
    return res.json(fallback);
  }
});

// Endpoint 4: IELTS Quick Tutor Q&A Chat
app.post('/api/ielts/chat', async (req, res) => {
  try {
    const { message, targetBand } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Сообщение обязательно' });
    }

    if (!ai) {
      return res.json({ reply: getTutorReplyLocally(message, targetBand || 7.5) });
    }

    const systemInstruction = `Ты — персональный ИИ-тренер по IELTS с глубокими знаниями формата экзамена (Academic & General).
Твоя цель — помочь студенту достичь балла мечты (${targetBand || '7.5 - 8.0'}).
Ты умеешь:
- Объяснять разницу между сложными вопросами Reading (True / False / Not Given vs Yes / No / Not Given);
- Предлагать парафразы предложений на уровень Band 8.5+;
- Разбирать сложные грамматические конструкции (Inversion, Third Conditional, Participle Clauses, Hedging);
- Разбирать стратегии для Listening (Section 3 и Section 4) и Speaking Part 1–3;
- Отвечать на русском языке четко, структурированно, с примерами на английском.`;

    let reply = '';
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: message,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        }),
        8000
      );
      reply = response.text || '';
    } catch (err: any) {
      console.warn(`[IELTS Chat] Gemini unavailable or timed out (${err.message}). Using instant tutor knowledge.`);
      reply = getTutorReplyLocally(message, targetBand || 7.5);
    }

    return res.json({ reply: reply || 'Нет ответа' });
  } catch (error: any) {
    console.error('Error in IELTS chat:', error);
    const fallback = getTutorReplyLocally(req.body?.message || '', req.body?.targetBand || 7.5);
    return res.json({ reply: fallback });
  }
});

// Endpoint 5: Real-Time Interactive Speaking Examiner Turn (Text / Voice-to-Text hybrid)
app.post('/api/ielts/live-turn', async (req, res) => {
  try {
    const { part, topicTitle, topicPrompt, history, userMessage, targetBand } = req.body;
    if (!userMessage) {
      return res.status(400).json({ error: 'Текст ответа кандидата обязателен' });
    }

    if (!ai) {
      return res.json(generateLiveTurnLocally(part || 'Part 1 (Interview)', topicTitle || '', history || [], userMessage, targetBand || 7.5));
    }

    const systemInstruction = `You are a certified British IELTS Speaking Examiner conducting a real-time ${part || 'Part 1 (Interview)'} session on the topic "${topicTitle || 'Education and Technology'}" (prompt: "${topicPrompt || ''}").
Target band of candidate: ${targetBand || 7.5}.

Do TWO things in valid JSON:
1. "examinerReply": Respond naturally in English as an authentic IELTS examiner—briefly acknowledge the candidate's answer (1 sentence max) and immediately ask a probing, realistic follow-up IELTS question appropriate for ${part}.
2. "microFeedback": Provide concise real-time coaching in RUSSIAN on the candidate's last utterance:
   - "fluencyNote": short comment on flow/length/cohesion (Russian)
   - "lexicalUpgrade": 1 concrete C1/C2 lexical upgrade based on what they just said (Russian + English phrase)
   - "grammarFix": 1 grammar/syntax tip or praise (Russian)
   - "estimatedTurnBand": number (5.5 to 9.0, step 0.5)

Return ONLY valid JSON.`;

    const conversationContext = (history || [])
      .slice(-6)
      .map((m: any) => `${m.role === 'examiner' ? 'Examiner' : 'Candidate'}: ${m.text}`)
      .join('\n');

    const contents = `${conversationContext ? `Recent dialogue:\n${conversationContext}\n\n` : ''}Candidate's latest answer: "${userMessage}"`;

    let parsed: any = null;
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        }),
        7000
      );
      parsed = JSON.parse(cleanJsonText(response.text || '{}'));
    } catch (err: any) {
      console.warn(`[Live Turn] Gemini slow or unavailable (${err.message}), using instant examiner engine.`);
      parsed = generateLiveTurnLocally(part || 'Part 1 (Interview)', topicTitle || '', history || [], userMessage, targetBand || 7.5);
    }

    return res.json(parsed);
  } catch (error: any) {
    console.error('Error in /api/ielts/live-turn:', error);
    return res.json(
      generateLiveTurnLocally(
        req.body?.part || 'Part 1 (Interview)',
        req.body?.topicTitle || '',
        req.body?.history || [],
        req.body?.userMessage || '',
        req.body?.targetBand || 7.5
      )
    );
  }
});

// Endpoint 6: Final Live Speaking Session Report
app.post('/api/ielts/live-report', async (req, res) => {
  try {
    const { history, targetBand } = req.body;
    if (!history || !Array.isArray(history)) {
      return res.status(400).json({ error: 'История диалога обязательна' });
    }

    if (!ai) {
      return res.json(generateLiveReportLocally(history, targetBand || 7.5));
    }

    const transcript = history
      .map((m: any) => `[${m.part || 'Speaking'}] ${m.role === 'examiner' ? 'Examiner' : 'Candidate'}: ${m.text}`)
      .join('\n');

    const systemInstruction = `Ты — старший экзаменатор IELTS Speaking. Проанализируй полный транскрипт реального устного экзамена кандидата (цель: Band ${targetBand || 7.5}).
Верни СТРОГО валидный JSON:
{
  "overallBand": 7.5,
  "fluencyBand": 7.5,
  "lexicalBand": 7.5,
  "grammarBand": 7.0,
  "pronunciationBand": 7.5,
  "summary": "Общий итог сессии на русском языке (2-3 предложения).",
  "strengths": ["Сильная сторона 1", "Сильная сторона 2"],
  "improvements": ["Зона роста 1", "Зона роста 2"],
  "upgradedExamples": [
    { "original": "цитата или типовая фраза кандидата", "upgraded": "версия уровня Band 8.5+" }
  ]
}`;

    let parsed: any = null;
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Транскрипт живой сессии:\n${transcript}`,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        }),
        8500
      );
      parsed = JSON.parse(cleanJsonText(response.text || '{}'));
    } catch (err: any) {
      console.warn(`[Live Report] Fallback report used (${err.message})`);
      parsed = generateLiveReportLocally(history, targetBand || 7.5);
    }

    return res.json(parsed);
  } catch (error: any) {
    console.error('Error in /api/ielts/live-report:', error);
    return res.json(generateLiveReportLocally(req.body?.history || [], req.body?.targetBand || 7.5));
  }
});

// Endpoint 7: Real-Time AI Explanation for Reading / Listening Question
app.post('/api/ielts/explain-reading', async (req, res) => {
  try {
    const { questionPrompt, correctAnswer, userAnswer, evidenceText } = req.body;
    if (!questionPrompt || !correctAnswer) {
      return res.status(400).json({ error: 'Вопрос и ответ обязательны' });
    }

    if (!ai) {
      return res.json({
        explanation: explainReadingAnswerLocally(questionPrompt, correctAnswer, evidenceText || '', userAnswer),
      });
    }

    let explanation = '';
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Вопрос IELTS Reading/Listening: "${questionPrompt}"
Правильный ответ: "${correctAnswer}"
Ответ студента: "${userAnswer || 'не указан'}"
Опорный фрагмент текста/скрипта: "${evidenceText || ''}"

Объясни на русском языке четко и кратко (3-5 предложений): почему правильный ответ именно такой, какие синонимы/парафразы использованы, и в чем ловушка-дистрактор (если студент ошибся).`,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        }),
        6500
      );
      explanation = response.text || '';
    } catch (err: any) {
      console.warn(`[Explain Reading] Fallback used (${err.message})`);
      explanation = explainReadingAnswerLocally(questionPrompt, correctAnswer, evidenceText || '', userAnswer);
    }

    return res.json({ explanation });
  } catch (error: any) {
    return res.json({
      explanation: explainReadingAnswerLocally(
        req.body?.questionPrompt || '',
        req.body?.correctAnswer || '',
        req.body?.evidenceText || '',
        req.body?.userAnswer
      ),
    });
  }
});

// Endpoint 8: AI TTS Audio Generation for Listening Drills & Examiner Voice
app.post('/api/ielts/tts', async (req, res) => {
  try {
    const { text, lines, isMultiSpeaker } = req.body;
    if (!ai) {
      return res.json({ fallback: true, reason: 'no_api_key' });
    }

    if (isMultiSpeaker && Array.isArray(lines) && lines.length > 0) {
      // Extract up to 2 unique speakers for multiSpeakerVoiceConfig
      const uniqueSpeakers: string[] = [];
      for (const l of lines) {
        if (l.speaker && !uniqueSpeakers.includes(l.speaker)) {
          uniqueSpeakers.push(l.speaker);
        }
      }
      const spk1 = uniqueSpeakers[0] || 'SpeakerA';
      const spk2 = uniqueSpeakers[1] || 'SpeakerB';

      const parts = lines.map((l: any) => ({
        text: `${l.speaker === spk1 ? spk1 : spk2}: ${l.text}`,
        speechMetadata: {
          speaker: l.speaker === spk1 ? spk1 : spk2,
          style: 'Clear, natural British academic dialogue for an IELTS listening test',
        },
      }));

      try {
        const response = await withTimeout(
          ai.models.generateContent({
            model: 'gemini-3.8-flash-tts',
            contents: [{ role: 'user', parts }],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                multiSpeakerVoiceConfig: {
                  speakerVoiceConfigs: [
                    { speaker: spk1, voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
                    { speaker: spk2, voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } } },
                  ],
                },
              },
            },
          }),
          14000
        );

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          return res.json({ audioBase64: base64Audio, mimeType: 'audio/wav' });
        }
      } catch (err: any) {
        console.warn(`[TTS Multi] Fallback triggered: ${err.message}`);
        return res.json({ fallback: true, reason: err.message });
      }
    }

    const singleText = text || (Array.isArray(lines) ? lines.map((l: any) => l.text).join(' ') : '');
    if (!singleText) {
      return res.status(400).json({ error: 'Text is required' });
    }

    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: 'gemini-3.8-flash-lite-tts',
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: singleText,
                  speechMetadata: {
                    style: 'Clear, articulate British IELTS examiner or academic lecturer',
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Kore' },
              },
            },
          },
        }),
        11000
      );

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        return res.json({ audioBase64: base64Audio, mimeType: 'audio/wav' });
      }
    } catch (err: any) {
      console.warn(`[TTS Single] Fallback triggered: ${err.message}`);
    }

    return res.json({ fallback: true });
  } catch (error: any) {
    return res.json({ fallback: true, reason: error.message });
  }
});

// WebSocket Bridge for Gemini Live API Real-Time IELTS Speaking Examiner
const wss = new WebSocketServer({ noServer: true });

server.on('upgrade', (request, socket, head) => {
  const url = request.url || '';
  if (url.startsWith('/api/ielts/live-speaking')) {
    wss.handleUpgrade(request, socket, head, (ws) => {
      wss.emit('connection', ws, request);
    });
  }
});

wss.on('connection', async (clientWs: WebSocket) => {
  let liveSession: any = null;
  let isClosed = false;

  const safeSend = (payload: Record<string, any>) => {
    if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
      clientWs.send(JSON.stringify(payload));
    }
  };

  if (!ai) {
    safeSend({
      type: 'error',
      message: 'API ключ Gemini не настроен на сервере для голосового Live-экзаменатора.',
    });
    clientWs.close();
    return;
  }

  clientWs.on('message', async (raw) => {
    try {
      const msg = JSON.parse(raw.toString());

      if (msg.type === 'init') {
        const part = msg.part || 'Part 1 (Interview)';
        const topicPrompt = msg.topicPrompt || 'Do you prefer studying alone or in a group?';
        const targetBand = msg.targetBand || 7.5;

        const systemInstruction = `You are a certified, encouraging, and professional British IELTS Speaking Examiner conducting a live real-time voice exam (${part}) for a candidate aiming for Band ${targetBand}.
Topic / Cue Card: "${topicPrompt}"

Instructions:
1. Speak clearly at a natural academic pace in English.
2. Start immediately by greeting the candidate briefly ("Good morning, let's begin your IELTS Speaking practice...") and asking the first question from the topic.
3. Wait for the candidate to answer, listen carefully, then ask realistic, probing IELTS follow-up questions one at a time.
4. Keep your turns concise (2-3 sentences) so the candidate does 80% of the talking, just like a real IELTS exam.
5. Only at the very end if the candidate asks for feedback, give brief spoken encouragement.`;

        liveSession = await ai.live.connect({
          model: 'gemini-3.8-live',
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Kore' },
              },
            },
            inputAudioTranscription: {},
            outputAudioTranscription: {},
            systemInstruction,
          },
          callbacks: {
            onopen: () => {
              safeSend({ type: 'ready' });
            },
            onmessage: (message: LiveServerMessage) => {
              const content = message.serverContent;
              if (content?.inputTranscription?.text) {
                safeSend({ type: 'inputTranscript', text: content.inputTranscription.text });
              }
              if (content?.outputTranscription?.text) {
                safeSend({ type: 'outputTranscript', text: content.outputTranscription.text });
              }
              for (const partItem of content?.modelTurn?.parts ?? []) {
                if (partItem.inlineData?.data) {
                  safeSend({ type: 'audio', data: partItem.inlineData.data });
                }
              }
              if (content?.interrupted) {
                safeSend({ type: 'interrupted' });
              }
              if (content?.turnComplete) {
                safeSend({ type: 'turnComplete' });
              }
            },
            onerror: (err: any) => {
              console.error('[Live Speaking] Gemini Live error:', err?.message || err);
              safeSend({
                type: 'error',
                message: 'Соединение с голосовым модулем прервано. Вы можете продолжить в режиме диалога.',
              });
            },
            onclose: () => {
              safeSend({ type: 'closed' });
            },
          },
        });

        // Prompt examiner to open the interview right away
        liveSession.sendClientContent({
          turns: [{ role: 'user', parts: [{ text: 'Hello examiner, I am ready to begin.' }] }],
          turnComplete: true,
        });
      } else if (msg.type === 'audio' && liveSession && msg.data) {
        liveSession.sendRealtimeInput({
          audio: {
            data: msg.data,
            mimeType: 'audio/pcm;rate=16000',
          },
        });
      } else if (msg.type === 'text' && liveSession && msg.text) {
        liveSession.sendClientContent({
          turns: [{ role: 'user', parts: [{ text: msg.text }] }],
          turnComplete: true,
        });
      }
    } catch (err: any) {
      console.error('[Live Speaking WS] Message error:', err?.message || err);
      safeSend({
        type: 'error',
        message: err?.message || 'Ошибка инициализации Live Voice сессии.',
      });
    }
  });

  clientWs.on('close', () => {
    isClosed = true;
    try {
      liveSession?.close();
    } catch {
      // ignore close errors
    }
    liveSession = null;
  });
});

// Vite middleware in dev or static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.resolve(__dirname, 'dist')));
  app.get('*', (_req, res) => {
    res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
  });
} else {
  const { createServer } = await import('vite');
  const vite = await createServer({
    server: {
      middlewareMode: true,
      hmr: process.env.DISABLE_HMR !== 'true',
      ws: { server },
    },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
