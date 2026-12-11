import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Headphones,
  Mic,
  MicOff,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  SPEAKING_TOPICS,
  READING_DRILLS,
  LISTENING_DRILLS,
  BLITZ_CHALLENGES,
} from '../../data/ieltsContent';
import {
  LiveExamFinalReport,
  LiveExamMessage,
  ReadingPassageDrill,
  ListeningDrill,
} from '../../types/ielts';

interface RealTimeTrainingHubProps {
  targetBand: number;
}

// Helper: Float32Array [-1..1] -> 16-bit PCM base64
function float32ToPcm16Base64(float32: Float32Array): string {
  const buffer = new ArrayBuffer(float32.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

// Helper: base64 16-bit PCM (24kHz) -> Float32Array
function pcm16Base64ToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const length = bytes.length / 2;
  const float32 = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    float32[i] = view.getInt16(i * 2, true) / 32768;
  }
  return float32;
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

export const RealTimeTrainingHub: React.FC<RealTimeTrainingHubProps> = ({ targetBand }) => {
  const [arenaMode, setArenaMode] = useState<'live_speaking' | 'timed_drills' | 'blitz'>('live_speaking');

  // =========================================================================
  // 1. LIVE SPEAKING EXAMINER (VOICE LIVE API + INTERACTIVE DIALOGUE)
  // =========================================================================
  const [speakingEngineMode, setSpeakingEngineMode] = useState<'dialogue' | 'live_voice'>('dialogue');
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const activeSpeakingTopic = SPEAKING_TOPICS[selectedTopicIdx];

  // Interactive Dialogue State
  const [dialogueMessages, setDialogueMessages] = useState<LiveExamMessage[]>([]);
  const [candidateInput, setCandidateInput] = useState('');
  const [isDialogueActive, setIsDialogueActive] = useState(false);
  const [isExaminerThinking, setIsExaminerThinking] = useState(false);
  const [examSecondsLeft, setExamSecondsLeft] = useState(240);
  const [isExamTimerRunning, setIsExamTimerRunning] = useState(false);
  const [autoSpeakExaminer, setAutoSpeakExaminer] = useState(true);
  const [isDictating, setIsDictating] = useState(false);
  const [finalReport, setFinalReport] = useState<LiveExamFinalReport | null>(null);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  // Live Voice WebSocket State (Gemini 3.8 Live)
  const [voiceStatus, setVoiceStatus] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');
  const [voiceError, setVoiceError] = useState('');
  const [micLevel, setMicLevel] = useState(0);
  const [liveVoiceTranscript, setLiveVoiceTranscript] = useState<
    Array<{ role: 'examiner' | 'candidate'; text: string }>
  >([]);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const recognitionRef = useRef<any>(null);
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);

  // Exam timer effect
  useEffect(() => {
    if (!isExamTimerRunning) return;
    const id = window.setInterval(() => {
      setExamSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsExamTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isExamTimerRunning]);

  // Cleanup WebSocket & Audio on unmount
  useEffect(() => {
    return () => {
      stopLiveVoiceSession();
      stopBrowserSpeech();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const stopBrowserSpeech = () => {
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const speakEnglishText = async (text: string, rate = 1.0) => {
    stopBrowserSpeech();
    try {
      const res = await fetch('/api/ielts/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, isMultiSpeaker: false }),
      });
      const data = await res.json();
      if (data.audioBase64) {
        const audio = new Audio(`data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`);
        audio.playbackRate = rate;
        currentAudioRef.current = audio;
        await audio.play();
        return;
      }
    } catch {
      // Fall back to browser speechSynthesis
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = rate;
      window.speechSynthesis.speak(utterance);
    }
  };

  const startDialogueSession = () => {
    const initialDuration = activeSpeakingTopic.part.includes('Part 2') ? 180 : 240;
    setExamSecondsLeft(initialDuration);
    setIsExamTimerRunning(true);
    setIsDialogueActive(true);
    setFinalReport(null);

    const openingText = activeSpeakingTopic.part.includes('Part 2')
      ? `Now I am going to give you a topic and I would like you to talk about it for one to two minutes. Here is your cue card: ${activeSpeakingTopic.prompt.replace(/\n/g, ' ')}`
      : `Good morning. Let us begin ${activeSpeakingTopic.part}. ${activeSpeakingTopic.prompt}`;

    const initialMsg: LiveExamMessage = {
      id: `ex-${Date.now()}`,
      role: 'examiner',
      part: activeSpeakingTopic.part,
      text: openingText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setDialogueMessages([initialMsg]);
    if (autoSpeakExaminer) {
      speakEnglishText(openingText);
    }
  };

  const handleSendCandidateTurn = async () => {
    const answer = candidateInput.trim();
    if (!answer || isExaminerThinking) return;

    const userMsg: LiveExamMessage = {
      id: `cand-${Date.now()}`,
      role: 'candidate',
      part: activeSpeakingTopic.part,
      text: answer,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const nextHistory = [...dialogueMessages, userMsg];
    setDialogueMessages(nextHistory);
    setCandidateInput('');
    setIsExaminerThinking(true);

    try {
      const res = await fetch('/api/ielts/live-turn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          part: activeSpeakingTopic.part,
          topicTitle: activeSpeakingTopic.title,
          topicPrompt: activeSpeakingTopic.prompt,
          history: nextHistory.map((m) => ({ role: m.role, text: m.text })),
          userMessage: answer,
          targetBand,
        }),
      });

      const data = await res.json();

      // Attach microFeedback to the candidate message we just sent
      setDialogueMessages((prev) => {
        const updated = prev.map((m) =>
          m.id === userMsg.id && data.microFeedback ? { ...m, microFeedback: data.microFeedback } : m
        );
        const examinerMsg: LiveExamMessage = {
          id: `ex-${Date.now()}`,
          role: 'examiner',
          part: activeSpeakingTopic.part,
          text: data.examinerReply || 'Thank you. Could you give a concrete example to support that point?',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        return [...updated, examinerMsg];
      });

      if (autoSpeakExaminer && data.examinerReply) {
        speakEnglishText(data.examinerReply);
      }
    } catch {
      setDialogueMessages((prev) => [
        ...prev,
        {
          id: `ex-${Date.now()}`,
          role: 'examiner',
          part: activeSpeakingTopic.part,
          text: 'Thank you. Let us explore this further: how might this trend evolve over the next ten years?',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsExaminerThinking(false);
    }
  };

  const handleFinishDialogueAndReport = async () => {
    setIsExamTimerRunning(false);
    stopBrowserSpeech();
    if (dialogueMessages.filter((m) => m.role === 'candidate').length === 0) {
      setIsDialogueActive(false);
      return;
    }

    setIsGeneratingReport(true);
    try {
      const res = await fetch('/api/ielts/live-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: dialogueMessages.map((m) => ({ role: m.role, part: m.part, text: m.text })),
          targetBand,
        }),
      });
      const report: LiveExamFinalReport = await res.json();
      setFinalReport(report);
    } catch {
      // ignore
    } finally {
      setIsGeneratingReport(false);
      setIsDialogueActive(false);
    }
  };

  const toggleVoiceDictation = () => {
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceError('Распознавание речи не поддерживается этим браузером. Введите ответ текстом или используйте Live Voice.');
      return;
    }

    if (isDictating && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsDictating(false);
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = 'en-US';
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          transcript += event.results[i][0].transcript + ' ';
        }
      }
      if (transcript.trim()) {
        setCandidateInput((prev) => (prev ? `${prev} ${transcript.trim()}` : transcript.trim()));
      }
    };

    recognition.onerror = () => {
      setIsDictating(false);
    };
    recognition.onend = () => {
      setIsDictating(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsDictating(true);
  };

  // --- GEMINI LIVE VOICE SESSION (WEBSOCKET) ---
  const stopLiveVoiceSession = () => {
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (inputCtxRef.current) {
      inputCtxRef.current.close().catch(() => {});
      inputCtxRef.current = null;
    }
    activeSourcesRef.current.forEach((s) => {
      try {
        s.stop();
      } catch {
        // ignore
      }
    });
    activeSourcesRef.current = [];
    if (outputCtxRef.current) {
      outputCtxRef.current.close().catch(() => {});
      outputCtxRef.current = null;
    }
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    setMicLevel(0);
    setVoiceStatus('idle');
  };

  const startLiveVoiceSession = async () => {
    stopLiveVoiceSession();
    setVoiceError('');
    setLiveVoiceTranscript([]);
    setVoiceStatus('connecting');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;

      const inputCtx = new AudioContext({ sampleRate: 16000 });
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      inputCtxRef.current = inputCtx;
      outputCtxRef.current = outputCtx;
      nextStartTimeRef.current = outputCtx.currentTime;

      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(`${proto}//${window.location.host}/api/ielts/live-speaking`);
      wsRef.current = ws;

      ws.onopen = () => {
        ws.send(
          JSON.stringify({
            type: 'init',
            part: activeSpeakingTopic.part,
            topicPrompt: activeSpeakingTopic.prompt,
            targetBand,
          })
        );
      };

      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);

        if (msg.type === 'ready') {
          setVoiceStatus('connected');

          const source = inputCtx.createMediaStreamSource(stream);
          const processor = inputCtx.createScriptProcessor(4096, 1, 1);
          processorRef.current = processor;

          processor.onaudioprocess = (e) => {
            if (ws.readyState !== WebSocket.OPEN) return;
            const channel = e.inputBuffer.getChannelData(0);
            // Compute real RMS volume for meter
            let sum = 0;
            for (let i = 0; i < channel.length; i++) sum += channel[i] * channel[i];
            const rms = Math.sqrt(sum / channel.length);
            setMicLevel(Math.min(100, Math.round(rms * 420)));

            const base64 = float32ToPcm16Base64(channel);
            ws.send(JSON.stringify({ type: 'audio', data: base64 }));
          };

          source.connect(processor);
          processor.connect(inputCtx.destination);
        } else if (msg.type === 'audio' && msg.data && outputCtxRef.current) {
          const ctx = outputCtxRef.current;
          const float32 = pcm16Base64ToFloat32(msg.data);
          const audioBuffer = ctx.createBuffer(1, float32.length, 24000);
          audioBuffer.copyToChannel(new Float32Array(float32), 0);

          const src = ctx.createBufferSource();
          src.buffer = audioBuffer;
          src.connect(ctx.destination);

          const startAt = Math.max(ctx.currentTime, nextStartTimeRef.current);
          src.start(startAt);
          nextStartTimeRef.current = startAt + audioBuffer.duration;
          activeSourcesRef.current.push(src);
          src.onended = () => {
            activeSourcesRef.current = activeSourcesRef.current.filter((s) => s !== src);
          };
        } else if (msg.type === 'interrupted') {
          activeSourcesRef.current.forEach((s) => {
            try {
              s.stop();
            } catch {
              // ignore
            }
          });
          activeSourcesRef.current = [];
          if (outputCtxRef.current) {
            nextStartTimeRef.current = outputCtxRef.current.currentTime;
          }
        } else if (msg.type === 'inputTranscript' && msg.text) {
          setLiveVoiceTranscript((prev) => {
            const last = prev[prev.length - 1];
            if (last && last.role === 'candidate') {
              return [...prev.slice(0, -1), { role: 'candidate', text: last.text + msg.text }];
            }
            return [...prev, { role: 'candidate', text: msg.text }];
          });
        } else if (msg.type === 'outputTranscript' && msg.text) {
          setLiveVoiceTranscript((prev) => {
            const last = prev[prev.length - 1];
            if (last && last.role === 'examiner') {
              return [...prev.slice(0, -1), { role: 'examiner', text: last.text + msg.text }];
            }
            return [...prev, { role: 'examiner', text: msg.text }];
          });
        } else if (msg.type === 'error') {
          setVoiceError(msg.message || 'Ошибка Live Voice соединения.');
          stopLiveVoiceSession();
          setVoiceStatus('error');
        }
      };

      ws.onerror = () => {
        setVoiceError('Не удалось установить WebSocket-соединение с Live Voice. Используйте интерактивный режим диалога.');
        stopLiveVoiceSession();
        setVoiceStatus('error');
      };
    } catch (err: any) {
      setVoiceError(
        err?.name === 'NotAllowedError'
          ? 'Доступ к микрофону отклонен. Разрешите микрофон в браузере или переключитесь на режим «Диалог с экзаменатором».'
          : 'Микрофон недоступен в текущей среде. Переключитесь на интерактивный диалог.'
      );
      stopLiveVoiceSession();
      setVoiceStatus('error');
    }
  };

  // =========================================================================
  // 2. TIMED READING & LISTENING DRILLS
  // =========================================================================
  const [drillSkill, setDrillSkill] = useState<'reading' | 'listening'>('reading');
  const [selectedReadingIdx, setSelectedReadingIdx] = useState(0);
  const activeReading: ReadingPassageDrill = READING_DRILLS[selectedReadingIdx];
  const [readingAnswers, setReadingAnswers] = useState<Record<string, string>>({});
  const [readingSubmitted, setReadingSubmitted] = useState(false);
  const [readingSecondsLeft, setReadingSecondsLeft] = useState(activeReading.timeLimitSeconds);
  const [isReadingTimerActive, setIsReadingTimerActive] = useState(false);
  const [aiExplanations, setAiExplanations] = useState<Record<string, string>>({});
  const [loadingExplainId, setLoadingExplainId] = useState<string | null>(null);

  useEffect(() => {
    setReadingSecondsLeft(activeReading.timeLimitSeconds);
    setIsReadingTimerActive(false);
    setReadingAnswers({});
    setReadingSubmitted(false);
    setAiExplanations({});
  }, [selectedReadingIdx, activeReading.timeLimitSeconds]);

  useEffect(() => {
    if (!isReadingTimerActive) return;
    const id = window.setInterval(() => {
      setReadingSecondsLeft((s) => {
        if (s <= 1) {
          setIsReadingTimerActive(false);
          setReadingSubmitted(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isReadingTimerActive]);

  const readingScore = useMemo(() => {
    let correct = 0;
    activeReading.questions.forEach((q) => {
      const userVal = (readingAnswers[q.id] || '').trim().toLowerCase();
      const expected = q.correctAnswer.trim().toLowerCase();
      if (userVal === expected || (expected === 'harbour' && userVal === 'harbor')) {
        correct++;
      }
    });
    return correct;
  }, [activeReading, readingAnswers]);

  const handleAskAiExplanation = async (
    qId: string,
    questionPrompt: string,
    correctAnswer: string,
    userAnswer: string | undefined,
    evidenceText: string
  ) => {
    setLoadingExplainId(qId);
    try {
      const res = await fetch('/api/ielts/explain-reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionPrompt, correctAnswer, userAnswer, evidenceText }),
      });
      const data = await res.json();
      setAiExplanations((prev) => ({ ...prev, [qId]: data.explanation }));
    } catch {
      // ignore
    } finally {
      setLoadingExplainId(null);
    }
  };

  // Listening state
  const [selectedListeningIdx, setSelectedListeningIdx] = useState(0);
  const activeListening: ListeningDrill = LISTENING_DRILLS[selectedListeningIdx];
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, string>>({});
  const [listeningSubmitted, setListeningSubmitted] = useState(false);
  const [isPlayingListening, setIsPlayingListening] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [listeningSecondsLeft, setListeningSecondsLeft] = useState(activeListening.timeLimitSeconds);
  const [isListeningTimerActive, setIsListeningTimerActive] = useState(false);

  useEffect(() => {
    stopBrowserSpeech();
    setIsPlayingListening(false);
    setListeningAnswers({});
    setListeningSubmitted(false);
    setShowTranscript(false);
    setListeningSecondsLeft(activeListening.timeLimitSeconds);
    setIsListeningTimerActive(false);
  }, [selectedListeningIdx, activeListening.timeLimitSeconds]);

  useEffect(() => {
    if (!isListeningTimerActive) return;
    const id = window.setInterval(() => {
      setListeningSecondsLeft((s) => {
        if (s <= 1) {
          setIsListeningTimerActive(false);
          setListeningSubmitted(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isListeningTimerActive]);

  const handlePlayListeningAudio = async () => {
    if (isPlayingListening) {
      stopBrowserSpeech();
      setIsPlayingListening(false);
      return;
    }

    setIsLoadingAudio(true);
    setIsListeningTimerActive(true);
    try {
      const res = await fetch('/api/ielts/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lines: activeListening.scriptLines,
          isMultiSpeaker: activeListening.isMultiSpeaker,
        }),
      });
      const data = await res.json();
      if (data.audioBase64) {
        const audio = new Audio(`data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`);
        audio.playbackRate = playbackSpeed;
        audio.onended = () => setIsPlayingListening(false);
        currentAudioRef.current = audio;
        setIsPlayingListening(true);
        setIsLoadingAudio(false);
        await audio.play();
        return;
      }
    } catch {
      // fall through to Web Speech API
    }

    setIsLoadingAudio(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsPlayingListening(true);
      const lines = activeListening.scriptLines;
      lines.forEach((line, i) => {
        const utt = new SpeechSynthesisUtterance(line.text);
        utt.lang = 'en-GB';
        utt.rate = playbackSpeed;
        utt.pitch = i % 2 === 0 ? 1.0 : 1.12;
        if (i === lines.length - 1) {
          utt.onend = () => setIsPlayingListening(false);
        }
        window.speechSynthesis.speak(utt);
      });
    }
  };

  const listeningScore = useMemo(() => {
    let correct = 0;
    activeListening.questions.forEach((q) => {
      const userVal = (listeningAnswers[q.id] || '').trim().toLowerCase();
      const expected = q.correctAnswer.trim().toLowerCase();
      if (userVal === expected || (expected === '90' && userVal === 'ninety') || (expected === '14th' && userVal === '14')) {
        correct++;
      }
    });
    return correct;
  }, [activeListening, listeningAnswers]);

  // =========================================================================
  // 3. 60-SECOND PARAPHRASE & COLLOCATION BLITZ
  // =========================================================================
  const [blitzActive, setBlitzActive] = useState(false);
  const [blitzFinished, setBlitzFinished] = useState(false);
  const [blitzSecondsLeft, setBlitzSecondsLeft] = useState(60);
  const [blitzIndex, setBlitzIndex] = useState(0);
  const [blitzSelectedOption, setBlitzSelectedOption] = useState<number | null>(null);
  const [blitzScore, setBlitzScore] = useState(0);
  const [blitzAttempted, setBlitzAttempted] = useState(0);
  const [blitzStreak, setBlitzStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  useEffect(() => {
    if (!blitzActive) return;
    const id = window.setInterval(() => {
      setBlitzSecondsLeft((s) => {
        if (s <= 1) {
          setBlitzActive(false);
          setBlitzFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [blitzActive]);

  const startBlitz = () => {
    setBlitzSecondsLeft(60);
    setBlitzIndex(0);
    setBlitzSelectedOption(null);
    setBlitzScore(0);
    setBlitzAttempted(0);
    setBlitzStreak(0);
    setBlitzFinished(false);
    setBlitzActive(true);
  };

  const currentBlitz = BLITZ_CHALLENGES[blitzIndex % BLITZ_CHALLENGES.length];

  const handleBlitzAnswer = (idx: number) => {
    if (!blitzActive || blitzSelectedOption !== null) return;
    setBlitzSelectedOption(idx);
    setBlitzAttempted((a) => a + 1);
    if (idx === currentBlitz.correctIndex) {
      setBlitzScore((s) => s + 1);
      setBlitzStreak((st) => {
        const next = st + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });
    } else {
      setBlitzStreak(0);
    }
  };

  const handleNextBlitz = () => {
    setBlitzSelectedOption(null);
    if (blitzIndex + 1 >= BLITZ_CHALLENGES.length) {
      setBlitzActive(false);
      setBlitzFinished(true);
    } else {
      setBlitzIndex((i) => i + 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Real-Time Arena Sub-Mode Selector */}
      <div className="bg-gradient-to-br from-[#FFFEFB] via-amber-50/40 to-rose-50/40 rounded-2xl border border-orange-200/80 p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest font-semibold text-rose-700 mb-1 flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-rose-600" />
            Тренировка IELTS в реальном времени
          </div>
          <h3 className="text-xl font-serif-display font-bold text-stone-900">
            Боевые симуляторы на время и живой ИИ-экзаменатор
          </h3>
          <p className="text-xs text-stone-600 mt-1">
            Отрабатывайте спонтанную речь с ИИ-экзаменатором, решайте Reading &amp; Listening под секундомер и ускоряйте парафраз в 60-секундном блице.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FFF8F0] border border-orange-200/75 rounded-xl shrink-0">
          <button
            onClick={() => setArenaMode('live_speaking')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              arenaMode === 'live_speaking'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            Live-экзамен Speaking
          </button>
          <button
            onClick={() => setArenaMode('timed_drills')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              arenaMode === 'timed_drills'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Headphones className="w-3.5 h-3.5" />
            Reading &amp; Listening на время
          </button>
          <button
            onClick={() => setArenaMode('blitz')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              arenaMode === 'blitz'
                ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            60-сек Блиц Band 8.5+
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* ARENA 1: LIVE SPEAKING EXAMINER */}
      {/* ===================================================================== */}
      {arenaMode === 'live_speaking' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Control & Topic Panel */}
          <div className="lg:col-span-4 bg-[#FFFEFB] rounded-2xl border border-orange-200/80 p-5 shadow-xs space-y-5">
            <div>
              <div className="text-xs font-semibold text-slate-700 mb-2">
                Режим живого экзаменатора:
              </div>
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl">
                <button
                  onClick={() => {
                    stopLiveVoiceSession();
                    setSpeakingEngineMode('dialogue');
                  }}
                  className={`py-2 px-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    speakingEngineMode === 'dialogue'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Интерактивный диалог
                </button>
                <button
                  onClick={() => setSpeakingEngineMode('live_voice')}
                  className={`py-2 px-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    speakingEngineMode === 'live_voice'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Live Voice (Поток)
                </button>
              </div>
              <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                {speakingEngineMode === 'dialogue'
                  ? 'Пошаговый диалог с голосовой озвучкой вопросов, микрофонной диктовкой и мгновенным разбором каждого вашего ответа.'
                  : 'Непрерывный двусторонний голосовой стрим через Gemini Live (микрофон 16kHz ↔ голос экзаменатора 24kHz).'}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <label className="text-xs font-semibold text-slate-700 block">
                Выберите билет экзамена (Part 1–3):
              </label>
              <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                {SPEAKING_TOPICS.map((t, idx) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTopicIdx(idx)}
                    className={`w-full text-left p-3 rounded-xl border text-xs transition-all cursor-pointer ${
                      selectedTopicIdx === idx
                        ? 'border-slate-900 bg-slate-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-[11px] text-amber-800 font-semibold">
                      {t.part} · {t.category}
                    </div>
                    <div className="font-bold text-slate-900 mt-0.5">{t.title}</div>
                  </button>
                ))}
              </div>
            </div>

            {speakingEngineMode === 'dialogue' && (
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-600 font-medium">Озвучивать реплики экзаменатора</span>
                <button
                  onClick={() => {
                    if (autoSpeakExaminer) stopBrowserSpeech();
                    setAutoSpeakExaminer(!autoSpeakExaminer);
                  }}
                  className={`px-3 py-1 rounded-lg font-semibold cursor-pointer transition-colors ${
                    autoSpeakExaminer
                      ? 'bg-slate-900 text-amber-400'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {autoSpeakExaminer ? 'Вкл' : 'Выкл'}
                </button>
              </div>
            )}
          </div>

          {/* Right Live Stage */}
          <div className="lg:col-span-8 space-y-5">
            {speakingEngineMode === 'dialogue' ? (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col min-h-[560px]">
                {/* Top Live Stage Header */}
                <div className="p-4 sm:p-5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] text-amber-400 font-semibold uppercase tracking-wider">
                      {activeSpeakingTopic.part} · Цель Band {targetBand}
                    </div>
                    <div className="text-sm sm:text-base font-serif-display font-bold mt-0.5">
                      {activeSpeakingTopic.title}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs font-mono font-bold tabular-nums flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      {formatSeconds(examSecondsLeft)}
                    </div>

                    {!isDialogueActive ? (
                      <button
                        onClick={startDialogueSession}
                        className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Play className="w-3.5 h-3.5" />
                        Начать экзамен
                      </button>
                    ) : (
                      <button
                        onClick={handleFinishDialogueAndReport}
                        disabled={isGeneratingReport}
                        className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Square className="w-3.5 h-3.5" />
                        {isGeneratingReport ? 'Подводим итог...' : 'Завершить и оценить'}
                      </button>
                    )}
                  </div>
                </div>

                {/* Live Conversation Stream */}
                <div className="flex-1 p-5 space-y-4 overflow-y-auto max-h-[430px] bg-slate-50/50">
                  {dialogueMessages.length === 0 ? (
                    <div className="py-12 text-center max-w-md mx-auto space-y-3">
                      <div className="w-12 h-12 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center mx-auto">
                        <Mic className="w-6 h-6" />
                      </div>
                      <h4 className="text-base font-serif-display font-bold text-slate-900">
                        Готовы к симуляции реального интервью?
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Нажмите «Начать экзамен». Экзаменатор зачитает задание, запустит таймер и после каждого вашего ответа выдаст следующий вопрос + мгновенный разбор лексики и грамматики.
                      </p>
                      <div className="p-3 bg-white rounded-xl border border-slate-200 text-left text-xs text-slate-700 whitespace-pre-line">
                        {activeSpeakingTopic.prompt}
                      </div>
                    </div>
                  ) : (
                    dialogueMessages.map((msg) => (
                      <div key={msg.id} className="space-y-2">
                        <div
                          className={`flex flex-col ${
                            msg.role === 'candidate' ? 'items-end' : 'items-start'
                          }`}
                        >
                          <div className="text-[11px] text-slate-400 mb-1 px-1">
                            {msg.role === 'examiner' ? 'Экзаменатор IELTS' : 'Вы'} · {msg.timestamp}
                          </div>
                          <div
                            className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                              msg.role === 'candidate'
                                ? 'bg-slate-900 text-white rounded-tr-none'
                                : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-xs'
                            }`}
                          >
                            <div>{msg.text}</div>
                            {msg.role === 'examiner' && (
                              <button
                                onClick={() => speakEnglishText(msg.text)}
                                className="mt-2 text-[11px] text-amber-800 font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                              >
                                <Volume2 className="w-3 h-3" />
                                Прослушать еще раз
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Instant Per-Turn Micro-Coaching */}
                        {msg.microFeedback && (
                          <div className="ml-auto max-w-[85%] p-3 bg-amber-50/80 border border-amber-200 rounded-xl text-[11px] space-y-1 text-slate-800">
                            <div className="flex items-center justify-between font-bold text-amber-950">
                              <span>Мгновенный микро-разбор ответа</span>
                              <span className="tabular-nums">
                                Ориентир: Band {msg.microFeedback.estimatedTurnBand.toFixed(1)}
                              </span>
                            </div>
                            <div>
                              <strong className="text-slate-700">Беглость:</strong> {msg.microFeedback.fluencyNote}
                            </div>
                            <div>
                              <strong className="text-slate-700">Лексика 8.5+:</strong> {msg.microFeedback.lexicalUpgrade}
                            </div>
                            <div>
                              <strong className="text-slate-700">Грамматика:</strong> {msg.microFeedback.grammarFix}
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  )}

                  {isExaminerThinking && (
                    <div className="text-xs text-slate-500 flex items-center gap-2">
                      <div className="w-3.5 h-3.5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                      <span>Экзаменатор анализирует ответ и формулирует следующий вопрос...</span>
                    </div>
                  )}
                </div>

                {/* Input Bar with Voice Dictation */}
                <div className="p-3.5 bg-white border-t border-slate-200 flex items-center gap-2">
                  <button
                    onClick={toggleVoiceDictation}
                    disabled={!isDialogueActive}
                    title={isDictating ? 'Остановить запись речи' : 'Ответить голосом (диктовка)'}
                    className={`p-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer disabled:opacity-40 flex items-center gap-1.5 shrink-0 ${
                      isDictating
                        ? 'bg-rose-600 border-rose-600 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {isDictating ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-amber-700" />}
                    <span className="hidden sm:inline">{isDictating ? 'Стоп' : 'Голос'}</span>
                  </button>

                  <input
                    type="text"
                    value={candidateInput}
                    disabled={!isDialogueActive}
                    onChange={(e) => setCandidateInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendCandidateTurn()}
                    placeholder={
                      isDialogueActive
                        ? 'Ответьте на английском (голосом или текстом)...'
                        : 'Нажмите «Начать экзамен» выше, чтобы стартовать'
                    }
                    className="flex-1 text-xs sm:text-sm p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-800 disabled:opacity-60"
                  />

                  <button
                    onClick={handleSendCandidateTurn}
                    disabled={!isDialogueActive || !candidateInput.trim() || isExaminerThinking}
                    className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <Send className="w-4 h-4 text-amber-400" />
                    <span className="hidden sm:inline">Ответить</span>
                  </button>
                </div>
              </div>
            ) : (
              /* LIVE VOICE WEBSOCKET (GEMINI 3.8 LIVE) */
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <div className="text-xs font-semibold text-amber-800 uppercase tracking-wider">
                      Gemini Live Audio · 16kHz / 24kHz Real-Time Stream
                    </div>
                    <h4 className="text-lg font-serif-display font-bold text-slate-900 mt-0.5">
                      Голосовой экзаменатор в реальном времени ({activeSpeakingTopic.part})
                    </h4>
                  </div>

                  {voiceStatus === 'connected' || voiceStatus === 'connecting' ? (
                    <button
                      onClick={stopLiveVoiceSession}
                      className="px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer"
                    >
                      <Square className="w-3.5 h-3.5" />
                      Остановить эфир
                    </button>
                  ) : (
                    <button
                      onClick={startLiveVoiceSession}
                      className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer"
                    >
                      <Mic className="w-4 h-4 text-amber-400" />
                      Подключить голосовой экзамен
                    </button>
                  )}
                </div>

                {/* Live Audio Signal Meter */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">
                      Статус канала:{' '}
                      {voiceStatus === 'connected'
                        ? 'Подключено · Говорите в микрофон на английском'
                        : voiceStatus === 'connecting'
                        ? 'Устанавливаем WebSocket-соединение...'
                        : 'Ожидание запуска'}
                    </span>
                    <span className="font-mono tabular-nums text-slate-500">Микрофон: {micLevel}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 transition-all duration-100"
                      style={{ width: `${micLevel}%` }}
                    />
                  </div>
                </div>

                {voiceError && (
                  <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div>{voiceError}</div>
                      <button
                        onClick={() => setSpeakingEngineMode('dialogue')}
                        className="font-bold underline cursor-pointer"
                      >
                        Перейти в режим интерактивного диалога →
                      </button>
                    </div>
                  </div>
                )}

                <div className="p-4 bg-slate-50/60 border border-slate-200 rounded-xl min-h-[240px] max-h-[340px] overflow-y-auto space-y-3 text-xs">
                  {liveVoiceTranscript.length === 0 ? (
                    <div className="text-slate-500 text-center py-12">
                      Здесь появится живая расшифровка вашего разговора с экзаменатором. Тема: «{activeSpeakingTopic.title}».
                    </div>
                  ) : (
                    liveVoiceTranscript.map((item, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-xl ${
                          item.role === 'examiner'
                            ? 'bg-white border border-slate-200 text-slate-800'
                            : 'bg-slate-900 text-white ml-8'
                        }`}
                      >
                        <div className="text-[10px] uppercase tracking-wider font-semibold opacity-70 mb-1">
                          {item.role === 'examiner' ? 'Examiner' : 'Candidate'}
                        </div>
                        <div className="leading-relaxed">{item.text}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Final Session Report */}
            {finalReport && (
              <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-5 shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <div className="text-xs uppercase tracking-widest font-semibold text-amber-400">
                      Итоговый отчет Live-интервью
                    </div>
                    <h4 className="text-2xl font-serif-display font-bold mt-1">
                      Оценка сессии: Band {finalReport.overallBand.toFixed(1)}
                    </h4>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-center text-xs">
                    {[
                      ['Fluency', finalReport.fluencyBand],
                      ['Lexical', finalReport.lexicalBand],
                      ['Grammar', finalReport.grammarBand],
                      ['Pronunc.', finalReport.pronunciationBand],
                    ].map(([label, score]) => (
                      <div key={String(label)} className="px-3 py-2 bg-slate-800 rounded-xl">
                        <div className="text-[10px] text-slate-400">{label}</div>
                        <div className="text-sm font-bold text-amber-400 tabular-nums mt-0.5">
                          {Number(score).toFixed(1)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{finalReport.summary}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 bg-slate-800/70 rounded-xl space-y-2">
                    <div className="font-bold text-emerald-400">Сильные стороны</div>
                    {finalReport.strengths.map((s, i) => (
                      <div key={i} className="text-slate-200">· {s}</div>
                    ))}
                  </div>
                  <div className="p-4 bg-slate-800/70 rounded-xl space-y-2">
                    <div className="font-bold text-amber-400">Точки роста к Band {targetBand}</div>
                    {finalReport.improvements.map((s, i) => (
                      <div key={i} className="text-slate-200">· {s}</div>
                    ))}
                  </div>
                </div>

                {finalReport.upgradedExamples.length > 0 && (
                  <div className="space-y-2 text-xs">
                    <div className="font-bold text-slate-400 uppercase tracking-wider text-[11px]">
                      Апгрейд формулировок до Band 8.5+
                    </div>
                    {finalReport.upgradedExamples.map((ex, i) => (
                      <div key={i} className="p-3 bg-slate-800/60 rounded-xl space-y-1">
                        <div className="text-rose-300 line-through">{ex.original}</div>
                        <div className="text-emerald-300 font-semibold">{ex.upgraded}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* ARENA 2: TIMED READING & LISTENING DRILLS */}
      {/* ===================================================================== */}
      {arenaMode === 'timed_drills' && (
        <div className="space-y-5">
          {/* Switch between Reading & Listening */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
              <button
                onClick={() => setDrillSkill('reading')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  drillSkill === 'reading'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-700" />
                Academic Reading ({READING_DRILLS.length} текста)
              </button>
              <button
                onClick={() => setDrillSkill('listening')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  drillSkill === 'listening'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Headphones className="w-3.5 h-3.5 text-amber-700" />
                Academic Listening ({LISTENING_DRILLS.length} секции)
              </button>
            </div>

            {drillSkill === 'reading' ? (
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-slate-900 tabular-nums flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-700" />
                  {formatSeconds(readingSecondsLeft)}
                </span>
                <button
                  onClick={() => setIsReadingTimerActive(!isReadingTimerActive)}
                  className="px-3.5 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold cursor-pointer"
                >
                  {isReadingTimerActive ? 'Пауза таймера' : 'Старт таймера'}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-slate-900 tabular-nums flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-700" />
                  {formatSeconds(listeningSecondsLeft)}
                </span>
              </div>
            )}
          </div>

          {drillSkill === 'reading' ? (
            <div className="space-y-5">
              {/* Passage selector */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {READING_DRILLS.map((r, idx) => (
                  <button
                    key={r.id}
                    onClick={() => setSelectedReadingIdx(idx)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedReadingIdx === idx
                        ? 'border-slate-900 bg-white shadow-xs'
                        : 'border-slate-200 bg-white/70 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-[11px] text-amber-800 font-semibold">
                      {r.topic} · {r.difficulty}
                    </div>
                    <div className="text-sm font-serif-display font-bold text-slate-900 mt-1">
                      {r.title}
                    </div>
                  </button>
                ))}
              </div>

              {/* Split Screen Reading Passage + Questions */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Passage */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                  <div className="border-b border-slate-100 pb-3">
                    <div className="text-xs text-slate-500">
                      {activeReading.topic} · {activeReading.difficulty}
                    </div>
                    <h4 className="text-xl font-serif-display font-bold text-slate-900 mt-0.5">
                      {activeReading.title}
                    </h4>
                  </div>

                  <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {activeReading.paragraphs.map((p) => (
                      <div key={p.label} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-md bg-slate-900 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {p.label}
                        </span>
                        <p>{p.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Questions */}
                <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h5 className="text-sm font-bold text-slate-900">
                      Вопросы ({activeReading.questions.length})
                    </h5>
                    {readingSubmitted && (
                      <span className="text-xs font-bold text-emerald-800 tabular-nums">
                        Результат: {readingScore} / {activeReading.questions.length}
                      </span>
                    )}
                  </div>

                  <div className="space-y-4">
                    {activeReading.questions.map((q, idx) => {
                      const userAns = readingAnswers[q.id] || '';
                      const isCorrect =
                        userAns.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase() ||
                        (q.correctAnswer.toLowerCase() === 'harbour' && userAns.trim().toLowerCase() === 'harbor');
                      const evidencePara =
                        activeReading.paragraphs.find((p) => p.label === q.evidenceParagraph)?.text || '';

                      return (
                        <div key={q.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2.5 text-xs">
                          <div className="font-semibold text-slate-900">
                            {idx + 1}. {q.prompt}
                          </div>

                          {q.options ? (
                            <div className="space-y-1.5">
                              {q.options.map((opt) => (
                                <button
                                  key={opt}
                                  disabled={readingSubmitted}
                                  onClick={() => {
                                    if (!isReadingTimerActive && !readingSubmitted) {
                                      setIsReadingTimerActive(true);
                                    }
                                    setReadingAnswers((prev) => ({ ...prev, [q.id]: opt }));
                                  }}
                                  className={`w-full text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                                    userAns === opt
                                      ? 'border-slate-900 bg-slate-900 text-white font-semibold'
                                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <input
                              type="text"
                              disabled={readingSubmitted}
                              value={userAns}
                              onChange={(e) => {
                                if (!isReadingTimerActive && !readingSubmitted) {
                                  setIsReadingTimerActive(true);
                                }
                                setReadingAnswers((prev) => ({ ...prev, [q.id]: e.target.value }));
                              }}
                              placeholder="Введите точное слово из текста..."
                              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-800"
                            />
                          )}

                          {readingSubmitted && (
                            <div className="pt-2 border-t border-slate-200 space-y-2">
                              <div className="flex items-center justify-between font-bold">
                                {isCorrect ? (
                                  <span className="text-emerald-700 flex items-center gap-1">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Верно · Абзац {q.evidenceParagraph}
                                  </span>
                                ) : (
                                  <span className="text-rose-700 flex items-center gap-1">
                                    <XCircle className="w-3.5 h-3.5" />
                                    Ответ: {q.correctAnswer} (Абзац {q.evidenceParagraph})
                                  </span>
                                )}
                              </div>
                              <p className="text-slate-600 leading-relaxed">{q.explanation}</p>

                              {aiExplanations[q.id] ? (
                                <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-lg text-slate-800 whitespace-pre-line">
                                  {aiExplanations[q.id]}
                                </div>
                              ) : (
                                <button
                                  onClick={() =>
                                    handleAskAiExplanation(q.id, q.prompt, q.correctAnswer, userAns, evidencePara)
                                  }
                                  disabled={loadingExplainId === q.id}
                                  className="text-amber-800 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                                >
                                  <Sparkles className="w-3 h-3" />
                                  {loadingExplainId === q.id ? 'Анализируем...' : 'Подробный разбор ИИ'}
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    {!readingSubmitted ? (
                      <button
                        onClick={() => {
                          setIsReadingTimerActive(false);
                          setReadingSubmitted(true);
                        }}
                        className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold cursor-pointer"
                      >
                        Проверить ответы
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setReadingAnswers({});
                          setReadingSubmitted(false);
                          setReadingSecondsLeft(activeReading.timeLimitSeconds);
                          setAiExplanations({});
                        }}
                        className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl text-xs font-semibold cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Пройти текст заново
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* LISTENING DRILL */
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {LISTENING_DRILLS.map((l, idx) => (
                  <button
                    key={l.id}
                    onClick={() => setSelectedListeningIdx(idx)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedListeningIdx === idx
                        ? 'border-slate-900 bg-white shadow-xs'
                        : 'border-slate-200 bg-white/70 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-[11px] text-amber-800 font-semibold">{l.section}</div>
                    <div className="text-sm font-serif-display font-bold text-slate-900 mt-1">
                      {l.title}
                    </div>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Audio Player & Transcript */}
                <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
                  <div>
                    <div className="text-xs text-amber-800 font-semibold">{activeListening.section}</div>
                    <h4 className="text-lg font-serif-display font-bold text-slate-900 mt-0.5">
                      {activeListening.title}
                    </h4>
                    <div className="text-xs text-slate-500 mt-1">
                      Спикеры: {activeListening.speakers.map((s) => `${s.name} (${s.role})`).join(' · ')}
                    </div>
                  </div>

                  <div className="p-4 bg-slate-900 text-white rounded-xl space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        onClick={handlePlayListeningAudio}
                        disabled={isLoadingAudio}
                        className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer"
                      >
                        {isLoadingAudio ? (
                          <span>Генерируем голос...</span>
                        ) : isPlayingListening ? (
                          <>
                            <Pause className="w-4 h-4" />
                            <span>Остановить аудио</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4" />
                            <span>Воспроизвести запись</span>
                          </>
                        )}
                      </button>

                      <div className="flex items-center gap-1">
                        {[0.9, 1.0, 1.15].map((spd) => (
                          <button
                            key={spd}
                            onClick={() => setPlaybackSpeed(spd)}
                            className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer ${
                              playbackSpeed === spd
                                ? 'bg-slate-700 text-amber-400 font-bold'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {spd}x
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-300">
                      Совет: в реальном IELTS запись звучит ровно 1 раз. Слушайте и сразу заполняйте пропуски справа.
                    </div>
                  </div>

                  <div>
                    <button
                      onClick={() => setShowTranscript(!showTranscript)}
                      className="text-xs font-semibold text-slate-700 hover:text-slate-900 underline cursor-pointer"
                    >
                      {showTranscript ? 'Скрыть аудиоскрипт' : 'Показать аудиоскрипт (для самопроверки)'}
                    </button>

                    {showTranscript && (
                      <div className="mt-3 p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5 text-xs text-slate-700 max-h-[280px] overflow-y-auto">
                        {activeListening.scriptLines.map((line, i) => (
                          <div key={i}>
                            <strong className="text-slate-900">{line.speaker}:</strong> {line.text}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Listening Questions */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h5 className="text-sm font-bold text-slate-900">
                      Задания секции ({activeListening.questions.length})
                    </h5>
                    {listeningSubmitted && (
                      <span className="text-xs font-bold text-emerald-800 tabular-nums">
                        Результат: {listeningScore} / {activeListening.questions.length}
                      </span>
                    )}
                  </div>

                  <div className="space-y-4">
                    {activeListening.questions.map((q, idx) => {
                      const userAns = listeningAnswers[q.id] || '';
                      const isCorrect =
                        userAns.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase() ||
                        (q.correctAnswer === '90' && userAns.trim().toLowerCase() === 'ninety') ||
                        (q.correctAnswer === '14th' && userAns.trim() === '14');
                      const fullScript = activeListening.scriptLines.map((l) => `${l.speaker}: ${l.text}`).join(' ');

                      return (
                        <div key={q.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2.5 text-xs">
                          <div className="font-semibold text-slate-900">
                            {idx + 1}. {q.prompt}
                          </div>

                          {q.options ? (
                            <div className="space-y-1.5">
                              {q.options.map((opt) => (
                                <button
                                  key={opt}
                                  disabled={listeningSubmitted}
                                  onClick={() => setListeningAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                                  className={`w-full text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                                    userAns === opt
                                      ? 'border-slate-900 bg-slate-900 text-white font-semibold'
                                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <input
                              type="text"
                              disabled={listeningSubmitted}
                              value={userAns}
                              onChange={(e) => setListeningAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                              placeholder="Введите услышанное слово или число..."
                              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-800"
                            />
                          )}

                          {listeningSubmitted && (
                            <div className="pt-2 border-t border-slate-200 space-y-2">
                              {isCorrect ? (
                                <span className="text-emerald-700 font-bold flex items-center gap-1">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Точно!
                                </span>
                              ) : (
                                <span className="text-rose-700 font-bold flex items-center gap-1">
                                  <XCircle className="w-3.5 h-3.5" />
                                  Правильный ответ: {q.correctAnswer}
                                </span>
                              )}
                              <p className="text-slate-600 leading-relaxed">{q.explanation}</p>

                              {aiExplanations[q.id] ? (
                                <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-lg text-slate-800 whitespace-pre-line">
                                  {aiExplanations[q.id]}
                                </div>
                              ) : (
                                <button
                                  onClick={() =>
                                    handleAskAiExplanation(q.id, q.prompt, q.correctAnswer, userAns, fullScript)
                                  }
                                  disabled={loadingExplainId === q.id}
                                  className="text-amber-800 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                                >
                                  <Sparkles className="w-3 h-3" />
                                  {loadingExplainId === q.id ? 'Разбираем дистрактор...' : 'Разбор дистрактора от ИИ'}
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-2">
                    {!listeningSubmitted ? (
                      <button
                        onClick={() => {
                          setIsListeningTimerActive(false);
                          setListeningSubmitted(true);
                          setShowTranscript(true);
                        }}
                        className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold cursor-pointer"
                      >
                        Проверить Listening
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setListeningAnswers({});
                          setListeningSubmitted(false);
                          setShowTranscript(false);
                          setListeningSecondsLeft(activeListening.timeLimitSeconds);
                        }}
                        className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl text-xs font-semibold cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Пройти секцию заново
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* ARENA 3: 60-SECOND PARAPHRASE & COLLOCATION BLITZ */}
      {/* ===================================================================== */}
      {arenaMode === 'blitz' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <div className="text-xs font-semibold text-amber-800 uppercase tracking-wider">
                Скоростной спринт · Парафраз, коллокации и грамматика
              </div>
              <h4 className="text-xl font-serif-display font-bold text-slate-900 mt-0.5">
                60-секундный блиц уровня Band 8.5+
              </h4>
            </div>

            <div className="flex items-center gap-4 text-xs">
              <div className="px-3 py-1.5 bg-slate-100 rounded-lg font-semibold text-slate-700 tabular-nums">
                Серия: {blitzStreak} (рекорд: {bestStreak})
              </div>
              <div className="px-3 py-1.5 bg-slate-900 text-amber-400 rounded-lg font-mono font-bold tabular-nums flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {formatSeconds(blitzSecondsLeft)}
              </div>
            </div>
          </div>

          {!blitzActive && !blitzFinished ? (
            <div className="py-10 text-center max-w-lg mx-auto space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center mx-auto">
                <Flame className="w-6 h-6" />
              </div>
              <h5 className="text-lg font-serif-display font-bold text-slate-900">
                Тренируйте рефлекс академического английского
              </h5>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                У вас есть ровно 60 секунд, чтобы пройти 10 вопросов на мгновенный выбор точного парафраза, графических глаголов Task 1 и безошибочных инверсий.
              </p>
              <button
                onClick={startBlitz}
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 text-amber-400" />
                Запустить 60-секундный блиц
              </button>
            </div>
          ) : blitzFinished ? (
            <div className="py-8 text-center max-w-md mx-auto space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center mx-auto">
                <Award className="w-7 h-7" />
              </div>
              <h5 className="text-2xl font-serif-display font-bold text-slate-900">
                Блиц завершен: {blitzScore} из {blitzAttempted || BLITZ_CHALLENGES.length}
              </h5>
              <p className="text-xs text-slate-600">
                Максимальная серия точных ответов подряд: {bestStreak}. Регулярные 1-минутные спринты ускоряют подбор лексики на реальном экзамене Writing & Speaking.
              </p>
              <button
                onClick={startBlitz}
                className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-amber-400" />
                Сыграть еще раунд
              </button>
            </div>
          ) : (
            <div className="space-y-5 max-w-3xl mx-auto">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  Вопрос {blitzIndex + 1} из {BLITZ_CHALLENGES.length} · {currentBlitz.bandTag}
                </span>
                <span className="font-semibold text-slate-800 tabular-nums">Счет: {blitzScore}</span>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="text-xs font-semibold text-amber-800">{currentBlitz.prompt}</div>
                <div className="text-sm sm:text-base font-serif-display font-bold text-slate-900">
                  «{currentBlitz.baseSentence}»
                </div>
              </div>

              <div className="space-y-2.5">
                {currentBlitz.options.map((opt, idx) => {
                  const isPicked = blitzSelectedOption === idx;
                  const isCorrect = idx === currentBlitz.correctIndex;
                  const showState = blitzSelectedOption !== null;

                  let style = 'border-slate-200 bg-white text-slate-800 hover:border-slate-400';
                  if (showState) {
                    if (isCorrect) style = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
                    else if (isPicked) style = 'border-rose-500 bg-rose-50 text-rose-900';
                    else style = 'border-slate-200 bg-slate-50 text-slate-400';
                  }

                  return (
                    <button
                      key={idx}
                      disabled={showState}
                      onClick={() => handleBlitzAnswer(idx)}
                      className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {blitzSelectedOption !== null && (
                <div className="p-4 bg-slate-900 text-white rounded-xl text-xs space-y-3">
                  <div className="leading-relaxed text-slate-200">{currentBlitz.explanationRu}</div>
                  <div className="flex justify-end">
                    <button
                      onClick={handleNextBlitz}
                      className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Следующий вопрос</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
