import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Lightbulb,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { University } from '../types/university';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface AiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  shortlistedUnis?: University[];
  currentContext?: string;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({
  isOpen,
  onClose,
  shortlistedUnis = [],
  currentContext = '',
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Здравствуйте! Я ваш академический ИИ-консультант по поступлению в топовые университеты мира.\n\nВы можете спросить меня о:\n• Проходных баллах GPA, IELTS, TOEFL и правилах сдачи SAT/ACT;\n• Получении 100% Need-Blind стипендий (Гарвард, MIT, Принстон, Йель);\n• Стратегии написания эссе Personal Statement и внеклассных проектах (Spike);\n• Подборе вузов под ваши текущие оценки.\n\nО чем бы вы хотели узнать?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const quickPrompts = [
    'Какие вузы дают 100% стипендию иностранцам?',
    'Какой IELTS и SAT требуется для MIT и Oxford?',
    'Как написать сильное эссе Personal Statement?',
    'Стоит ли подавать в Early Action?',
    'Посоветуй вузы при бюджете до $5,000 в год',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, messages]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Build context string from shortlisted unis if available
      let fullContext = currentContext;
      if (shortlistedUnis.length > 0) {
        const uniSummary = shortlistedUnis.map((u) => `${u.nameRu} (QS #${u.rankQS}, IELTS ${u.requirements.minIelts}, SAT ${u.requirements.satPolicy})`).join('; ');
        fullContext += `\nВузы в шорт-листе абитуриента: ${uniSummary}`;
      }

      const response = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          context: fullContext,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Ошибка сервера: ${response.status}`);
      }

      const data = await response.json();
      const assistantMessage: ChatMessage = {
        id: `a_${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'Извините, не удалось сформировать ответ.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error('Chat error:', err);
      const errorMessage: ChatMessage = {
        id: `err_${Date.now()}`,
        role: 'assistant',
        content: `⚠️ Не удалось связаться с ИИ-сервером: ${err.message}. Пожалуйста, повторите запрос или проверьте соединение.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: 'welcome_reset',
        role: 'assistant',
        content: 'История очищена. Задайте любой интересующий вас вопрос по поступлению, требованиям или стипендиям.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Backdrop for mobile */}
      <div
        className="fixed inset-0 bg-[#1E1410]/45 sm:hidden backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Main Chat Window */}
      <div
        className={`relative z-10 bg-[#FFFEFB] rounded-2xl shadow-2xl border border-orange-200/80 flex flex-col overflow-hidden transition-all duration-200 w-full ${
          isExpanded
            ? 'sm:w-[680px] h-[92vh] sm:h-[750px]'
            : 'sm:w-[440px] h-[85vh] sm:h-[600px]'
        }`}
      >
        {/* Chat Window Header */}
        <div className="p-4 bg-gradient-to-r from-[#2D201B] via-[#3A2720] to-[#4A2820] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-300 via-orange-400 to-rose-400 text-[#2D201B] flex items-center justify-center font-bold shadow-xs">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-serif-display font-bold text-sm tracking-tight text-white">
                <span>ИИ-консультант UniCriteria</span>
                <span className="text-[10px] px-1.5 py-0.2 bg-amber-400/20 text-amber-200 rounded border border-amber-300/30 font-sans">
                  Gemini
                </span>
              </div>
              <div className="text-[11px] text-orange-100/80">
                Эксперт по требованиям и поступлению
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleClearHistory}
              title="Очистить переписку"
              className="p-1.5 hover:bg-white/10 text-orange-100/85 rounded-md transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              title={isExpanded ? 'Уменьшить окно' : 'Развернуть шире'}
              className="hidden sm:inline-flex p-1.5 hover:bg-white/10 text-orange-100/85 rounded-md transition-colors cursor-pointer"
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              title="Закрыть"
              className="p-1.5 hover:bg-white/10 text-orange-100/85 rounded-md transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Shortlist context pill indicator if items exist */}
        {shortlistedUnis.length > 0 && (
          <div className="px-4 py-2 bg-amber-50/80 border-b border-amber-200/70 text-[11px] text-amber-950 flex items-center justify-between">
            <span>
              Учитывает вузы из вашего списка: <strong>{shortlistedUnis.map((u) => u.acronym).join(', ')}</strong>
            </span>
          </div>
        )}

        {/* Chat Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs sm:text-sm bg-[#FFFBF5]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${
                msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              {/* Avatar */}
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-br from-orange-600 to-amber-600 text-white'
                    : 'bg-amber-100 text-amber-900 border border-amber-200'
                }`}
              >
                {msg.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>

              {/* Message content */}
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#2D201B] text-white rounded-tr-none'
                    : 'bg-white border border-orange-200/80 text-stone-800 shadow-xs rounded-tl-none whitespace-pre-wrap'
                }`}
              >
                <div className="prose prose-sm max-w-none text-xs sm:text-sm">
                  {msg.content}
                </div>
                <div
                  className={`text-[10px] mt-1 text-right ${
                    msg.role === 'user' ? 'text-orange-200/70' : 'text-stone-400'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {/* Typing loader */}
          {isLoading && (
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-900 border border-amber-200 flex items-center justify-center shrink-0 text-xs font-bold">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <div className="bg-white border border-orange-200/80 rounded-2xl rounded-tl-none px-4 py-3 shadow-xs">
                <div className="flex items-center gap-1.5 text-xs text-stone-600">
                  <div className="w-2 h-2 rounded-full bg-orange-500 animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-amber-500 animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 rounded-full bg-rose-500 animate-bounce [animation-delay:0.4s]" />
                  <span className="ml-1 text-[11px]">Анализирую требования вузов...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick prompt suggestions */}
        <div className="p-2.5 bg-[#FFF8F0] border-t border-orange-200/70 overflow-x-auto no-scrollbar flex items-center gap-1.5 shrink-0">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qp)}
              disabled={isLoading}
              className="text-[11px] whitespace-nowrap px-2.5 py-1 bg-white hover:bg-orange-50 text-stone-700 border border-orange-200/80 rounded-lg transition-colors cursor-pointer shrink-0 disabled:opacity-50"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Textarea and Send button */}
        <div className="p-3 bg-[#FFFEFB] border-t border-orange-200/80 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-end gap-2"
          >
            <textarea
              ref={inputRef}
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Спросите о требованиях, баллах, стипендиях или эссе..."
              className="flex-1 resize-none bg-[#FFF8F0]/70 border border-orange-200 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 focus:border-orange-500 transition-colors"
            />

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl transition-all cursor-pointer shadow-xs shrink-0 flex items-center justify-center"
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </form>
          <div className="text-[10px] text-stone-400 text-center mt-1.5">
            ИИ-консультант использует Gemini и актуальную базу требований UniCriteria 2025/2026.
          </div>
        </div>
      </div>
    </div>
  );
};
