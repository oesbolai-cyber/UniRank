export interface IeltsWritingEvaluation {
  overallBand: number;
  taskAchievement: { band: number; feedback: string };
  coherenceCohesion: { band: number; feedback: string };
  lexicalResource: { band: number; feedback: string };
  grammaticalAccuracy: { band: number; feedback: string };
  wordCount: number;
  meetsWordCount: boolean;
  corrections: Array<{
    original: string;
    correction: string;
    explanation: string;
  }>;
  vocabularyUpgrades: Array<{
    originalWord: string;
    upgradedWord: string;
    exampleSentence: string;
  }>;
  improvedSample: string;
  actionPlan: string[];
}

export interface IeltsSpeakingEvaluation {
  overallBand: number;
  fluencyCoherence: { band: number; feedback: string };
  lexicalResource: { band: number; feedback: string };
  grammaticalAccuracy: { band: number; feedback: string };
  pronunciationTips: string[];
  suggestedIdioms: Array<{
    phrase: string;
    meaning: string;
    example: string;
  }>;
  modelAnswer: string;
  feedback: string;
}

export interface IeltsStudyPlan {
  summary: string;
  gapAnalysis: string;
  weeksPlan: Array<{
    weekNumber: number;
    focus: string;
    dailyTasks: string[];
    mockGoal: string;
  }>;
  essentialVocabulary: Array<{
    topic: string;
    words: string[];
  }>;
  proTips: string[];
}

export interface WritingPromptItem {
  id: string;
  type: 'task1' | 'task2';
  category: string;
  title: string;
  prompt: string;
  recommendedMinutes: number;
  structureChecklist: string[];
  keyVocab: string[];
  sampleBand65: string;
  sampleBand80: string;
}

export interface SpeakingTopicItem {
  id: string;
  part: 'Part 1 (Interview)' | 'Part 2 (Cue Card)' | 'Part 3 (Discussion)';
  category: string;
  title: string;
  prompt: string;
  followUpQuestions: string[];
  keyIdioms: string[];
  sampleBand65: string;
  sampleBand80: string;
}

export interface ReadingQuestion {
  id: string;
  type: 'tfng' | 'mcq' | 'gap';
  prompt: string;
  options?: string[];
  correctAnswer: string;
  evidenceParagraph: string;
  explanation: string;
}

export interface ReadingPassageDrill {
  id: string;
  title: string;
  topic: string;
  difficulty: 'Band 6.5–7.5' | 'Band 7.5–8.5';
  timeLimitSeconds: number;
  paragraphs: Array<{
    label: string;
    text: string;
  }>;
  questions: ReadingQuestion[];
}

export interface ListeningQuestion {
  id: string;
  type: 'mcq' | 'gap';
  prompt: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export interface ListeningDrill {
  id: string;
  section: string;
  title: string;
  topic: string;
  timeLimitSeconds: number;
  isMultiSpeaker: boolean;
  speakers: Array<{
    name: string;
    role: string;
  }>;
  scriptLines: Array<{
    speaker: string;
    text: string;
  }>;
  questions: ListeningQuestion[];
}

export interface VocabularyCluster {
  id: string;
  theme: string;
  themeRu: string;
  bandLevel: string;
  items: Array<{
    phrase: string;
    partOfSpeech: string;
    meaningRu: string;
    upgradeFrom: string;
    example: string;
  }>;
}

export interface GrammarBlueprintItem {
  id: string;
  title: string;
  bandImpact: string;
  pattern: string;
  weakExample: string;
  strongExample: string;
  explanationRu: string;
}

export interface BlitzChallengeItem {
  id: string;
  mode: 'paraphrase' | 'collocation' | 'error_spot';
  bandTag: string;
  prompt: string;
  baseSentence: string;
  options: string[];
  correctIndex: number;
  explanationRu: string;
}

export interface LiveTurnFeedback {
  fluencyNote: string;
  lexicalUpgrade: string;
  grammarFix: string;
  estimatedTurnBand: number;
}

export interface LiveExamMessage {
  id: string;
  role: 'examiner' | 'candidate';
  part: string;
  text: string;
  timestamp: string;
  microFeedback?: LiveTurnFeedback;
}

export interface LiveExamFinalReport {
  overallBand: number;
  fluencyBand: number;
  lexicalBand: number;
  grammarBand: number;
  pronunciationBand: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  upgradedExamples: Array<{
    original: string;
    upgraded: string;
  }>;
}
