import React, { useState } from 'react';
import {
  Award,
  Bookmark,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  DollarSign,
  ExternalLink,
  FileCheck,
  FileText,
  GraduationCap,
  HelpCircle,
  Info,
  Lightbulb,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import { University } from '../types/university';
import { REAL_UNIVERSITY_PHOTOS } from '../data/universityPhotos';

interface UniversityModalProps {
  university: University | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (uni: University) => void;
  isCompared: boolean;
  onToggleCompare: (uni: University) => void;
  savedChecklist: string[];
  onToggleChecklistItem: (uniId: string, item: string) => void;
}

export const UniversityModal: React.FC<UniversityModalProps> = ({
  university,
  onClose,
  isSaved,
  onToggleSave,
  isCompared,
  onToggleCompare,
  savedChecklist,
  onToggleChecklistItem,
}) => {
  const [activeTab, setActiveTab] = useState<'criteria' | 'documents' | 'financials' | 'strategy' | 'majors'>('criteria');

  if (!university) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1D1410]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div
        className="relative bg-[#FFFEFB] rounded-2xl max-w-4xl w-full shadow-2xl border border-orange-200/80 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header with Campus Visual */}
        <div className="relative h-48 sm:h-56 bg-[#231915] shrink-0 overflow-hidden">
          <img
            src={university.campusImage}
            alt={`Кампус ${university.nameRu}`}
            referrerPolicy="no-referrer"
            onError={(e) => {
              const img = e.currentTarget;
              const remote = REAL_UNIVERSITY_PHOTOS[university.id];
              if (!img.dataset.fallbackApplied && remote && img.src !== remote) {
                img.dataset.fallbackApplied = '1';
                img.src = remote;
              }
            }}
            className="w-full h-full object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E1410] via-[#1E1410]/60 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-[#231915]/80 hover:bg-[#231915] text-white rounded-full transition-colors cursor-pointer z-10"
            aria-label="Закрыть модальное окно"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top badges */}
          <div className="absolute top-4 left-4 right-14 flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 bg-amber-400 text-stone-950 font-serif-display text-xs font-bold rounded shadow-xs tabular-nums">
              QS #{university.rankQS}
            </span>
            <span className="px-2.5 py-1 bg-orange-600/90 backdrop-blur-xs text-white font-serif-display text-xs font-bold rounded border border-orange-300/30 tabular-nums">
              THE #{university.rankTimes}
            </span>
            <span className="px-2.5 py-1 bg-teal-700/90 backdrop-blur-xs text-white font-serif-display text-xs font-bold rounded border border-teal-300/30 tabular-nums">
              ARWU #{university.rankARWULabel ?? university.rankARWU}
            </span>
            <span className="px-2.5 py-1 bg-[#231915]/80 backdrop-blur-xs text-amber-100 text-xs font-medium rounded border border-white/15">
              {university.country}
            </span>
          </div>

          {/* Title & Location */}
          <div className="absolute bottom-4 inset-x-4 sm:inset-x-6 text-white">
            <div className="text-xs text-amber-300 font-medium mb-1 flex items-center gap-2">
              <span>{university.name}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Основан в {university.foundedYear} г.</span>
              <span aria-hidden="true">·</span>
              <span>Иностранных студентов: {university.internationalStudentsRatio}</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif-display font-semibold text-white tracking-tight leading-snug">
              {university.nameRu}
            </h2>
            <div className="text-xs text-amber-100/80 italic mt-1 line-clamp-1">
              Девиз: {university.motto}
            </div>
          </div>
        </div>

        {/* Tab Navigation Ribbon */}
        <div className="border-b border-orange-200/70 bg-[#FFF8F0] px-4 sm:px-6 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
          <button
            onClick={() => setActiveTab('criteria')}
            className={`py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'criteria'
                ? 'border-orange-600 text-orange-900'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Критерии и баллы
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'documents'
                ? 'border-teal-700 text-teal-900'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Документы и Дедлайны
          </button>
          <button
            onClick={() => setActiveTab('financials')}
            className={`py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'financials'
                ? 'border-emerald-700 text-emerald-900'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Стоимость и Стипендии
          </button>
          <button
            onClick={() => setActiveTab('strategy')}
            className={`py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'strategy'
                ? 'border-rose-700 text-rose-900'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Инсайдерские советы
          </button>
          <button
            onClick={() => setActiveTab('majors')}
            className={`py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'majors'
                ? 'border-amber-600 text-amber-900'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            Топ программы
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 text-stone-800 text-sm bg-[#FFFEFB]">
          {/* TAB 1: CRITERIA & TEST SCORES */}
          {activeTab === 'criteria' && (
            <div className="space-y-6">
              {/* Overview quote */}
              <div className="p-4 bg-gradient-to-r from-amber-50/75 via-orange-50/50 to-rose-50/40 border border-orange-200/75 rounded-xl text-stone-700 text-sm leading-relaxed">
                {university.overviewRu}
              </div>

              {/* Global University Rankings Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/70 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] uppercase font-semibold text-amber-800 tracking-wider">
                      QS World Rankings
                    </div>
                    <div className="text-xs text-amber-900/75 mt-0.5">Глобальный рейтинг QS</div>
                  </div>
                  <div className="text-xl font-serif-display font-bold text-amber-950 tabular-nums">
                    #{university.rankQS}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl border border-orange-200 bg-orange-50/70 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] uppercase font-semibold text-orange-800 tracking-wider">
                      THE Rankings
                    </div>
                    <div className="text-xs text-orange-900/75 mt-0.5">Times Higher Education</div>
                  </div>
                  <div className="text-xl font-serif-display font-bold text-orange-950 tabular-nums">
                    #{university.rankTimes}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl border border-teal-200 bg-teal-50/70 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] uppercase font-semibold text-teal-800 tracking-wider">
                      ARWU (Shanghai)
                    </div>
                    <div className="text-xs text-teal-900/75 mt-0.5">Академический рейтинг</div>
                  </div>
                  <div className="text-xl font-serif-display font-bold text-teal-950 tabular-nums">
                    #{university.rankARWULabel ?? university.rankARWU}
                  </div>
                </div>
              </div>

              {/* Core Admission Requirements Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* GPA & Diploma */}
                <div className="p-4 rounded-xl border border-orange-200/75 bg-white">
                  <div className="text-xs uppercase font-semibold text-orange-700 tracking-wider mb-2">
                    Академическая успеваемость (GPA)
                  </div>
                  <div className="text-2xl font-serif-display font-bold text-stone-900 mb-1 tabular-nums">
                    {university.requirements.minGpa} / 4.0
                  </div>
                  <div className="text-xs text-stone-600 mb-3">
                    Средний балл зачисленных: <strong className="text-stone-900">{university.requirements.averageGpa}</strong>
                  </div>
                  <div className="text-xs text-stone-600 leading-relaxed bg-[#FFF8F0] p-2.5 rounded-lg border border-orange-100">
                    <strong className="text-stone-800">Требования к аттестату:</strong> {university.requirements.highSchoolDiploma}
                  </div>
                </div>

                {/* English Language Tests */}
                <div className="p-4 rounded-xl border border-rose-200/75 bg-white">
                  <div className="text-xs uppercase font-semibold text-rose-700 tracking-wider mb-2">
                    Владение английским языком
                  </div>
                  <div className="space-y-2 mb-2">
                    <div className="flex items-center justify-between">
                      <span className="text-stone-600 text-xs">IELTS Academic:</span>
                      <span className="font-bold text-stone-900 tabular-nums">
                        от {university.requirements.minIelts}
                      </span>
                    </div>
                    <div className="text-xs text-stone-500 pl-2 border-l-2 border-rose-200">
                      {university.requirements.ieltsDetails}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-stone-600 text-xs">TOEFL iBT:</span>
                      <span className="font-bold text-stone-900 tabular-nums">
                        от {university.requirements.minToefl}
                      </span>
                    </div>
                    <div className="text-xs text-stone-500 pl-2 border-l-2 border-rose-200">
                      {university.requirements.toeflDetails}
                    </div>
                  </div>

                  {university.requirements.duolingoScore && (
                    <div className="text-xs text-stone-500 pt-1">
                      Duolingo English Test: {university.requirements.duolingoScore}
                    </div>
                  )}
                </div>

                {/* Standardized Tests (SAT / ACT) */}
                <div className="p-4 rounded-xl border border-amber-200/80 bg-white md:col-span-2">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-xs uppercase font-semibold text-amber-800 tracking-wider">
                      Стандартизированные тесты (SAT / ACT)
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-200">
                      Политика: {university.requirements.satPolicy}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-2">
                    <div>
                      <div className="text-xs text-stone-500">Диапазон среднего 50% SAT:</div>
                      <div className="text-lg font-bold text-stone-900 tabular-nums">
                        {university.requirements.satRange}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-stone-500">Диапазон среднего ACT:</div>
                      <div className="text-lg font-bold text-stone-900 tabular-nums">
                        {university.requirements.actRange}
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-stone-700 bg-amber-50/80 p-2.5 rounded-lg border border-amber-200/80 mt-2">
                    💡 <strong className="text-amber-950">Важное замечание:</strong> {university.requirements.testNotes}
                  </div>
                </div>
              </div>

              {/* Selection Criteria Weights Breakdown */}
              <div className="p-4 rounded-xl border border-orange-200/75 bg-white">
                <div className="text-xs uppercase font-semibold text-stone-500 tracking-wider mb-3">
                  Примерный баланс важности компонентов заявки
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="p-2.5 bg-orange-50/80 border border-orange-200/70 rounded-lg">
                    <div className="text-xl font-bold font-serif-display text-orange-950 tabular-nums">
                      {university.selectionCriteria.academicsWeight}%
                    </div>
                    <div className="text-xs text-orange-800 mt-0.5">Оценки & Тесты</div>
                  </div>
                  <div className="p-2.5 bg-amber-50/80 border border-amber-200/70 rounded-lg">
                    <div className="text-xl font-bold font-serif-display text-amber-950 tabular-nums">
                      {university.selectionCriteria.extracurricularsWeight}%
                    </div>
                    <div className="text-xs text-amber-800 mt-0.5">Внеклассная активность</div>
                  </div>
                  <div className="p-2.5 bg-teal-50/80 border border-teal-200/70 rounded-lg">
                    <div className="text-xl font-bold font-serif-display text-teal-950 tabular-nums">
                      {university.selectionCriteria.essaysWeight}%
                    </div>
                    <div className="text-xs text-teal-800 mt-0.5">Эссе & Мотивация</div>
                  </div>
                  <div className="p-2.5 bg-rose-50/80 border border-rose-200/70 rounded-lg">
                    <div className="text-xl font-bold font-serif-display text-rose-950 tabular-nums">
                      {university.selectionCriteria.interviewRecommendationsWeight}%
                    </div>
                    <div className="text-xs text-rose-800 mt-0.5">Интервью & Рекомендации</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DOCUMENTS & DEADLINES */}
          {activeTab === 'documents' && (
            <div className="space-y-6">
              {/* Deadlines Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 bg-amber-50/75 rounded-xl border border-amber-200">
                  <div className="text-xs text-amber-800 font-medium">Ранняя подача (Early):</div>
                  <div className="text-sm font-bold text-amber-950 mt-1">
                    {university.earlyDeadline}
                  </div>
                </div>
                <div className="p-3.5 bg-orange-50/75 rounded-xl border border-orange-200">
                  <div className="text-xs text-orange-800 font-medium">Основной дедлайн (Regular):</div>
                  <div className="text-sm font-bold text-orange-950 mt-1">
                    {university.regularDeadline}
                  </div>
                </div>
                <div className="p-3.5 bg-teal-50/75 rounded-xl border border-teal-200">
                  <div className="text-xs text-teal-800 font-medium">Оглашение результатов:</div>
                  <div className="text-sm font-bold text-teal-950 mt-1">
                    {university.decisionNotification}
                  </div>
                </div>
              </div>

              {/* Portal Info */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-[#FFF8F0] border border-orange-200/70 rounded-xl text-xs text-stone-700">
                <div>
                  <strong>Система подачи:</strong> {university.applicationSystem}
                </div>
                <div>
                  <strong>Сбор за подачу (Application Fee):</strong> {university.applicationFee}
                </div>
              </div>

              {/* Interactive Checklist of Required Documents */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-xs uppercase font-semibold text-teal-800 tracking-wider">
                    Пакет обязательных документов (Ваш персональный чеклист)
                  </div>
                  <span className="text-xs text-stone-500">
                    Нажимайте, чтобы отмечать готовность
                  </span>
                </div>

                <div className="space-y-2">
                  {university.requiredDocuments.map((doc, idx) => {
                    const isCompleted = savedChecklist.includes(doc);
                    return (
                      <div
                        key={idx}
                        onClick={() => onToggleChecklistItem(university.id, doc)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                          isCompleted
                            ? 'bg-emerald-50/80 border-emerald-200 text-stone-800'
                            : 'bg-white border-orange-200/70 hover:border-teal-400'
                        }`}
                      >
                        <div className="mt-0.5 shrink-0 text-stone-400">
                          {isCompleted ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <Circle className="w-4 h-4 text-orange-300" />
                          )}
                        </div>
                        <div className={`text-xs sm:text-sm ${isCompleted ? 'line-through text-stone-500' : 'text-stone-800'}`}>
                          {doc}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: FINANCIALS & SCHOLARSHIPS */}
          {activeTab === 'financials' && (
            <div className="space-y-6">
              {/* Cost summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-orange-200/80 bg-orange-50/40">
                  <div className="text-xs uppercase font-semibold text-orange-800 tracking-wider mb-1">
                    Стоимость обучения (Tuition)
                  </div>
                  <div className="text-2xl font-serif-display font-bold text-stone-900 tabular-nums">
                    {university.financials.tuitionText}
                  </div>
                  <div className="text-xs text-stone-600 mt-1">
                    Ориентировочно: ~${university.financials.tuitionUsdPerYear.toLocaleString()} USD в год
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-amber-200/80 bg-amber-50/40">
                  <div className="text-xs uppercase font-semibold text-amber-800 tracking-wider mb-1">
                    Расходы на проживание (Living Costs)
                  </div>
                  <div className="text-2xl font-serif-display font-bold text-stone-900 tabular-nums">
                    {university.financials.livingCostsText.split('(')[0]}
                  </div>
                  <div className="text-xs text-stone-600 mt-1">
                    Кампус, общежитие, питание, страховка и транспорт
                  </div>
                </div>
              </div>

              {/* Need-Blind / Aid Policy Card */}
              <div className={`p-4 rounded-xl border ${
                university.financials.needBlindInternational
                  ? 'bg-emerald-50/75 border-emerald-200 text-emerald-950'
                  : 'bg-[#FFF8F0] border-orange-200/80 text-stone-800'
              }`}>
                <div className="flex items-center gap-2 mb-2 font-bold text-sm">
                  {university.financials.needBlindInternational ? (
                    <span className="text-emerald-800 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" />
                      Политика Need-Blind для всех международных студентов
                    </span>
                  ) : (
                    <span>Политика финансовой помощи: {university.financials.type}</span>
                  )}
                </div>
                <p className="text-xs sm:text-sm leading-relaxed">
                  {university.financials.aidDescription}
                </p>
              </div>

              {/* Named Scholarships list */}
              <div>
                <div className="text-xs uppercase font-semibold text-emerald-800 tracking-wider mb-3">
                  Доступные стипендиальные программы и гранты
                </div>
                <div className="space-y-2">
                  {university.financials.scholarshipNames.map((sch, i) => (
                    <div key={i} className="p-3 bg-white border border-amber-200/80 rounded-xl flex items-center gap-2.5 text-xs sm:text-sm font-medium text-stone-800">
                      <Award className="w-4 h-4 text-orange-600 shrink-0" />
                      {sch}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: INSIDER STRATEGY */}
          {activeTab === 'strategy' && (
            <div className="space-y-6">
              <div className="text-xs uppercase font-semibold text-rose-700 tracking-wider">
                Что ищет приемная комиссия именно этого университета
              </div>

              <div className="space-y-3">
                {university.insiderTips.map((tip, idx) => (
                  <div key={idx} className="p-4 bg-[#FFF8F0] border border-orange-200/75 rounded-xl flex items-start gap-3.5">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-rose-500 to-orange-500 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {tip}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl border border-rose-200/80 bg-rose-50/40">
                <div className="text-xs font-semibold uppercase text-rose-800 tracking-wider mb-2">
                  Конкурсный контекст
                </div>
                <div className="text-xs text-stone-700 leading-relaxed">
                  Процент зачисления в {university.nameRu} составляет <strong className="text-stone-900">{university.acceptanceRate}%</strong>. Большинство кандидатов обладают высшими оценками (GPA 3.9+). Решающими факторами становятся глубина мотивационного эссе, оригинальность внеклассных проектов и готовность внести уникальный вклад в университетское сообщество.
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: TOP MAJORS */}
          {activeTab === 'majors' && (
            <div className="space-y-4">
              <div className="text-xs uppercase font-semibold text-amber-800 tracking-wider mb-2">
                Флагманские факультеты и направления
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {university.topMajors.map((m, i) => (
                  <div key={i} className="p-3.5 rounded-xl border border-amber-200/80 bg-gradient-to-br from-white to-amber-50/50 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-bold text-orange-700 mb-1">
                        {m.rank}
                      </div>
                      <div className="text-sm font-semibold text-stone-900">
                        {m.name}
                      </div>
                    </div>
                    <div className="text-xs text-stone-500 mt-2">
                      Присуждаемая степень: {m.degree}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Actions */}
        <div className="p-4 sm:p-5 border-t border-orange-200/70 bg-[#FFF8F0] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleSave(university)}
              className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors flex items-center gap-1.5 cursor-pointer ${
                isSaved
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-orange-500'
                  : 'bg-white text-stone-700 border-orange-200 hover:border-orange-300'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'В вашем шорт-листе' : 'Добавить в шорт-лист'}
            </button>

            <button
              onClick={() => onToggleCompare(university)}
              className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors flex items-center gap-1.5 cursor-pointer ${
                isCompared
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-white text-stone-700 border-orange-200 hover:border-teal-300'
              }`}
            >
              {isCompared ? 'В сравнении' : 'Добавить к сравнению'}
            </button>
          </div>

          <a
            href={university.admissionPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
          >
            <span>Официальный портал поступления</span>
            <ExternalLink className="w-3.5 h-3.5 text-amber-100" />
          </a>
        </div>
      </div>
    </div>
  );
};
