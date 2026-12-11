import React from 'react';
import { ArrowRight, Check, ExternalLink, Trash2, X } from 'lucide-react';
import { University } from '../types/university';

interface CompareModalProps {
  comparedUniversities: University[];
  onClose: () => void;
  onRemoveFromCompare: (uniId: string) => void;
  onClearAll: () => void;
  onOpenDetails: (uni: University) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  comparedUniversities,
  onClose,
  onRemoveFromCompare,
  onClearAll,
  onOpenDetails,
}) => {
  if (comparedUniversities.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1E1410]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div
        className="relative bg-[#FFFEFB] rounded-2xl max-w-6xl w-full shadow-2xl border border-orange-200/80 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-orange-200/70 bg-gradient-to-r from-[#FFF8F0] via-amber-50/50 to-orange-50/40 flex items-center justify-between shrink-0">
          <div>
            <div className="text-xs uppercase font-semibold text-orange-700 tracking-wider">
              Параллельное сопоставление
            </div>
            <h2 className="text-xl sm:text-2xl font-serif-display font-semibold text-stone-900">
              Сравнение требований университетов ({comparedUniversities.length})
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClearAll}
              className="text-xs text-stone-500 hover:text-rose-700 underline cursor-pointer"
            >
              Очистить список
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-orange-100 text-stone-600 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Table with Horizontal Scroll */}
        <div className="overflow-x-auto flex-1 p-4 sm:p-6">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-orange-200/70">
                <th className="p-3 w-44 font-semibold text-orange-700/80 uppercase text-[11px] tracking-wider shrink-0 bg-[#FFFEFB] sticky left-0 z-10">
                  Критерий
                </th>
                {comparedUniversities.map((uni) => (
                  <th key={uni.id} className="p-3 min-w-[240px] font-semibold text-stone-900 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs text-orange-700 font-bold tabular-nums">
                          QS #{uni.rankQS} · THE #{uni.rankTimes} · ARWU #{uni.rankARWULabel ?? uni.rankARWU}
                        </div>
                        <div className="font-serif-display text-base font-bold text-stone-900 leading-snug">
                          {uni.nameRu}
                        </div>
                        <div className="text-xs text-stone-500">
                          {uni.city}, {uni.country}
                        </div>
                      </div>
                      <button
                        onClick={() => onRemoveFromCompare(uni.id)}
                        className="text-stone-400 hover:text-rose-600 p-1 cursor-pointer shrink-0"
                        title="Удалить из сравнения"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-orange-100/80">
              {/* World Rankings */}
              <tr>
                <td className="p-3 font-semibold text-stone-700 bg-[#FFF8F0]/90 sticky left-0 z-10">
                  Мировые рейтинги (QS / THE / ARWU)
                </td>
                {comparedUniversities.map((u) => (
                  <td key={u.id} className="p-3 tabular-nums">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-950 font-bold">
                        QS #{u.rankQS}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-orange-50 border border-orange-200 text-orange-950 font-semibold">
                        THE #{u.rankTimes}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-teal-50 border border-teal-200 text-teal-950 font-semibold">
                        ARWU #{u.rankARWULabel ?? u.rankARWU}
                      </span>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Acceptance Rate */}
              <tr>
                <td className="p-3 font-semibold text-slate-600 bg-[#FFF8F0]/90 sticky left-0 z-10">
                  Процент зачисления (Конкурс)
                </td>
                {comparedUniversities.map((u) => (
                  <td key={u.id} className="p-3 tabular-nums font-bold text-slate-900">
                    {u.acceptanceRate}% ({u.acceptanceRate < 8 ? 'Экстремальный' : u.acceptanceRate < 20 ? 'Очень высокий' : 'Умеренный'})
                  </td>
                ))}
              </tr>

              {/* Min GPA */}
              <tr>
                <td className="p-3 font-semibold text-slate-600 bg-[#FFF8F0]/90 sticky left-0 z-10">
                  Мин. балл аттестата (GPA)
                </td>
                {comparedUniversities.map((u) => (
                  <td key={u.id} className="p-3 tabular-nums">
                    <strong>{u.requirements.minGpa} / 4.0</strong>
                    <div className="text-xs text-slate-500 mt-0.5">{u.requirements.averageGpa}</div>
                  </td>
                ))}
              </tr>

              {/* Language IELTS / TOEFL */}
              <tr>
                <td className="p-3 font-semibold text-slate-600 bg-[#FFF8F0]/90 sticky left-0 z-10">
                  Языковой тест (IELTS / TOEFL)
                </td>
                {comparedUniversities.map((u) => (
                  <td key={u.id} className="p-3">
                    <div className="font-semibold text-slate-900 tabular-nums">
                      IELTS от {u.requirements.minIelts} · TOEFL {u.requirements.minToefl}+
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                      {u.requirements.ieltsDetails}
                    </div>
                  </td>
                ))}
              </tr>

              {/* SAT / ACT Policy */}
              <tr>
                <td className="p-3 font-semibold text-slate-600 bg-[#FFF8F0]/90 sticky left-0 z-10">
                  Тесты SAT / ACT
                </td>
                {comparedUniversities.map((u) => (
                  <td key={u.id} className="p-3">
                    <span className="font-semibold text-slate-900">{u.requirements.satPolicy}</span>
                    {u.requirements.satPolicy === 'Required' && (
                      <div className="text-xs text-amber-900 font-medium tabular-nums mt-0.5">
                        {u.requirements.satRange}
                      </div>
                    )}
                  </td>
                ))}
              </tr>

              {/* Tuition Fees */}
              <tr>
                <td className="p-3 font-semibold text-slate-600 bg-[#FFF8F0]/90 sticky left-0 z-10">
                  Стоимость обучения в год
                </td>
                {comparedUniversities.map((u) => (
                  <td key={u.id} className="p-3">
                    <div className="font-bold text-slate-900 tabular-nums">{u.financials.tuitionText}</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      ~${u.financials.tuitionUsdPerYear.toLocaleString()} USD
                    </div>
                  </td>
                ))}
              </tr>

              {/* Need-Blind Aid for Internationals */}
              <tr>
                <td className="p-3 font-semibold text-slate-600 bg-[#FFF8F0]/90 sticky left-0 z-10">
                  Need-Blind для иностранцев
                </td>
                {comparedUniversities.map((u) => (
                  <td key={u.id} className="p-3">
                    {u.financials.needBlindInternational ? (
                      <span className="font-bold text-emerald-700 flex items-center gap-1">
                        <Check className="w-4 h-4" /> Да (100% гранты)
                      </span>
                    ) : (
                      <span className="text-slate-600">
                        {u.financials.fullRideAvailable ? 'Need-Aware (есть гранты)' : 'Нет'}
                      </span>
                    )}
                  </td>
                ))}
              </tr>

              {/* Living Costs */}
              <tr>
                <td className="p-3 font-semibold text-slate-600 bg-[#FFF8F0]/90 sticky left-0 z-10">
                  Расходы на жизнь / год
                </td>
                {comparedUniversities.map((u) => (
                  <td key={u.id} className="p-3 text-xs text-slate-700">
                    {u.financials.livingCostsText}
                  </td>
                ))}
              </tr>

              {/* Deadlines */}
              <tr>
                <td className="p-3 font-semibold text-slate-600 bg-[#FFF8F0]/90 sticky left-0 z-10">
                  Сроки подачи (Deadlines)
                </td>
                {comparedUniversities.map((u) => (
                  <td key={u.id} className="p-3 text-xs">
                    <div><strong>Early:</strong> {u.earlyDeadline}</div>
                    <div><strong>Regular:</strong> {u.regularDeadline}</div>
                  </td>
                ))}
              </tr>

              {/* Application System */}
              <tr>
                <td className="p-3 font-semibold text-slate-600 bg-[#FFF8F0]/90 sticky left-0 z-10">
                  Система подачи
                </td>
                {comparedUniversities.map((u) => (
                  <td key={u.id} className="p-3 text-xs text-slate-700">
                    {u.applicationSystem}
                  </td>
                ))}
              </tr>

              {/* Actions */}
              <tr>
                <td className="p-3 bg-[#FFF8F0]/90 sticky left-0 z-10"></td>
                {comparedUniversities.map((u) => (
                  <td key={u.id} className="p-3">
                    <button
                      onClick={() => onOpenDetails(u)}
                      className="w-full py-2 px-3 bg-[#2D201B] hover:bg-gradient-to-r hover:from-orange-600 hover:to-amber-600 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1 cursor-pointer transition-all"
                    >
                      <span>Все детали</span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
