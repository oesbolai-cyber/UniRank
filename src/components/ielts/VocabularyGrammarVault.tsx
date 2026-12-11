import React, { useState, useMemo } from 'react';
import { BookOpen, Check, Copy, Search, Sparkles } from 'lucide-react';
import { VOCABULARY_CLUSTERS, GRAMMAR_BLUEPRINTS } from '../../data/ieltsContent';

interface VocabularyGrammarVaultProps {
  onSendPhraseToWriting?: (phrase: string) => void;
}

export const VocabularyGrammarVault: React.FC<VocabularyGrammarVaultProps> = ({
  onSendPhraseToWriting,
}) => {
  const [sectionMode, setSectionMode] = useState<'vocab' | 'grammar'>('vocab');
  const [selectedThemeId, setSelectedThemeId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredClusters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VOCABULARY_CLUSTERS.filter((cluster) =>
      selectedThemeId === 'all' ? true : cluster.id === selectedThemeId
    )
      .map((cluster) => ({
        ...cluster,
        items: cluster.items.filter((item) => {
          if (!q) return true;
          return (
            item.phrase.toLowerCase().includes(q) ||
            item.meaningRu.toLowerCase().includes(q) ||
            item.upgradeFrom.toLowerCase().includes(q) ||
            item.example.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((cluster) => cluster.items.length > 0);
  }, [selectedThemeId, searchQuery]);

  const filteredGrammar = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return GRAMMAR_BLUEPRINTS;
    return GRAMMAR_BLUEPRINTS.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.pattern.toLowerCase().includes(q) ||
        g.strongExample.toLowerCase().includes(q) ||
        g.explanationRu.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Search Controls */}
      <div className="bg-gradient-to-br from-[#FFFEFB] via-amber-50/40 to-teal-50/35 rounded-2xl border border-orange-200/80 p-6 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest font-semibold text-teal-800 mb-1 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-teal-700" />
              Лексический и синтаксический эталон
            </div>
            <h3 className="text-xl font-serif-display font-bold text-stone-900">
              Банк коллокаций и грамматики уровня Band 8.5+
            </h3>
            <p className="text-xs text-stone-600 mt-1">
              Заменяйте бытовые слова точными академическими сочетаниями и сложными структурами без заученных штампов.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#FFF8F0] border border-orange-200/70 rounded-xl shrink-0 self-start">
            <button
              onClick={() => setSectionMode('vocab')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                sectionMode === 'vocab'
                  ? 'bg-teal-700 text-white shadow-2xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Коллокации (31)
            </button>
            <button
              onClick={() => setSectionMode('grammar')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                sectionMode === 'grammar'
                  ? 'bg-orange-600 text-white shadow-2xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Грамматика C1/C2 (6)
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center gap-3 pt-4 border-t border-orange-100">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-teal-700 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск фразы, перевода или конструкции (например, inversion, mobility, plummet)..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#FFF8F0]/70 border border-orange-200 rounded-xl text-xs focus:outline-none focus:border-teal-600"
            />
          </div>

          {sectionMode === 'vocab' && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
              <button
                onClick={() => setSelectedThemeId('all')}
                className={`px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedThemeId === 'all'
                    ? 'bg-teal-700 text-white font-semibold'
                    : 'bg-[#FFF8F0] border border-orange-200/70 text-stone-600 hover:bg-teal-50'
                }`}
              >
                Все темы
              </button>
              {VOCABULARY_CLUSTERS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedThemeId(c.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    selectedThemeId === c.id
                      ? 'bg-teal-700 text-white font-semibold'
                      : 'bg-[#FFF8F0] border border-orange-200/70 text-stone-600 hover:bg-teal-50'
                  }`}
                >
                  {c.themeRu}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Vocabulary Clusters View */}
      {sectionMode === 'vocab' && (
        <div className="space-y-6">
          {filteredClusters.length === 0 ? (
            <div className="bg-[#FFFEFB] rounded-2xl border border-orange-200/80 p-10 text-center text-xs text-stone-500">
              По запросу «{searchQuery}» ничего не найдено. Попробуйте очистить фильтр.
            </div>
          ) : (
            filteredClusters.map((cluster) => (
              <div
                key={cluster.id}
                className="bg-[#FFFEFB] rounded-2xl border border-orange-200/80 p-6 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-orange-100">
                  <div>
                    <h4 className="text-base font-serif-display font-bold text-stone-900">
                      {cluster.themeRu}
                    </h4>
                    <div className="text-xs text-stone-500 mt-0.5">
                      <span>{cluster.theme}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span className="text-teal-800 font-semibold">{cluster.bandLevel}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span className="tabular-nums">{cluster.items.length} выражений</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cluster.items.map((item, idx) => {
                    const key = `${cluster.id}-${idx}`;
                    const isCopied = copiedKey === key;
                    return (
                      <div
                        key={key}
                        className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-sm font-bold text-slate-900 font-serif-display">
                                {item.phrase}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5">
                                <span>{item.partOfSpeech}</span>
                                <span aria-hidden="true" className="mx-1.5">·</span>
                                <span>вместо «{item.upgradeFrom}»</span>
                              </div>
                            </div>
                            <button
                              onClick={() => handleCopy(item.phrase, key)}
                              title="Скопировать фразу"
                              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-white border border-transparent hover:border-slate-200 transition-colors cursor-pointer shrink-0"
                            >
                              {isCopied ? (
                                <Check className="w-3.5 h-3.5 text-emerald-700" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>

                          <p className="text-xs text-slate-700 font-medium mt-2">
                            {item.meaningRu}
                          </p>
                          <p className="text-xs text-slate-600 italic mt-1.5 leading-relaxed">
                            «{item.example}»
                          </p>
                        </div>

                        {onSendPhraseToWriting && (
                          <div className="pt-2 border-t border-slate-200/60 flex justify-end">
                            <button
                              onClick={() => onSendPhraseToWriting(item.phrase)}
                              className="text-[11px] font-semibold text-amber-800 hover:text-amber-950 flex items-center gap-1 cursor-pointer"
                            >
                              <Sparkles className="w-3 h-3" />
                              Вставить в эссе Writing
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Grammar Blueprints View */}
      {sectionMode === 'grammar' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredGrammar.map((g) => (
            <div
              key={g.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-semibold text-amber-800 uppercase tracking-wider">
                      {g.bandImpact}
                    </div>
                    <h4 className="text-base font-serif-display font-bold text-slate-900 mt-0.5">
                      {g.title}
                    </h4>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-900 text-amber-300 rounded-lg font-mono text-[11px]">
                  {g.pattern}
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200/70 text-slate-700">
                    <span className="font-semibold text-rose-800 block mb-0.5">Band 6.0 (Базовый вариант):</span>
                    {g.weakExample}
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/70 text-slate-900">
                    <span className="font-semibold text-emerald-800 block mb-0.5">Band 8.5+ (Академический эталон):</span>
                    <span className="font-serif-display text-sm">{g.strongExample}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{g.explanationRu}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => handleCopy(g.strongExample, g.id)}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedKey === g.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="text-emerald-700">Скопировано</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Скопировать эталон</span>
                    </>
                  )}
                </button>

                {onSendPhraseToWriting && (
                  <button
                    onClick={() => onSendPhraseToWriting(g.strongExample)}
                    className="text-xs font-semibold text-amber-800 hover:text-amber-950 flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Использовать как образец
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
