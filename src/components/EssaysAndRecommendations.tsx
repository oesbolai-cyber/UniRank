import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  FileText,
  GraduationCap,
  Lightbulb,
  Quote,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  BRAG_SHEET_SECTIONS,
  CLICHE_COMPARISONS,
  ESSAY_EXAMPLES,
  EssayCategory,
  RECOMMENDATION_EXAMPLES,
  RecCategory,
} from '../data/essaysAndRecommendations';

export const EssaysAndRecommendations: React.FC = () => {
  const [sectionTab, setSectionTab] = useState<'essays' | 'recommendations' | 'bragsheet'>('essays');
  const [essayFilter, setEssayFilter] = useState<'all' | EssayCategory>('all');
  const [recFilter, setRecFilter] = useState<'all' | RecCategory>('all');

  const [selectedEssayId, setSelectedEssayId] = useState<string>(ESSAY_EXAMPLES[0].id);
  const [selectedRecId, setSelectedRecId] = useState<string>(RECOMMENDATION_EXAMPLES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredEssays = useMemo(() => {
    if (essayFilter === 'all') return ESSAY_EXAMPLES;
    return ESSAY_EXAMPLES.filter((e) => e.category === essayFilter);
  }, [essayFilter]);

  const filteredRecs = useMemo(() => {
    if (recFilter === 'all') return RECOMMENDATION_EXAMPLES;
    return RECOMMENDATION_EXAMPLES.filter((r) => r.category === recFilter);
  }, [recFilter]);

  const activeEssay = useMemo(() => {
    return (
      filteredEssays.find((e) => e.id === selectedEssayId) ||
      filteredEssays[0] ||
      ESSAY_EXAMPLES[0]
    );
  }, [filteredEssays, selectedEssayId]);

  const activeRec = useMemo(() => {
    return (
      filteredRecs.find((r) => r.id === selectedRecId) ||
      filteredRecs[0] ||
      RECOMMENDATION_EXAMPLES[0]
    );
  }, [filteredRecs, selectedRecId]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const buildBragSheetTemplateText = () => {
    return [
      'STUDENT BRAG SHEET FOR RECOMMENDATION LETTER',
      'Student Name: [Имя и фамилия на английском как в паспорте]',
      'Target Universities / Majors: [Список вузов и специальностей]',
      'Deadline: [Желаемая дата отправки — минимум за 4–6 недель до реального дедлайна]',
      '',
      ...BRAG_SHEET_SECTIONS.map(
        (sec) =>
          `${sec.titleEn.toUpperCase()}\n${sec.prompts
            .map((p, i) => `  ${i + 1}. ${p}\n     -> [Ваш ответ с фактами и датами]`)
            .join('\n')}\n`
      ),
    ].join('\n');
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#FFFEFB] via-amber-50/45 to-teal-50/35 rounded-2xl border border-orange-200/80 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest font-semibold text-teal-800 mb-2">
              Библиотека успешных заявок · US, UK и Европа
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif-display font-medium text-stone-900 tracking-tight mb-3">
              Примеры сильных эссе и рекомендательных писем
            </h1>
            <p className="text-sm text-stone-600 leading-relaxed">
              При одинаковых оценках и SAT/IELTS решающий голос всегда за текстами заявки. Изучите реальные образцы уровня Harvard, MIT, Stanford, Oxford и ETH Zurich с детальным разбором того, почему приемная комиссия ставит им высший балл.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0 text-center">
            <div className="px-3.5 py-2.5 bg-teal-50/90 border border-teal-200 rounded-xl">
              <div className="text-lg font-serif-display font-semibold text-teal-950 tabular-nums">
                {ESSAY_EXAMPLES.length}
              </div>
              <div className="text-[11px] text-teal-800">Разборов эссе</div>
            </div>
            <div className="px-3.5 py-2.5 bg-orange-50/90 border border-orange-200 rounded-xl">
              <div className="text-lg font-serif-display font-semibold text-orange-950 tabular-nums">
                {RECOMMENDATION_EXAMPLES.length}
              </div>
              <div className="text-[11px] text-orange-800">Типов писем</div>
            </div>
            <div className="px-3.5 py-2.5 bg-amber-50/90 border border-amber-200 rounded-xl">
              <div className="text-lg font-serif-display font-semibold text-amber-950 tabular-nums">
                100%
              </div>
              <div className="text-[11px] text-amber-800">Формат 2025/26</div>
            </div>
          </div>
        </div>

        {/* Regional Format Comparison Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6 pt-6 border-t border-orange-100 text-xs">
          <div className="p-3.5 bg-orange-50/70 border border-orange-200/80 rounded-xl">
            <div className="font-semibold text-orange-950 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              США (Common App + Supplements)
            </div>
            <p className="text-stone-600 leading-relaxed">
              Ценится личный голос, рефлексия, живая история («Show, don’t tell») и вклад в кампус. 2–3 письма (учителя + counselor).
            </p>
          </div>
          <div className="p-3.5 bg-rose-50/70 border border-rose-200/80 rounded-xl">
            <div className="font-semibold text-rose-950 mb-1 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-rose-600" />
              Британия (UCAS Personal Statement)
            </div>
            <p className="text-stone-600 leading-relaxed">
              85–90% текста — строго о выбранной науке, книгах, олимпиадах и проектах (super-curriculars). Без лирики и без упоминания конкретного вуза.
            </p>
          </div>
          <div className="p-3.5 bg-teal-50/70 border border-teal-200/80 rounded-xl">
            <div className="font-semibold text-teal-950 mb-1 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-teal-700" />
              Европа и магистратура (SoP)
            </div>
            <p className="text-stone-600 leading-relaxed">
              Максимум конкретики: исследовательский опыт, методы, совпадение с лабораториями факультета и карьерная цель.
            </p>
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-5 border-t border-orange-100">
          <button
            onClick={() => setSectionTab('essays')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              sectionTab === 'essays'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'bg-[#FFF8F0] text-stone-700 border border-orange-200/70 hover:bg-teal-50'
            }`}
          >
            <FileText className={`w-3.5 h-3.5 ${sectionTab === 'essays' ? 'text-amber-200' : 'text-teal-700'}`} />
            Мотивационные эссе ({ESSAY_EXAMPLES.length})
          </button>
          <button
            onClick={() => setSectionTab('recommendations')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              sectionTab === 'recommendations'
                ? 'bg-orange-600 text-white shadow-xs'
                : 'bg-[#FFF8F0] text-stone-700 border border-orange-200/70 hover:bg-orange-50'
            }`}
          >
            <UserCheck className={`w-3.5 h-3.5 ${sectionTab === 'recommendations' ? 'text-amber-200' : 'text-orange-600'}`} />
            Рекомендательные письма ({RECOMMENDATION_EXAMPLES.length})
          </button>
          <button
            onClick={() => setSectionTab('bragsheet')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              sectionTab === 'bragsheet'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-[#FFF8F0] text-stone-700 border border-orange-200/70 hover:bg-amber-50'
            }`}
          >
            <ClipboardCheck className={`w-3.5 h-3.5 ${sectionTab === 'bragsheet' ? 'text-amber-100' : 'text-amber-600'}`} />
            Brag Sheet и разбор клише
          </button>
        </div>
      </div>

      {/* TAB 1: ESSAYS */}
      {sectionTab === 'essays' && (
        <div className="space-y-5">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'all', label: 'Все форматы' },
                { key: 'common_app', label: 'Common App (США)' },
                { key: 'ucas', label: 'UCAS (Великобритания)' },
                { key: 'supplement', label: 'Supplements (MIT / Stanford)' },
                { key: 'sop', label: 'Statement of Purpose (Европа)' },
              ] as const
            ).map((f) => (
              <button
                key={f.key}
                onClick={() => setEssayFilter(f.key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  essayFilter === f.key
                    ? 'bg-teal-100 text-teal-950 border-teal-300 font-semibold'
                    : 'bg-[#FFFEFB] text-stone-600 border-orange-200/80 hover:border-teal-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Master-Detail Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar List */}
            <div className="lg:col-span-4 space-y-3">
              {filteredEssays.map((essay) => {
                const isActive = essay.id === activeEssay.id;
                return (
                  <button
                    key={essay.id}
                    onClick={() => setSelectedEssayId(essay.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#2D201B] text-white border-[#2D201B] shadow-sm'
                        : 'bg-[#FFFEFB] text-stone-800 border-orange-200/80 hover:border-orange-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded ${
                          isActive
                            ? 'bg-amber-400 text-[#2D201B]'
                            : 'bg-teal-50 text-teal-800 border border-teal-200/80'
                        }`}
                      >
                        {essay.categoryLabel}
                      </span>
                      <span className={`text-[11px] tabular-nums ${isActive ? 'text-orange-100/75' : 'text-stone-400'}`}>
                        {essay.wordCountLabel}
                      </span>
                    </div>
                    <div className="font-serif-display font-medium text-base leading-snug mb-1">
                      {essay.title}
                    </div>
                    <div className={`text-xs line-clamp-2 ${isActive ? 'text-orange-100/80' : 'text-stone-500'}`}>
                      {essay.subtitleRu}
                    </div>
                    <div className={`text-[11px] mt-2.5 pt-2 border-t ${isActive ? 'border-white/10 text-amber-300' : 'border-orange-100 text-stone-600'}`}>
                      Офферы: {essay.studentProfile.acceptedTo}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Reader Pane */}
            <div className="lg:col-span-8 bg-[#FFFEFB] rounded-2xl border border-orange-200/80 p-6 sm:p-8 shadow-xs space-y-6">
              {/* Metadata Header */}
              <div className="border-b border-slate-100 pb-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">
                    {activeEssay.categoryLabel} · {activeEssay.wordCountLabel}
                  </span>
                  <button
                    onClick={() => handleCopy(activeEssay.id, activeEssay.fullText)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedId === activeEssay.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        Скопировано
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-600" />
                        Скопировать текст
                      </>
                    )}
                  </button>
                </div>

                <h2 className="text-2xl font-serif-display font-medium text-slate-900">
                  {activeEssay.title}
                </h2>
                <p className="text-sm text-slate-600">{activeEssay.subtitleRu}</p>

                {/* Student Profile Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-xs">
                  <div className="p-2.5 bg-slate-50 border border-slate-200/80 rounded-lg">
                    <div className="text-[10px] uppercase text-slate-400 font-semibold">Профиль / Major</div>
                    <div className="font-semibold text-slate-800 mt-0.5">{activeEssay.studentProfile.major}</div>
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200/80 rounded-lg">
                    <div className="text-[10px] uppercase text-slate-400 font-semibold">Академика</div>
                    <div className="font-semibold text-slate-800 mt-0.5">{activeEssay.studentProfile.stats}</div>
                  </div>
                  <div className="p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-lg">
                    <div className="text-[10px] uppercase text-emerald-700 font-semibold">Принят в</div>
                    <div className="font-semibold text-emerald-950 mt-0.5">{activeEssay.studentProfile.acceptedTo}</div>
                  </div>
                </div>

                {/* Prompt Box */}
                <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl text-xs text-amber-950">
                  <span className="font-semibold">Тема (Prompt): </span>
                  {activeEssay.prompt}
                </div>
              </div>

              {/* Full Essay Text */}
              <div className="bg-[#FCFCFD] border border-slate-200/80 rounded-xl p-5 sm:p-6">
                <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-1.5">
                  <Quote className="w-3.5 h-3.5 text-amber-700" />
                  Полный текст на английском языке
                </div>
                <div className="text-[14px] sm:text-[15px] leading-relaxed text-slate-800 whitespace-pre-line font-normal">
                  {activeEssay.fullText}
                </div>
              </div>

              {/* Admissions Officer Breakdown */}
              <div className="space-y-4">
                <h3 className="text-base font-serif-display font-semibold text-slate-900 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-700" />
                  Разбор приемной комиссии: почему это эссе сработало
                </h3>

                <div className="space-y-2.5">
                  {activeEssay.keyTakeawaysRu.map((tip, idx) => (
                    <div key={idx} className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{tip}</span>
                    </div>
                  ))}
                </div>

                {/* Structural Map */}
                <div className="pt-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    Архитектура текста по абзацам
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {activeEssay.paragraphBreakdowns.map((part, idx) => (
                      <div key={idx} className="p-3.5 bg-amber-50/50 border border-amber-200/70 rounded-xl">
                        <div className="text-xs font-bold text-amber-900 mb-1">{part.section}</div>
                        <p className="text-xs text-slate-700 leading-relaxed">{part.explanationRu}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Techniques tags */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span className="text-xs font-medium text-slate-500">Ключевые приемы:</span>
                  {activeEssay.strongTechniques.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-slate-100 text-slate-700 border border-slate-200 rounded-md text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: RECOMMENDATIONS */}
      {sectionTab === 'recommendations' && (
        <div className="space-y-5">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'all', label: 'Все рекомендации' },
                { key: 'stem_teacher', label: 'STEM-учитель' },
                { key: 'humanities_teacher', label: 'Гуманитарный учитель' },
                { key: 'counselor', label: 'School Counselor' },
                { key: 'research_mentor', label: 'Научный руководитель' },
                { key: 'peer', label: 'Peer Rec (Одноклассник)' },
              ] as const
            ).map((f) => (
              <button
                key={f.key}
                onClick={() => setRecFilter(f.key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  recFilter === f.key
                    ? 'bg-amber-100/90 text-amber-950 border-amber-300 font-semibold'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar */}
            <div className="lg:col-span-4 space-y-3">
              {filteredRecs.map((rec) => {
                const isActive = rec.id === activeRec.id;
                return (
                  <button
                    key={rec.id}
                    onClick={() => setSelectedRecId(rec.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#2D201B] text-white border-[#2D201B] shadow-sm'
                        : 'bg-[#FFFEFB] text-stone-800 border-orange-200/80 hover:border-orange-300'
                    }`}
                  >
                    <div className="mb-1.5">
                      <span
                        className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded ${
                          isActive
                            ? 'bg-orange-400 text-[#2D201B]'
                            : 'bg-orange-50 text-orange-800 border border-orange-200/80'
                        }`}
                      >
                        {rec.categoryLabel}
                      </span>
                    </div>
                    <div className="font-serif-display font-medium text-base leading-snug mb-1">
                      {rec.title}
                    </div>
                    <div className={`text-xs line-clamp-2 ${isActive ? 'text-orange-100/80' : 'text-stone-500'}`}>
                      {rec.subtitleRu}
                    </div>
                    <div className={`text-[11px] mt-2.5 pt-2 border-t ${isActive ? 'border-white/10 text-amber-300' : 'border-orange-100 text-stone-600'}`}>
                      Подходит для: {rec.targetUniversities.slice(0, 3).join(', ')}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Reader Pane */}
            <div className="lg:col-span-8 bg-[#FFFEFB] rounded-2xl border border-orange-200/80 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">
                    {activeRec.categoryLabel}
                  </span>
                  <button
                    onClick={() => handleCopy(activeRec.id, activeRec.fullText)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedId === activeRec.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        Скопировано
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-600" />
                        Скопировать письмо
                      </>
                    )}
                  </button>
                </div>

                <h2 className="text-2xl font-serif-display font-medium text-slate-900">
                  {activeRec.title}
                </h2>
                <p className="text-sm text-slate-600">{activeRec.subtitleRu}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                  <div className="p-2.5 bg-slate-50 border border-slate-200/80 rounded-lg">
                    <div className="text-[10px] uppercase text-slate-400 font-semibold">Роль рекомендателя</div>
                    <div className="font-semibold text-slate-800 mt-0.5">{activeRec.recommenderRole}</div>
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200/80 rounded-lg">
                    <div className="text-[10px] uppercase text-slate-400 font-semibold">Контекст знакомства</div>
                    <div className="font-semibold text-slate-800 mt-0.5">{activeRec.relationshipDuration}</div>
                  </div>
                </div>
              </div>

              {/* Letter Body */}
              <div className="bg-[#FCFCFD] border border-slate-200/80 rounded-xl p-5 sm:p-6">
                <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-1.5">
                  <Quote className="w-3.5 h-3.5 text-amber-700" />
                  Текст рекомендательного письма (English)
                </div>
                <div className="text-[14px] sm:text-[15px] leading-relaxed text-slate-800 whitespace-pre-line">
                  {activeRec.fullText}
                </div>
              </div>

              {/* Why it works */}
              <div className="space-y-4">
                <h3 className="text-base font-serif-display font-semibold text-slate-900 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-700" />
                  Почему комиссия высоко оценивает это письмо
                </h3>

                <div className="space-y-2.5">
                  {activeRec.whyItWorksRu.map((reason, idx) => (
                    <div key={idx} className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{reason}</span>
                    </div>
                  ))}
                </div>

                {/* Key phrases */}
                <div className="pt-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    Золотые формулировки, на которые обращают внимание
                  </div>
                  <div className="space-y-2.5">
                    {activeRec.keyPhrasesToNote.map((item, idx) => (
                      <div key={idx} className="p-3.5 bg-amber-50/60 border border-amber-200/80 rounded-xl">
                        <div className="text-xs font-bold text-slate-900 font-mono mb-1">{item.phrase}</div>
                        <div className="text-xs text-slate-700 leading-relaxed">{item.meaningRu}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BRAG SHEET & CLICHES */}
      {sectionTab === 'bragsheet' && (
        <div className="space-y-6">
          {/* Brag Sheet Template */}
          <div className="bg-[#FFFEFB] rounded-2xl border border-orange-200/80 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-orange-100 pb-5">
              <div>
                <div className="text-xs uppercase tracking-widest font-semibold text-orange-700 mb-1">
                  Инструмент для работы с учителями
                </div>
                <h2 className="text-xl sm:text-2xl font-serif-display font-medium text-stone-900">
                  Шаблон Brag Sheet: что передать учителю за месяц до дедлайна
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-2xl">
                  Никогда не приходите к учителю со словами «напишите мне просто хорошую характеристику». Заполните эту памятку с конкретными датами, проектами и эпизодами на уроках — тогда письмо получится детальным и убедительным.
                </p>
              </div>
              <button
                onClick={() => handleCopy('brag-template', buildBragSheetTemplateText())}
                className="px-4 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shrink-0 cursor-pointer shadow-xs transition-all"
              >
                {copiedId === 'brag-template' ? (
                  <>
                    <Check className="w-4 h-4 text-amber-100" />
                    Шаблон скопирован!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-amber-100" />
                    Скопировать шаблон Brag Sheet
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {BRAG_SHEET_SECTIONS.map((sec, sIdx) => {
                const badgeBg =
                  sIdx === 0
                    ? 'bg-orange-600 text-white'
                    : sIdx === 1
                    ? 'bg-teal-700 text-white'
                    : 'bg-rose-700 text-white';
                const cardTint =
                  sIdx === 0
                    ? 'bg-orange-50/55 border-orange-200/80'
                    : sIdx === 1
                    ? 'bg-teal-50/55 border-teal-200/80'
                    : 'bg-rose-50/55 border-rose-200/80';
                return (
                  <div key={sec.id} className={`p-5 border rounded-xl space-y-3 ${cardTint}`}>
                    <div>
                      <h3 className="text-sm font-bold text-stone-900">{sec.titleRu}</h3>
                      <div className="text-[11px] font-medium text-orange-800">{sec.titleEn}</div>
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">{sec.descriptionRu}</p>
                    <ul className="space-y-2 pt-1">
                      {sec.prompts.map((prompt, idx) => (
                        <li key={idx} className="text-xs text-stone-700 flex items-start gap-2 leading-relaxed">
                          <span className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${badgeBg}`}>
                            {idx + 1}
                          </span>
                          <span>{prompt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Cliches vs Strong */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
            <div>
              <div className="text-xs uppercase tracking-widest font-semibold text-amber-800 mb-1">
                Редактура и антипаттерны
              </div>
              <h2 className="text-xl sm:text-2xl font-serif-display font-medium text-slate-900">
                Типичные клише vs Сильные приемы
              </h2>
            </div>

            <div className="space-y-4">
              {CLICHE_COMPARISONS.map((item, idx) => (
                <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                  <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 text-xs font-bold text-slate-800">
                    {item.area}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
                    {/* Weak */}
                    <div className="p-4 bg-rose-50/30 space-y-2">
                      <div className="text-[11px] font-bold text-rose-700 uppercase tracking-wider flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Слабо (так пишут тысячи)
                      </div>
                      <p className="text-xs font-mono text-slate-700 bg-white p-3 rounded-lg border border-rose-200/70 leading-relaxed">
                        {item.weakExample}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.weakReasonRu}</p>
                    </div>

                    {/* Strong */}
                    <div className="p-4 bg-emerald-50/30 space-y-2">
                      <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Сильно (цепляет комиссию)
                      </div>
                      <p className="text-xs font-mono text-slate-800 bg-white p-3 rounded-lg border border-emerald-200/80 leading-relaxed">
                        {item.strongExample}
                      </p>
                      <p className="text-xs text-slate-700 leading-relaxed">{item.strongReasonRu}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
