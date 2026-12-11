import React, { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  GraduationCap,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { SavedApplication, University } from '../types/university';

interface MyShortlistProps {
  savedUniversities: University[];
  applications: Record<string, SavedApplication>;
  onUpdateStatus: (uniId: string, status: SavedApplication['status']) => void;
  onRemove: (uniId: string) => void;
  onOpenDetails: (uni: University) => void;
  onExploreMore: () => void;
  onGenerateRoadmap: () => void;
}

export const MyShortlist: React.FC<MyShortlistProps> = ({
  savedUniversities,
  applications,
  onUpdateStatus,
  onRemove,
  onOpenDetails,
  onExploreMore,
  onGenerateRoadmap,
}) => {
  const [copied, setCopied] = useState(false);

  const statusLabels: Record<SavedApplication['status'], { label: string; color: string }> = {
    planning: { label: 'Исследую требования', color: 'bg-slate-100 text-slate-800' },
    preparing_docs: { label: 'Готовлю документы и эссе', color: 'bg-amber-100 text-amber-900' },
    submitted: { label: 'Заявка отправлена', color: 'bg-blue-100 text-blue-900' },
    accepted: { label: 'Получен оффер!', color: 'bg-emerald-100 text-emerald-900 font-bold' },
    waitlist: { label: 'В листе ожидания', color: 'bg-purple-100 text-purple-900' },
    rejected: { label: 'Отказ', color: 'bg-rose-100 text-rose-800' },
  };

  const handleCopySummary = () => {
    if (savedUniversities.length === 0) return;
    const summary = savedUniversities
      .map(
        (u, i) =>
          `${i + 1}. ${u.nameRu} (QS #${u.rankQS}, THE #${u.rankTimes}, ARWU #${u.rankARWULabel ?? u.rankARWU}, ${u.country})\n   • GPA: ${u.requirements.minGpa}+ | IELTS: ${u.requirements.minIelts} | SAT: ${u.requirements.satPolicy}\n   • Дедлайн: ${u.regularDeadline}\n   • Стоимость: ${u.financials.tuitionText} (${u.financials.needBlindInternational ? 'Need-Blind' : 'Need-Aware'})\n   • Статус: ${statusLabels[applications[u.id]?.status || 'planning'].label}\n`
      )
      .join('\n');

    navigator.clipboard.writeText(`Мой шорт-лист университетов для поступления:\n\n${summary}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (savedUniversities.length === 0) {
    return (
      <div className="bg-gradient-to-br from-[#FFFEFB] via-amber-50/40 to-orange-50/40 rounded-2xl border border-orange-200/80 p-8 sm:p-12 text-center max-w-xl mx-auto shadow-xs">
        <div className="w-14 h-14 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mx-auto mb-4">
          <Bookmark className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-serif-display font-semibold text-stone-900 mb-2">
          Ваш шорт-лист пока пуст
        </h3>
        <p className="text-sm text-stone-600 mb-6 leading-relaxed">
          Сохраняйте интересные университеты из каталога или калькулятора, чтобы отслеживать прогресс сбора документов, не пропустить дедлайны и сравнивать требования.
        </p>
        <button
          onClick={onExploreMore}
          className="px-5 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white rounded-lg text-xs font-semibold transition-all cursor-pointer shadow-xs"
        >
          Перейти в каталог университетов
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Header with Roadmap generator action */}
      <div className="bg-gradient-to-br from-[#FFFEFB] via-amber-50/40 to-orange-50/40 rounded-2xl border border-orange-200/80 p-6 sm:p-8 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest font-semibold text-orange-700 mb-1">
            Персональный трекер поступления
          </div>
          <h2 className="text-2xl font-serif-display font-bold text-stone-900">
            Мой шорт-лист ({savedUniversities.length})
          </h2>
          <p className="text-xs text-stone-600 mt-1">
            Отслеживайте дедлайны, управляйте статусом заявки и отмечайте готовность документов.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onGenerateRoadmap}
            className="px-4 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-semibold rounded-lg flex items-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-100" />
            <span>Сформировать Roadmap поступления</span>
          </button>

          <button
            onClick={handleCopySummary}
            className="px-3.5 py-2.5 bg-white hover:bg-orange-50 text-stone-800 border border-orange-200 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-orange-600" />
            <span>{copied ? 'Скопировано!' : 'Скопировать'}</span>
          </button>
        </div>
      </div>

      {/* University Application Cards */}
      <div className="space-y-4">
        {savedUniversities.map((uni) => {
          const app = applications[uni.id] || {
            universityId: uni.id,
            status: 'planning',
            completedChecklist: [],
            notes: '',
            targetIntake: 'Fall 2026',
            dateAdded: new Date().toISOString(),
          };

          const totalDocs = uni.requiredDocuments.length;
          const completedDocs = app.completedChecklist?.length || 0;
          const progressPercent = Math.round((completedDocs / totalDocs) * 100);

          return (
            <div
              key={uni.id}
              className="bg-[#FFFEFB] rounded-xl border border-orange-200/80 p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              {/* Left Info */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 bg-amber-50 text-amber-950 border border-amber-200 font-serif-display text-xs font-bold rounded tabular-nums">
                    QS #{uni.rankQS}
                  </span>
                  <span className="px-2 py-0.5 bg-orange-50 text-orange-950 border border-orange-200 font-serif-display text-xs font-bold rounded tabular-nums">
                    THE #{uni.rankTimes}
                  </span>
                  <span className="px-2 py-0.5 bg-teal-50 text-teal-950 border border-teal-200 font-serif-display text-xs font-bold rounded tabular-nums">
                    ARWU #{uni.rankARWULabel ?? uni.rankARWU}
                  </span>
                  <span className="text-xs text-stone-500">
                    {uni.country} · {uni.city}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-serif-display font-bold text-stone-900">
                  {uni.nameRu}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-stone-600 mt-3 pt-3 border-t border-orange-100/80">
                  <div>
                    <span className="text-stone-400 block">Требования:</span>
                    <strong>GPA {uni.requirements.minGpa}</strong> · IELTS {uni.requirements.minIelts}
                  </div>
                  <div>
                    <span className="text-stone-400 block">Ближайший дедлайн:</span>
                    <strong>{uni.regularDeadline}</strong>
                  </div>
                  <div>
                    <span className="text-stone-400 block">Финпомощь:</span>
                    <strong className={uni.financials.needBlindInternational ? 'text-emerald-700' : 'text-stone-800'}>
                      {uni.financials.needBlindInternational ? 'Need-Blind (100%)' : uni.financials.tuitionText}
                    </strong>
                  </div>
                </div>

                {/* Progress bar of document readiness */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
                    <span>Готовность документов к подаче:</span>
                    <span className="font-semibold text-stone-800 tabular-nums">
                      {completedDocs} из {totalDocs} ({progressPercent}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-orange-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500 transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Right Controls */}
              <div className="lg:w-64 shrink-0 flex flex-col gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-orange-100 lg:pl-6">
                <div>
                  <label className="text-[11px] font-semibold text-stone-500 uppercase block mb-1">
                    Статус заявки:
                  </label>
                  <select
                    value={app.status}
                    onChange={(e) =>
                      onUpdateStatus(uni.id, e.target.value as SavedApplication['status'])
                    }
                    className="w-full text-xs font-semibold bg-[#FFF8F0] border border-orange-200 rounded-lg p-2 text-stone-800 focus:outline-none cursor-pointer"
                  >
                    <option value="planning">1. Исследую требования</option>
                    <option value="preparing_docs">2. Сбор документов и эссе</option>
                    <option value="submitted">3. Заявка отправлена</option>
                    <option value="accepted">4. Получен оффер!</option>
                    <option value="waitlist">5. В листе ожидания</option>
                    <option value="rejected">6. Отказ</option>
                  </select>
                </div>

                <button
                  onClick={() => onOpenDetails(uni)}
                  className="w-full py-2 px-3 text-xs font-semibold text-white bg-[#2D201B] hover:bg-gradient-to-r hover:from-orange-600 hover:to-amber-600 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Чеклист и детали</span>
                  <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
                </button>

                <button
                  onClick={() => onRemove(uni.id)}
                  className="w-full py-1.5 px-3 text-xs text-stone-500 hover:text-rose-700 rounded-lg border border-orange-200/80 hover:border-rose-300 hover:bg-rose-50/50 transition-colors cursor-pointer flex items-center justify-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Удалить из шорт-листа</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
