import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  AlertCircle,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  ListChecks,
  Mic,
  MicOff,
  PenTool,
  Radio,
  RotateCcw,
  Send,
  Sparkles,
  Trophy,
  Volume2,
} from 'lucide-react';
import {
  IeltsWritingEvaluation,
  IeltsSpeakingEvaluation,
  IeltsStudyPlan,
} from '../types/ielts';
import { WRITING_PROMPTS, SPEAKING_TOPICS } from '../data/ieltsContent';
import { RealTimeTrainingHub } from './ielts/RealTimeTrainingHub';
import { VocabularyGrammarVault } from './ielts/VocabularyGrammarVault';

interface IeltsCoachProps {
  defaultTargetBand?: number;
  shortlistedUniNames?: string[];
}

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

export const IeltsCoach: React.FC<IeltsCoachProps> = ({
  defaultTargetBand = 7.5,
  shortlistedUniNames = [],
}) => {
  const [activeTab, setActiveTab] = useState<
    'realtime' | 'writing' | 'speaking' | 'vault' | 'plan' | 'tutor'
  >('realtime');
  const [targetBand, setTargetBand] = useState<number>(defaultTargetBand);

  // --- WRITING STATE ---
  const [writingFilter, setWritingFilter] = useState<'all' | 'task1' | 'task2'>('all');
  const filteredWritingPrompts = useMemo(() => {
    if (writingFilter === 'all') return WRITING_PROMPTS;
    return WRITING_PROMPTS.filter((p) => p.type === writingFilter);
  }, [writingFilter]);

  const [selectedPromptId, setSelectedPromptId] = useState<string>(WRITING_PROMPTS[0].id);
  const currentPromptObj = useMemo(
    () => WRITING_PROMPTS.find((p) => p.id === selectedPromptId) || WRITING_PROMPTS[0],
    [selectedPromptId]
  );

  const [customPrompt, setCustomPrompt] = useState('');
  const [useCustomPrompt, setUseCustomPrompt] = useState(false);
  const [essayText, setEssayText] = useState('');
  const [isEvaluatingWriting, setIsEvaluatingWriting] = useState(false);
  const [writingEvalStep, setWritingEvalStep] = useState(0);
  const [writingResult, setWritingResult] = useState<IeltsWritingEvaluation | null>(null);
  const [writingError, setWritingError] = useState('');

  // Writing exam timer
  const [writingTimerSec, setWritingTimerSec] = useState(currentPromptObj.recommendedMinutes * 60);
  const [isWritingTimerRunning, setIsWritingTimerRunning] = useState(false);

  useEffect(() => {
    setWritingTimerSec(currentPromptObj.recommendedMinutes * 60);
    setIsWritingTimerRunning(false);
  }, [currentPromptObj.id, currentPromptObj.recommendedMinutes]);

  useEffect(() => {
    if (!isWritingTimerRunning) return;
    const id = window.setInterval(() => {
      setWritingTimerSec((s) => {
        if (s <= 1) {
          setIsWritingTimerRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isWritingTimerRunning]);

  // --- SPEAKING STATE ---
  const [speakingPartFilter, setSpeakingPartFilter] = useState<'all' | 'Part 1' | 'Part 2' | 'Part 3'>('all');
  const filteredSpeakingTopics = useMemo(() => {
    if (speakingPartFilter === 'all') return SPEAKING_TOPICS;
    return SPEAKING_TOPICS.filter((t) => t.part.includes(speakingPartFilter));
  }, [speakingPartFilter]);

  const [selectedSpeakingId, setSelectedSpeakingId] = useState<string>(SPEAKING_TOPICS[0].id);
  const currentSpeakingObj = useMemo(
    () => SPEAKING_TOPICS.find((t) => t.id === selectedSpeakingId) || SPEAKING_TOPICS[0],
    [selectedSpeakingId]
  );

  const [speakingAnswer, setSpeakingAnswer] = useState('');
  const [isEvaluatingSpeaking, setIsEvaluatingSpeaking] = useState(false);
  const [speakingResult, setSpeakingResult] = useState<IeltsSpeakingEvaluation | null>(null);
  const [speakingError, setSpeakingError] = useState('');
  const [prepSeconds, setPrepSeconds] = useState(60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [talkSeconds, setTalkSeconds] = useState(120);
  const [isTalkTimerRunning, setIsTalkTimerRunning] = useState(false);
  const [isSpeakingDictating, setIsSpeakingDictating] = useState(false);
  const timerRef = useRef<number | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = window.setInterval(() => {
        setPrepSeconds((sec) => {
          if (sec <= 1) {
            setIsTimerRunning(false);
            return 0;
          }
          return sec - 1;
        });
      }, 1000);
    } else if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isTimerRunning]);

  useEffect(() => {
    if (!isTalkTimerRunning) return;
    const id = window.setInterval(() => {
      setTalkSeconds((sec) => {
        if (sec <= 1) {
          setIsTalkTimerRunning(false);
          return 0;
        }
        return sec - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isTalkTimerRunning]);

  // --- STUDY PLAN STATE ---
  const [currentBand, setCurrentBand] = useState(6.0);
  const [planWeeks, setPlanWeeks] = useState(8);
  const [weakArea, setWeakArea] = useState('Writing Task 2 & Speaking');
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [studyPlanResult, setStudyPlanResult] = useState<IeltsStudyPlan | null>(null);
  const [completedPlanTasks, setCompletedPlanTasks] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('unicriteria_ielts_plan_tasks');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('unicriteria_ielts_plan_tasks', JSON.stringify(completedPlanTasks));
    } catch {
      // ignore
    }
  }, [completedPlanTasks]);

  const togglePlanTask = (taskKey: string) => {
    setCompletedPlanTasks((prev) => ({ ...prev, [taskKey]: !prev[taskKey] }));
  };

  // --- TUTOR CHAT STATE ---
  const [tutorMessage, setTutorMessage] = useState('');
  const [tutorChatLog, setTutorChatLog] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([
    {
      sender: 'bot',
      text: 'Привет! Я твой персональный IELTS-тренер. Спроси меня о чем угодно: как перефразировать аргумент на Band 8.5+, в чем разница между True и Not Given, как ловить дистракторы в Listening или как оформить Overview в Task 1.',
    },
  ]);
  const [isTutorThinking, setIsTutorThinking] = useState(false);

  const quickTutorPrompts = [
    'В чем разница между True, False и Not Given в Reading?',
    'Как написать идеальный Overview в Academic Task 1?',
    'Дай 3 грамматические инверсии для Band 8.5+',
    'Как не попадаться на дистракторы в Listening Section 3–4?',
    'Как говорить без пауз в Speaking Part 2?',
  ];

  // Fast memoized word count
  const wordCount = useMemo(() => {
    return essayText.trim().split(/\s+/).filter(Boolean).length;
  }, [essayText]);

  const activePromptText = useCustomPrompt ? customPrompt : currentPromptObj.prompt;
  const minWordsRequired = (useCustomPrompt ? 'task2' : currentPromptObj.type) === 'task1' ? 150 : 250;

  // --- EVALUATION STEP ANIMATION ---
  useEffect(() => {
    let stepInterval: number;
    if (isEvaluatingWriting) {
      setWritingEvalStep(1);
      stepInterval = window.setInterval(() => {
        setWritingEvalStep((prev) => (prev < 3 ? prev + 1 : prev));
      }, 900);
    } else {
      setWritingEvalStep(0);
    }
    return () => clearInterval(stepInterval);
  }, [isEvaluatingWriting]);

  // --- HANDLERS ---
  const handleEvaluateWriting = async () => {
    if (!essayText.trim() || !activePromptText.trim() || isEvaluatingWriting) return;
    setIsEvaluatingWriting(true);
    setWritingError('');

    try {
      const res = await fetch('/api/ielts/evaluate-writing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskType: useCustomPrompt ? 'task2' : currentPromptObj.type,
          prompt: activePromptText,
          essayText,
          targetBand,
        }),
      });

      if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
      const data: IeltsWritingEvaluation = await res.json();
      setWritingResult(data);
    } catch (err: any) {
      setWritingError(err.message || 'Не удалось оценить эссе');
    } finally {
      setIsEvaluatingWriting(false);
    }
  };

  const handleEvaluateSpeaking = async () => {
    if (!speakingAnswer.trim() || isEvaluatingSpeaking) return;
    setIsEvaluatingSpeaking(true);
    setSpeakingError('');

    try {
      const res = await fetch('/api/ielts/evaluate-speaking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          part: currentSpeakingObj.part,
          question: currentSpeakingObj.prompt,
          answerText: speakingAnswer,
          targetBand,
        }),
      });

      if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
      const data: IeltsSpeakingEvaluation = await res.json();
      setSpeakingResult(data);
    } catch (err: any) {
      setSpeakingError(err.message || 'Не удалось оценить ответ');
    } finally {
      setIsEvaluatingSpeaking(false);
    }
  };

  const toggleSpeakingDictation = () => {
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      setSpeakingError('Голосовой ввод не поддерживается вашим браузером. Вы можете ввести транскрипт вручную или перейти в Live-экзаменатор.');
      return;
    }

    if (isSpeakingDictating && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsSpeakingDictating(false);
      return;
    }

    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.continuous = true;
    rec.interimResults = false;
    rec.onresult = (event: any) => {
      let txt = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          txt += event.results[i][0].transcript + ' ';
        }
      }
      if (txt.trim()) {
        setSpeakingAnswer((prev) => (prev ? `${prev} ${txt.trim()}` : txt.trim()));
      }
    };
    rec.onerror = () => setIsSpeakingDictating(false);
    rec.onend = () => setIsSpeakingDictating(false);
    recognitionRef.current = rec;
    rec.start();
    setIsSpeakingDictating(true);
  };

  const speakPromptAloud = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = 'en-GB';
      window.speechSynthesis.speak(utt);
    }
  };

  const handleGeneratePlan = async () => {
    if (isGeneratingPlan) return;
    setIsGeneratingPlan(true);

    try {
      const res = await fetch('/api/ielts/generate-study-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentBand,
          targetBand,
          weeks: planWeeks,
          weakArea,
          targetUniversities:
            shortlistedUniNames.length > 0 ? shortlistedUniNames.join(', ') : 'Oxford, Cambridge, MIT',
        }),
      });

      if (!res.ok) throw new Error('Не удалось сгенерировать план');
      const data: IeltsStudyPlan = await res.json();
      setStudyPlanResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  const handleSendTutorMessage = async (customMsg?: string) => {
    const msg = (customMsg ?? tutorMessage).trim();
    if (!msg || isTutorThinking) return;
    if (!customMsg) setTutorMessage('');
    setTutorChatLog((prev) => [...prev, { sender: 'user', text: msg }]);
    setIsTutorThinking(true);

    try {
      const res = await fetch('/api/ielts/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, targetBand }),
      });
      const data = await res.json();
      setTutorChatLog((prev) => [
        ...prev,
        { sender: 'bot', text: data.reply || 'Извините, не удалось сформировать ответ.' },
      ]);
    } catch {
      setTutorChatLog((prev) => [
        ...prev,
        { sender: 'bot', text: 'Ошибка отправки запроса ИИ-тренеру. Попробуйте еще раз.' },
      ]);
    } finally {
      setIsTutorThinking(false);
    }
  };

  const handleSendPhraseToWriting = (phrase: string) => {
    setEssayText((prev) => (prev ? `${prev.trimEnd()} ${phrase}` : phrase));
    setActiveTab('writing');
  };

  const totalPlanTasks = useMemo(() => {
    if (!studyPlanResult) return 0;
    return studyPlanResult.weeksPlan.reduce((sum, w) => sum + w.dailyTasks.length, 0);
  }, [studyPlanResult]);

  const completedPlanCount = useMemo(() => {
    if (!studyPlanResult) return 0;
    let count = 0;
    studyPlanResult.weeksPlan.forEach((w) => {
      w.dailyTasks.forEach((_, idx) => {
        if (completedPlanTasks[`w${w.weekNumber}-d${idx}`]) count++;
      });
    });
    return count;
  }, [studyPlanResult, completedPlanTasks]);

  return (
    <div className="space-y-8">
      {/* Hero Header of IELTS Coach */}
      <div className="bg-gradient-to-br from-[#FFFEFB] via-amber-50/45 to-rose-50/40 rounded-2xl border border-orange-200/80 p-6 sm:p-8 shadow-xs">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-widest font-semibold text-rose-700 mb-2 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-rose-600" />
            Интеллектуальный IELTS-тренер · Полный экзаменационный центр
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif-display font-medium text-stone-900 tracking-tight mb-2">
            ИИ-тренажер и симуляция IELTS в реальном времени
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Живой голосовой и диалоговый ИИ-экзаменатор Speaking, таймерные тренировки Reading и Listening с озвучкой, проверка эссе Task 1 &amp; 2, 60-секундный блиц и банк коллокаций уровня Band 8.5+.
          </p>
        </div>

        {/* Global Target Band selector bar */}
        <div className="mt-6 pt-6 border-t border-orange-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold text-stone-700">
              Ваш целевой балл мечты:
            </span>
            <div className="flex items-center gap-1.5">
              {[6.5, 7.0, 7.5, 8.0, 8.5].map((band) => (
                <button
                  key={band}
                  onClick={() => setTargetBand(band)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer tabular-nums ${
                    targetBand === band
                      ? 'bg-gradient-to-r from-rose-600 to-orange-600 text-white shadow-xs'
                      : 'bg-white border border-orange-200/80 text-stone-600 hover:bg-orange-50'
                  }`}
                >
                  Band {band}
                </button>
              ))}
            </div>
          </div>

          <div className="text-xs text-stone-500">
            {targetBand >= 7.5 ? (
              <span className="text-emerald-800 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Band {targetBand} открывает двери в Оксфорд, Кембридж, MIT и Гарвард
              </span>
            ) : (
              <span>Подходит для большинства европейских и канадских университетов</span>
            )}
          </div>
        </div>
      </div>

      {/* Sub-tabs Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-orange-200/70 pb-px">
        <button
          onClick={() => setActiveTab('realtime')}
          className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
            activeTab === 'realtime'
              ? 'border-rose-600 text-rose-900 font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Radio className="w-4 h-4 text-rose-600" />
          Тренировка в реальном времени
        </button>

        <button
          onClick={() => setActiveTab('writing')}
          className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
            activeTab === 'writing'
              ? 'border-orange-600 text-orange-900 font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <PenTool className="w-4 h-4 text-orange-600" />
          Writing Lab ({WRITING_PROMPTS.length} тем)
        </button>

        <button
          onClick={() => setActiveTab('speaking')}
          className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
            activeTab === 'speaking'
              ? 'border-amber-600 text-amber-900 font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Mic className="w-4 h-4 text-amber-600" />
          Speaking ({SPEAKING_TOPICS.length} билетов)
        </button>

        <button
          onClick={() => setActiveTab('vault')}
          className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
            activeTab === 'vault'
              ? 'border-teal-700 text-teal-900 font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <BookOpen className="w-4 h-4 text-teal-700" />
          Лексика и грамматика 8.5+
        </button>

        <button
          onClick={() => setActiveTab('plan')}
          className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
            activeTab === 'plan'
              ? 'border-emerald-700 text-emerald-900 font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Award className="w-4 h-4 text-emerald-700" />
          План подготовки
        </button>

        <button
          onClick={() => setActiveTab('tutor')}
          className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
            activeTab === 'tutor'
              ? 'border-[#2D201B] text-[#2D201B] font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Sparkles className="w-4 h-4 text-orange-600" />
          ИИ-репетитор (Q&amp;A)
        </button>
      </div>

      {/* ============================================================== */}
      {/* TAB 1: REAL-TIME IELTS TRAINING HUB */}
      {/* ============================================================== */}
      {activeTab === 'realtime' && <RealTimeTrainingHub targetBand={targetBand} />}

      {/* ============================================================== */}
      {/* TAB 2: WRITING EVALUATOR (8 PROMPTS + EXAM TIMER + CHECKLIST) */}
      {/* ============================================================== */}
      {activeTab === 'writing' && (
        <div className="space-y-6">
          {/* Writing Prompt Selection */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-700">
                  Выберите тему ({filteredWritingPrompts.length}):
                </span>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['all', 'task2', 'task1'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setWritingFilter(f)}
                      className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                        writingFilter === f
                          ? 'bg-white text-slate-900 font-semibold shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {f === 'all' ? 'Все' : f === 'task1' ? 'Task 1' : 'Task 2'}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setUseCustomPrompt(!useCustomPrompt)}
                className="text-amber-800 font-semibold hover:underline cursor-pointer"
              >
                {useCustomPrompt ? '← Выбрать готовую тему' : '+ Ввести свою тему'}
              </button>
            </div>

            {!useCustomPrompt ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {filteredWritingPrompts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedPromptId(p.id)}
                    className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                      selectedPromptId === p.id
                        ? 'border-slate-900 bg-slate-50 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-[11px] text-amber-800 font-semibold mb-1">
                      {p.category} · {p.recommendedMinutes} мин
                    </div>
                    <div className="font-bold text-slate-900 mb-1">{p.title}</div>
                    <div className="text-slate-600 line-clamp-3 leading-relaxed">{p.prompt}</div>
                  </div>
                ))}
              </div>
            ) : (
              <textarea
                rows={2}
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Вставьте тему IELTS Academic Task 1 или Task 2..."
                className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            )}

            {/* Selected Prompt Blueprint & Vocab Hints */}
            {!useCustomPrompt && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-3 border-t border-slate-100 text-xs">
                <div className="lg:col-span-7 p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="font-bold text-slate-900">Полное условие задания:</div>
                  <p className="text-slate-700 leading-relaxed">{currentPromptObj.prompt}</p>
                  <div className="pt-2 text-[11px] text-slate-600">
                    <span className="font-semibold text-slate-800">Опорные коллокации Band 8.5+: </span>
                    {currentPromptObj.keyVocab.join(' · ')}
                  </div>
                </div>
                <div className="lg:col-span-5 p-4 bg-amber-50/60 rounded-xl border border-amber-200/70 space-y-1.5">
                  <div className="font-bold text-amber-950 flex items-center gap-1.5">
                    <ListChecks className="w-3.5 h-3.5 text-amber-800" />
                    Структурный план ответа:
                  </div>
                  {currentPromptObj.structureChecklist.map((step, i) => (
                    <div key={i} className="text-[11px] text-slate-700">
                      {i + 1}. {step}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick-fill sample buttons */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="text-slate-500">
                Заполнить эссе в 1 клик для экспресс-теста:
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setEssayText(currentPromptObj.sampleBand65)}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors cursor-pointer"
                >
                  Пример на Band 6.5
                </button>
                <button
                  onClick={() => setEssayText(currentPromptObj.sampleBand80)}
                  className="px-2.5 py-1 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg font-semibold transition-colors cursor-pointer"
                >
                  Пример на Band 8.0+
                </button>
              </div>
            </div>
          </div>

          {/* Essay Editor Area */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-700">Текст вашего эссе:</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded font-mono font-semibold tabular-nums ${
                    wordCount >= minWordsRequired
                      ? 'bg-emerald-50 text-emerald-800'
                      : 'bg-amber-50 text-amber-900'
                  }`}
                >
                  {wordCount} / мин. {minWordsRequired} слов
                </span>
              </div>

              {/* Real-time Exam Countdown Timer */}
              <div className="flex items-center gap-2.5 text-xs">
                <span className="font-mono font-bold text-slate-900 tabular-nums flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-700" />
                  {formatTimer(writingTimerSec)}
                </span>
                <button
                  onClick={() => setIsWritingTimerRunning(!isWritingTimerRunning)}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-semibold cursor-pointer"
                >
                  {isWritingTimerRunning ? 'Пауза' : 'Таймер'}
                </button>
                <button
                  onClick={() => {
                    setIsWritingTimerRunning(false);
                    setWritingTimerSec(currentPromptObj.recommendedMinutes * 60);
                  }}
                  className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                  title="Сбросить таймер"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <span className="text-slate-400 hidden sm:inline">|</span>
                <span className="text-slate-500 hidden sm:inline">
                  Цель: <strong className="text-slate-900">Band {targetBand}</strong>
                </span>
              </div>
            </div>

            <textarea
              rows={10}
              value={essayText}
              onChange={(e) => setEssayText(e.target.value)}
              placeholder="Введите ваше введение (Introduction), аргументы с примерами и заключение (Conclusion)..."
              className="w-full text-xs sm:text-sm p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 leading-relaxed font-sans"
            />

            {isEvaluatingWriting && (
              <div className="p-3.5 bg-amber-50/80 border border-amber-200 rounded-xl text-xs space-y-2">
                <div className="flex items-center justify-between text-amber-950 font-semibold">
                  <span className="flex items-center gap-2">
                    <div className="w-3.5 h-3.5 border-2 border-amber-800 border-t-transparent rounded-full animate-spin" />
                    <span>Идет интеллектуальная экспертиза эссе...</span>
                  </span>
                  <span className="tabular-nums">Шаг {writingEvalStep || 1} из 3</span>
                </div>
                <div className="w-full bg-amber-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-amber-600 h-full transition-all duration-700"
                    style={{ width: `${(writingEvalStep / 3) * 100}%` }}
                  />
                </div>
                <div className="text-[11px] text-amber-800">
                  {writingEvalStep === 1 && 'Анализ Task Response и структуры абзацев...'}
                  {writingEvalStep === 2 && 'Проверка грамматики и поиск академических коллокаций...'}
                  {writingEvalStep >= 3 && 'Синтез рекомендаций и подбор лексики уровня Band 8.5+...'}
                </div>
              </div>
            )}

            {writingError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{writingError}</span>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setEssayText('')}
                className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Очистить поле
              </button>

              <button
                onClick={handleEvaluateWriting}
                disabled={!essayText.trim() || isEvaluatingWriting}
                className="px-6 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 disabled:opacity-40 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-amber-100" />
                <span>Оценить эссе по 4 критериям IELTS</span>
              </button>
            </div>
          </div>

          {/* Results Analysis Breakdown */}
          {writingResult && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-[#2D201B] via-[#3A2720] to-[#4A2820] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md">
                <div>
                  <div className="text-xs uppercase tracking-widest font-semibold text-amber-300 mb-1">
                    Результат экзаменационной проверки
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif-display font-bold">
                    Ориентировочный балл: Band {writingResult.overallBand.toFixed(1)}
                  </h3>
                  <p className="text-xs text-orange-100/80 mt-1 max-w-xl">
                    Цель: Band {targetBand}. Слов: {writingResult.wordCount} (требование по объему{' '}
                    {writingResult.meetsWordCount ? 'выполнено' : 'не выполнено'}).
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-300 via-orange-400 to-rose-400 text-[#2D201B] flex flex-col items-center justify-center font-bold">
                    <span className="text-3xl font-serif-display leading-none tabular-nums">
                      {writingResult.overallBand.toFixed(1)}
                    </span>
                    <span className="text-[10px] tracking-wider uppercase mt-1">Overall</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  ['Task Achievement', writingResult.taskAchievement],
                  ['Coherence & Cohesion', writingResult.coherenceCohesion],
                  ['Lexical Resource', writingResult.lexicalResource],
                  ['Grammar & Accuracy', writingResult.grammaticalAccuracy],
                ].map(([label, item]) => {
                  const crit = item as { band: number; feedback: string };
                  return (
                    <div key={String(label)} className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-semibold text-slate-700">{String(label)}</span>
                        <span className="text-sm font-bold font-serif-display text-slate-900 tabular-nums">
                          Band {crit.band.toFixed(1)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-2">{crit.feedback}</p>
                    </div>
                  );
                })}
              </div>

              {writingResult.corrections.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                    Анализ ошибок и грамматические исправления
                  </h4>
                  <div className="space-y-2.5">
                    {writingResult.corrections.map((item, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs">
                        <div className="flex items-baseline gap-2 mb-1">
                          <span className="line-through text-rose-700 font-semibold">{item.original}</span>
                          <span className="text-slate-400">→</span>
                          <span className="text-emerald-700 font-bold">{item.correction}</span>
                        </div>
                        <div className="text-slate-600 mt-1">{item.explanation}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {writingResult.vocabularyUpgrades.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                    Апгрейд словарного запаса до Band 8.5+
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {writingResult.vocabularyUpgrades.map((vocab, idx) => (
                      <div key={idx} className="p-3.5 bg-amber-50/60 rounded-xl border border-amber-200/80 text-xs">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-slate-500">Базовое: {vocab.originalWord}</span>
                          <span className="font-bold text-amber-950 font-serif-display">{vocab.upgradedWord}</span>
                        </div>
                        <div className="text-slate-700 italic mt-1 leading-relaxed">«{vocab.exampleSentence}»</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {writingResult.improvedSample && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                    Образцовый фрагмент уровня Band 8.5 – 9.0
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed p-4 bg-slate-50 rounded-xl border border-slate-200 font-serif-display">
                    {writingResult.improvedSample}
                  </p>
                </div>
              )}

              {writingResult.actionPlan.length > 0 && (
                <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xs space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    План действий для достижения Band {targetBand}
                  </h4>
                  <div className="space-y-2 text-xs sm:text-sm">
                    {writingResult.actionPlan.map((action, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                          {i + 1}
                        </span>
                        <span className="text-slate-200">{action}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 3: SPEAKING SIMULATOR (12 TOPICS + TIMERS + DICTATION) */}
      {/* ============================================================== */}
      {activeTab === 'speaking' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-700">
                  Билеты экзамена Speaking ({filteredSpeakingTopics.length}):
                </span>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['all', 'Part 1', 'Part 2', 'Part 3'] as const).map((part) => (
                    <button
                      key={part}
                      onClick={() => setSpeakingPartFilter(part)}
                      className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                        speakingPartFilter === part
                          ? 'bg-white text-slate-900 font-semibold shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {part === 'all' ? 'Все части' : part}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setActiveTab('realtime')}
                className="text-xs font-semibold text-amber-800 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Radio className="w-3.5 h-3.5" />
                Пройти в Live-диалоге →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredSpeakingTopics.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    setSelectedSpeakingId(item.id);
                    setIsTimerRunning(false);
                    setPrepSeconds(60);
                    setIsTalkTimerRunning(false);
                    setTalkSeconds(120);
                  }}
                  className={`p-4 rounded-xl border text-xs cursor-pointer transition-all ${
                    selectedSpeakingId === item.id
                      ? 'border-slate-900 bg-slate-50 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="text-[11px] font-semibold text-amber-800 mb-1">
                    {item.part} · {item.category}
                  </div>
                  <div className="font-bold text-slate-900 mb-1">{item.title}</div>
                  <div className="text-slate-600 line-clamp-3 whitespace-pre-line">{item.prompt}</div>
                </div>
              ))}
            </div>

            {/* Active Ticket Details + Follow-ups + Audio Read */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-slate-900">
                  Задание: {currentSpeakingObj.title} ({currentSpeakingObj.part})
                </span>
                <button
                  onClick={() => speakPromptAloud(currentSpeakingObj.prompt)}
                  className="text-amber-800 font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Озвучить вопрос
                </button>
              </div>
              <p className="text-slate-800 whitespace-pre-line leading-relaxed">
                {currentSpeakingObj.prompt}
              </p>
              <div className="pt-2 border-t border-slate-200/70 grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px] text-slate-600">
                <div>
                  <strong className="text-slate-800 block mb-1">Дополнительные вопросы экзаменатора:</strong>
                  {currentSpeakingObj.followUpQuestions.map((fq, idx) => (
                    <div key={idx}>· {fq}</div>
                  ))}
                </div>
                <div>
                  <strong className="text-slate-800 block mb-1">Идиомы и выражения Band 8.5+:</strong>
                  <div>{currentSpeakingObj.keyIdioms.join(' · ')}</div>
                </div>
              </div>
            </div>

            {/* Cue Card & Monologue Timers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <strong>Подготовка (1 мин):</strong>
                  <div className="text-slate-600">Тезисный план из 4 пунктов</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-base font-bold text-amber-950 tabular-nums">
                    {formatTimer(prepSeconds)}
                  </span>
                  <button
                    onClick={() => {
                      if (!isTimerRunning) {
                        setPrepSeconds((s) => (s === 0 ? 60 : s));
                        setIsTimerRunning(true);
                      } else {
                        setIsTimerRunning(false);
                        setPrepSeconds(60);
                      }
                    }}
                    className="px-3 py-1.5 bg-slate-900 text-white font-semibold rounded-lg text-xs cursor-pointer"
                  >
                    {isTimerRunning ? 'Сброс' : 'Старт'}
                  </button>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <strong>Таймер монолога (2 мин):</strong>
                  <div className="text-slate-600">Оптимальная длина ответа Part 2</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-base font-bold text-slate-900 tabular-nums">
                    {formatTimer(talkSeconds)}
                  </span>
                  <button
                    onClick={() => {
                      if (!isTalkTimerRunning) {
                        setTalkSeconds((s) => (s === 0 ? 120 : s));
                        setIsTalkTimerRunning(true);
                      } else {
                        setIsTalkTimerRunning(false);
                        setTalkSeconds(120);
                      }
                    }}
                    className="px-3 py-1.5 bg-slate-900 text-white font-semibold rounded-lg text-xs cursor-pointer"
                  >
                    {isTalkTimerRunning ? 'Сброс' : 'Старт'}
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="text-slate-500">Заполнить ответ в 1 клик для экспресс-проверки:</div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSpeakingAnswer(currentSpeakingObj.sampleBand65)}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors cursor-pointer"
                >
                  Ответ на Band 6.5
                </button>
                <button
                  onClick={() => setSpeakingAnswer(currentSpeakingObj.sampleBand80)}
                  className="px-2.5 py-1 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg font-semibold transition-colors cursor-pointer"
                >
                  Ответ на Band 8.0+
                </button>
              </div>
            </div>
          </div>

          {/* Speaking Answer Box */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">
                Текст вашего устного ответа на английском (можно надиктовать голосом):
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleSpeakingDictation}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                    isSpeakingDictating
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                  }`}
                >
                  {isSpeakingDictating ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-amber-700" />}
                  {isSpeakingDictating ? 'Остановить диктовку' : 'Надиктовать ответ'}
                </button>
                <span className="text-xs text-slate-500">
                  Цель: <strong>Band {targetBand}</strong>
                </span>
              </div>
            </div>

            <textarea
              rows={6}
              value={speakingAnswer}
              onChange={(e) => setSpeakingAnswer(e.target.value)}
              placeholder="Надиктуйте в микрофон или введите транскрипт вашего ответа на английском..."
              className="w-full text-xs sm:text-sm p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 leading-relaxed font-sans"
            />

            {speakingError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800">
                {speakingError}
              </div>
            )}

            <div className="flex justify-end">
              <button
                onClick={handleEvaluateSpeaking}
                disabled={!speakingAnswer.trim() || isEvaluatingSpeaking}
                className="px-6 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 disabled:opacity-40 text-white rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all shadow-xs"
              >
                {isEvaluatingSpeaking ? (
                  <span>Идет экспресс-оценка беглости и лексики...</span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-100" />
                    <span>Оценить Speaking через ИИ</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Speaking Results */}
          {speakingResult && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-[#2D201B] via-[#3A2720] to-[#4A2820] text-white rounded-2xl p-6 sm:p-8 flex items-center justify-between shadow-md">
                <div>
                  <div className="text-xs uppercase tracking-widest font-semibold text-amber-300 mb-1">
                    Оценка устной речи (Speaking)
                  </div>
                  <h3 className="text-2xl font-serif-display font-bold">
                    Прогноз: Band {speakingResult.overallBand.toFixed(1)}
                  </h3>
                  <p className="text-xs text-orange-100/80 mt-1">{speakingResult.feedback}</p>
                </div>
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-300 via-orange-400 to-rose-400 text-[#2D201B] flex flex-col items-center justify-center font-bold shrink-0">
                  <span className="text-3xl font-serif-display leading-none tabular-nums">
                    {speakingResult.overallBand.toFixed(1)}
                  </span>
                  <span className="text-[10px] tracking-wider uppercase mt-1">Speaking</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                {[
                  ['Fluency & Coherence', speakingResult.fluencyCoherence],
                  ['Lexical Resource', speakingResult.lexicalResource],
                  ['Grammatical Accuracy', speakingResult.grammaticalAccuracy],
                ].map(([title, block]) => {
                  const b = block as { band: number; feedback: string };
                  return (
                    <div key={String(title)} className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs space-y-1.5">
                      <div className="flex items-center justify-between font-bold text-slate-900">
                        <span>{String(title)}</span>
                        <span className="tabular-nums">Band {b.band.toFixed(1)}</span>
                      </div>
                      <div className="text-slate-600 leading-relaxed">{b.feedback}</div>
                    </div>
                  );
                })}
              </div>

              {speakingResult.suggestedIdioms.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Рекомендуемые идиомы и коллокации (Band 8+)
                  </h4>
                  <div className="space-y-2">
                    {speakingResult.suggestedIdioms.map((idm, i) => (
                      <div key={i} className="p-3 bg-slate-50 rounded-xl text-xs">
                        <strong className="text-amber-950 block">{idm.phrase}</strong>
                        <span className="text-slate-600 block">{idm.meaning}</span>
                        <span className="text-slate-500 italic mt-0.5 block">«{idm.example}»</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {speakingResult.modelAnswer && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Эталонный устный ответ Band 8.5 – 9.0
                    </h4>
                    <button
                      onClick={() => speakPromptAloud(speakingResult.modelAnswer)}
                      className="text-xs font-semibold text-amber-800 flex items-center gap-1 cursor-pointer hover:underline"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Прослушать эталон
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed p-4 bg-slate-50 rounded-xl border border-slate-200 font-serif-display">
                    {speakingResult.modelAnswer}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 4: VOCABULARY & GRAMMAR VAULT */}
      {/* ============================================================== */}
      {activeTab === 'vault' && (
        <VocabularyGrammarVault onSendPhraseToWriting={handleSendPhraseToWriting} />
      )}

      {/* ============================================================== */}
      {/* TAB 5: STUDY PLAN GENERATOR (WITH INTERACTIVE CHECKLISTS) */}
      {/* ============================================================== */}
      {activeTab === 'plan' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h3 className="text-lg font-serif-display font-bold text-slate-900 mb-1">
                Генератор индивидуальной стратегии подготовки
              </h3>
              <p className="text-xs text-slate-500">
                Укажите ваш текущий балл, дедлайн и целевой университет — ИИ составит интерактивный понедельный чек-лист подготовки.
              </p>
            </div>

            {/* University Target Presets */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500 font-medium">Быстрый пресет цели вуза:</span>
              {[
                { label: 'Oxford / Cambridge (Band 7.5)', band: 7.5 },
                { label: 'MIT / Harvard (Band 7.5)', band: 7.5 },
                { label: 'Imperial / ETH Zurich (Band 7.0)', band: 7.0 },
                { label: 'LSE / Law & Medicine (Band 8.0)', band: 8.0 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => setTargetBand(preset.band)}
                  className={`px-3 py-1.5 rounded-lg font-medium cursor-pointer transition-colors ${
                    targetBand === preset.band
                      ? 'bg-slate-900 text-amber-400 font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Текущий балл IELTS:
                </label>
                <select
                  value={currentBand}
                  onChange={(e) => setCurrentBand(parseFloat(e.target.value))}
                  className="w-full text-xs p-2 bg-white border border-slate-200 rounded-lg font-bold"
                >
                  <option value={5.5}>Band 5.5</option>
                  <option value={6.0}>Band 6.0</option>
                  <option value={6.5}>Band 6.5</option>
                  <option value={7.0}>Band 7.0</option>
                </select>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Срок до сдачи экзамена:
                </label>
                <select
                  value={planWeeks}
                  onChange={(e) => setPlanWeeks(parseInt(e.target.value, 10))}
                  className="w-full text-xs p-2 bg-white border border-slate-200 rounded-lg font-bold"
                >
                  <option value={4}>4 недели (интенсив)</option>
                  <option value={8}>8 недель (стандарт)</option>
                  <option value={12}>12 недель (основательно)</option>
                </select>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Слабая секция:
                </label>
                <select
                  value={weakArea}
                  onChange={(e) => setWeakArea(e.target.value)}
                  className="w-full text-xs p-2 bg-white border border-slate-200 rounded-lg font-bold"
                >
                  <option value="Writing Task 2 & Speaking">Writing Task 2 &amp; Speaking</option>
                  <option value="Writing Task 1 & 2">Все Writing</option>
                  <option value="Reading (True/False/Not Given)">Reading (T/F/NG)</option>
                  <option value="Listening Section 3 & 4">Listening Sec 3–4</option>
                  <option value="Комплексно все секции">Комплексно все 4 секции</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleGeneratePlan}
              disabled={isGeneratingPlan}
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-40 text-white rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all shadow-xs"
            >
              {isGeneratingPlan ? (
                <span>Генерация персонального расписания...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-100" />
                  <span>Построить план достижения Band {targetBand}</span>
                </>
              )}
            </button>
          </div>

          {studyPlanResult && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-[#2D201B] via-[#3A2720] to-[#4A2820] text-white rounded-2xl p-6 sm:p-8 shadow-md space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-widest font-semibold text-amber-300 mb-1">
                      Стратегический анализ разрыва
                    </div>
                    <h3 className="text-xl sm:text-2xl font-serif-display font-bold">
                      План перехода: Band {currentBand} → Band {targetBand}
                    </h3>
                  </div>
                  {totalPlanTasks > 0 && (
                    <div className="text-xs text-right">
                      <div className="text-amber-300 font-bold tabular-nums">
                        Выполнено задач: {completedPlanCount} / {totalPlanTasks}
                      </div>
                      <div className="w-40 h-1.5 bg-white/15 rounded-full overflow-hidden mt-1.5">
                        <div
                          className="h-full bg-gradient-to-r from-amber-300 to-emerald-400 transition-all"
                          style={{ width: `${Math.round((completedPlanCount / totalPlanTasks) * 100)}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-orange-100/80 leading-relaxed">
                  {studyPlanResult.summary}
                </p>
                <div className="p-3 bg-white/10 rounded-xl text-xs text-amber-200 leading-relaxed">
                  {studyPlanResult.gapAnalysis}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                  Понедельный интерактивный чек-лист ({studyPlanResult.weeksPlan.length} нед.)
                </h4>
                {studyPlanResult.weeksPlan.map((wp) => (
                  <div key={wp.weekNumber} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-slate-900 text-amber-400 font-bold text-xs flex items-center justify-center font-serif-display tabular-nums">
                          {wp.weekNumber}
                        </span>
                        <span className="font-bold text-slate-900 text-sm">{wp.focus}</span>
                      </div>
                      <span className="text-xs font-semibold text-slate-500">Рубеж: {wp.mockGoal}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {wp.dailyTasks.map((t, idx) => {
                        const key = `w${wp.weekNumber}-d${idx}`;
                        const done = !!completedPlanTasks[key];
                        return (
                          <button
                            key={key}
                            onClick={() => togglePlanTask(key)}
                            className={`p-2.5 rounded-lg text-left flex items-start gap-2 transition-colors cursor-pointer ${
                              done
                                ? 'bg-emerald-50 text-emerald-900 line-through opacity-80'
                                : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                            }`}
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                done ? 'text-emerald-600' : 'text-slate-300'
                              }`}
                            />
                            <span>{t}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {studyPlanResult.essentialVocabulary.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Обязательный словарный минимум Band 8+ по темам
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {studyPlanResult.essentialVocabulary.map((voc, i) => (
                      <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                        <strong className="text-slate-900 block mb-2">{voc.topic}</strong>
                        <div className="text-slate-700 leading-relaxed">
                          {voc.words.join(' · ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 6: TUTOR Q&A CHAT (WITH QUICK PROMPT CHIPS) */}
      {/* ============================================================== */}
      {activeTab === 'tutor' && (
        <div className="space-y-4">
          {/* Quick-ask buttons */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
            <div className="text-xs font-semibold text-slate-600 mb-2.5">
              Популярные вопросы к ИИ-тренеру (кликните для мгновенного разбора):
            </div>
            <div className="flex flex-wrap gap-2">
              {quickTutorPrompts.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSendTutorMessage(q)}
                  disabled={isTutorThinking}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#FFFEFB] rounded-2xl border border-orange-200/80 overflow-hidden shadow-xs flex flex-col h-[560px]">
            <div className="p-4 bg-gradient-to-r from-[#2D201B] via-[#3A2720] to-[#4A2820] text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span className="font-serif-display font-bold text-sm">
                  Консультации с ИИ-тренером IELTS
                </span>
              </div>
              <span className="text-xs text-orange-200/80 tabular-nums">Target Band {targetBand}</span>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs sm:text-sm bg-[#FFFBF5]">
              {tutorChatLog.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-2.5 ${m.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl p-3.5 leading-relaxed whitespace-pre-wrap ${
                      m.sender === 'user'
                        ? 'bg-[#2D201B] text-white rounded-tr-none'
                        : 'bg-white border border-orange-200/80 text-stone-800 rounded-tl-none shadow-xs'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {isTutorThinking && (
                <div className="text-xs text-stone-500 italic p-2 flex items-center gap-2">
                  <div className="w-3 h-3 border-2 border-orange-400 border-t-transparent rounded-full animate-spin" />
                  <span>ИИ-тренер готовит объяснение...</span>
                </div>
              )}
            </div>

            <div className="p-3 bg-[#FFFEFB] border-t border-orange-200/80 flex items-center gap-2 shrink-0">
              <input
                type="text"
                value={tutorMessage}
                onChange={(e) => setTutorMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendTutorMessage()}
                placeholder="Спросите о True/False/Not Given, инверсиях, Listening или пришлите предложение для парафраза..."
                className="flex-1 text-xs p-2.5 bg-[#FFF8F0]/80 border border-orange-200 rounded-xl focus:outline-none focus:border-orange-500"
              />
              <button
                onClick={() => handleSendTutorMessage()}
                disabled={!tutorMessage.trim() || isTutorThinking}
                className="px-4 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-40"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
