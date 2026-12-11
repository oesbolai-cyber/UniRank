import React from 'react';
import { Bookmark, Check, ChevronRight } from 'lucide-react';
import { University } from '../types/university';
import { REAL_UNIVERSITY_PHOTOS } from '../data/universityPhotos';

interface UniversityCardProps {
  university: University;
  onOpenDetails: (uni: University) => void;
  isSaved: boolean;
  onToggleSave: (uni: University) => void;
  isCompared: boolean;
  onToggleCompare: (uni: University) => void;
  activeRanking?: 'qs' | 'the' | 'arwu';
}

export const UniversityCard: React.FC<UniversityCardProps> = ({
  university,
  onOpenDetails,
  isSaved,
  onToggleSave,
  isCompared,
  onToggleCompare,
  activeRanking = 'qs',
}) => {
  const arwuDisplay = university.rankARWULabel ?? university.rankARWU;
  const primaryBadge =
    activeRanking === 'the'
      ? `THE #${university.rankTimes} в мире`
      : activeRanking === 'arwu'
      ? `ARWU #${arwuDisplay} в мире`
      : `QS #${university.rankQS} в мире`;

  const regionTopBar: Record<University['region'], string> = {
    usa: 'from-orange-500 via-amber-500 to-rose-500',
    uk: 'from-rose-600 via-orange-500 to-amber-500',
    europe: 'from-teal-600 via-emerald-500 to-amber-400',
    asia: 'from-amber-500 via-orange-500 to-rose-500',
    canada_australia: 'from-emerald-600 via-teal-500 to-amber-400',
  };

  return (
    <div className="bg-[#FFFEFB] rounded-xl border border-orange-200/75 shadow-xs hover:shadow-md hover:border-orange-300 transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      <div>
        <div className={`h-1 w-full bg-gradient-to-r ${regionTopBar[university.region] || 'from-orange-500 to-amber-500'}`} />
        {/* Top Image Preview & Quick Crest */}
        <div className="relative h-44 overflow-hidden bg-amber-50">
          <img
            src={university.campusImage}
            alt={`Кампус ${university.nameRu}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const img = e.currentTarget;
              const remote = REAL_UNIVERSITY_PHOTOS[university.id];
              if (!img.dataset.fallbackApplied && remote && img.src !== remote) {
                img.dataset.fallbackApplied = '1';
                img.src = remote;
              }
            }}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E1410]/85 via-[#1E1410]/25 to-transparent" />

          {/* Top strip with Rank and Bookmark button */}
          <div className="absolute top-3 inset-x-3 flex items-center justify-between">
            <div className="px-2.5 py-1 bg-[#231915]/85 backdrop-blur-xs text-amber-300 font-serif-display text-xs font-bold rounded border border-amber-300/25 tabular-nums">
              {primaryBadge}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleCompare(university);
                }}
                title={isCompared ? 'Убрать из сравнения' : 'Добавить к сравнению'}
                className={`p-1.5 rounded-md backdrop-blur-xs transition-colors cursor-pointer text-xs flex items-center gap-1 ${
                  isCompared
                    ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 font-bold'
                    : 'bg-[#231915]/65 text-white hover:bg-[#231915]/90'
                }`}
              >
                {isCompared ? <Check className="w-3.5 h-3.5" /> : 'Сравнить'}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSave(university);
                }}
                title={isSaved ? 'Сохранено в шорт-лист' : 'Сохранить в шорт-лист'}
                className={`p-1.5 rounded-md backdrop-blur-xs transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-orange-500 text-white'
                    : 'bg-[#231915]/65 text-white hover:bg-[#231915]/90'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Bottom Title Overlay on Image */}
          <div className="absolute bottom-3 inset-x-3 text-white">
            {/* Unboxed Metadata with · separator */}
            <div className="text-[11px] text-amber-200/95 font-medium mb-0.5 flex items-center gap-1.5">
              <span>{university.country}</span>
              <span aria-hidden="true">·</span>
              <span>{university.city}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Прием {university.acceptanceRate}%</span>
            </div>
            <h3 className="text-base font-serif-display font-semibold leading-snug tracking-tight text-white line-clamp-1">
              {university.nameRu}
            </h3>
          </div>
        </div>

        {/* Card Body: Key Admission Requirements Overview */}
        <div className="p-4 sm:p-5">
          <div className="text-xs text-stone-500 mb-3 italic line-clamp-1">
            {university.motto}
          </div>

          {/* Global Rankings Strip: QS, THE, ARWU */}
          <div className="grid grid-cols-3 gap-1.5 mb-3.5 text-center">
            <div className={`rounded-lg py-1.5 border ${
              activeRanking === 'qs'
                ? 'bg-amber-100/90 border-amber-300'
                : 'bg-amber-50/60 border-amber-200/60'
            }`}>
              <div className="text-[10px] uppercase tracking-wider font-semibold text-amber-800">
                QS
              </div>
              <div className="text-xs font-bold text-stone-900 tabular-nums">
                #{university.rankQS}
              </div>
            </div>
            <div className={`rounded-lg py-1.5 border ${
              activeRanking === 'the'
                ? 'bg-orange-100/90 border-orange-300'
                : 'bg-orange-50/60 border-orange-200/60'
            }`}>
              <div className="text-[10px] uppercase tracking-wider font-semibold text-orange-800">
                THE
              </div>
              <div className="text-xs font-bold text-stone-900 tabular-nums">
                #{university.rankTimes}
              </div>
            </div>
            <div className={`rounded-lg py-1.5 border ${
              activeRanking === 'arwu'
                ? 'bg-teal-100/80 border-teal-300'
                : 'bg-teal-50/55 border-teal-200/60'
            }`}>
              <div className="text-[10px] uppercase tracking-wider font-semibold text-teal-800">
                ARWU
              </div>
              <div className="text-xs font-bold text-stone-900 tabular-nums">
                #{arwuDisplay}
              </div>
            </div>
          </div>

          {/* Requirements Grid */}
          <div className="space-y-2.5 text-xs">
            {/* GPA & School Diploma */}
            <div className="flex items-start justify-between gap-2 pb-2 border-b border-orange-100/80">
              <span className="text-stone-500 shrink-0">Мин. средний балл (GPA):</span>
              <span className="font-semibold text-stone-900 text-right tabular-nums">
                {university.requirements.minGpa} / 4.0 ({university.requirements.averageGpa})
              </span>
            </div>

            {/* Language Test */}
            <div className="flex items-start justify-between gap-2 pb-2 border-b border-orange-100/80">
              <span className="text-stone-500 shrink-0">Английский (IELTS / TOEFL):</span>
              <span className="font-semibold text-stone-900 text-right tabular-nums">
                IELTS {university.requirements.minIelts} · TOEFL {university.requirements.minToefl}
              </span>
            </div>

            {/* SAT / ACT Policy */}
            <div className="flex items-start justify-between gap-2 pb-2 border-b border-orange-100/80">
              <span className="text-stone-500 shrink-0">Стандартизированные тесты:</span>
              <span className="font-semibold text-stone-900 text-right">
                {university.requirements.satPolicy === 'Required' ? (
                  <span className="text-orange-800 font-semibold">Обязателен ({university.requirements.satRange.split(' ')[0]}+)</span>
                ) : university.requirements.satPolicy === 'Test-Optional' ? (
                  <span className="text-stone-700">Опционально</span>
                ) : (
                  <span className="text-stone-500">Не требуется / Test-Blind</span>
                )}
              </span>
            </div>

            {/* Financials & Need-Blind status */}
            <div className="flex items-start justify-between gap-2 pb-2 border-b border-orange-100/80">
              <span className="text-stone-500 shrink-0">Стоимость / Финпомощь:</span>
              <div className="text-right">
                <div className="flex items-center justify-end gap-1.5 flex-wrap">
                  {(() => {
                    const usd = university.financials.tuitionUsdPerYear;
                    const tier =
                      usd <= 3000
                        ? { label: usd === 0 ? 'Бесплатно' : 'До $3k', cls: 'bg-emerald-50 text-emerald-800 border-emerald-200' }
                        : usd <= 15000
                        ? { label: '$3k–$15k', cls: 'bg-teal-50 text-teal-800 border-teal-200' }
                        : usd <= 35000
                        ? { label: '$15k–$35k', cls: 'bg-amber-50 text-amber-900 border-amber-200' }
                        : usd <= 55000
                        ? { label: '$35k–$55k', cls: 'bg-orange-50 text-orange-900 border-orange-200' }
                        : { label: '$55k+', cls: 'bg-rose-50 text-rose-800 border-rose-200' };
                    return (
                      <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded border tabular-nums ${tier.cls}`}>
                        {tier.label}
                      </span>
                    );
                  })()}
                  <span className="font-semibold text-stone-900 tabular-nums">
                    {university.financials.tuitionUsdPerYear === 0
                      ? '$0 / год'
                      : `~$${university.financials.tuitionUsdPerYear.toLocaleString()}/год`}
                  </span>
                </div>
                <div className="text-[11px] text-stone-500 line-clamp-1 mt-0.5">
                  {university.financials.tuitionText}
                </div>
                {university.financials.needBlindInternational && (
                  <div className="text-[11px] font-semibold text-emerald-700">
                    Need-Blind для иностранцев (100% гранты)
                  </div>
                )}
              </div>
            </div>

            {/* Main Application Deadline */}
            <div className="flex items-start justify-between gap-2">
              <span className="text-stone-500 shrink-0">Ближайший дедлайн:</span>
              <span className="font-medium text-rose-900 text-right text-[11px]">
                {university.regularDeadline}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer: Action button */}
      <div className="px-4 pb-4 pt-1 sm:px-5 sm:pb-5">
        <button
          onClick={() => onOpenDetails(university)}
          className="w-full py-2.5 px-3 bg-[#2D201B] hover:bg-gradient-to-r hover:from-orange-600 hover:to-amber-600 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
        >
          <span>Смотреть все требования</span>
          <ChevronRight className="w-3.5 h-3.5 text-amber-300 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
