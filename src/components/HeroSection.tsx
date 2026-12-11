import React from 'react';
import { ArrowRight, Bot, FileText, Sparkles } from 'lucide-react';
import { HERO_CAMPUS_PHOTO } from '../data/universityPhotos';

interface HeroSectionProps {
  onExploreClick: () => void;
  onCalculatorClick: () => void;
  onAiAssistantClick?: () => void;
  onIeltsClick?: () => void;
  onEssaysClick?: () => void;
  totalUniversities?: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onCalculatorClick,
  onAiAssistantClick,
  onIeltsClick,
  onEssaysClick,
  totalUniversities = 163,
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FFFDF9] via-[#FFF4E4] to-[#FFEFE8] border-b border-orange-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Headline & Subtitle */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="text-xs uppercase tracking-widest font-semibold text-orange-700 mb-3">
              Мировой академический справочник абитуриента
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif-display font-medium text-stone-900 tracking-tight leading-[1.15] text-balance mb-5">
              Топовые университеты мира и реальные требования к поступлению
            </h1>

            <p className="text-base sm:text-lg text-stone-700 leading-relaxed max-w-2xl mb-8">
              Проверенные критерии приемных комиссий США, Великобритании, Европы и Азии: проходные баллы GPA, требования к IELTS и SAT, сроки подачи заявок, стоимость обучения и 100% гранты для иностранных студентов.
            </p>

            {/* Clean primary CTA row with warm multicolored accents */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={onExploreClick}
                className="px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 rounded-lg transition-all shadow-sm hover:shadow flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                Исследовать вузы
                <ArrowRight className="w-4 h-4 text-amber-200" />
              </button>

              <button
                onClick={onCalculatorClick}
                className="px-4 py-3 text-sm font-semibold text-amber-950 bg-amber-100/90 border border-amber-300 rounded-lg hover:bg-amber-200/80 transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-amber-700" />
                Рассчитать шансы
              </button>

              {onIeltsClick && (
                <button
                  onClick={onIeltsClick}
                  className="px-4 py-3 text-sm font-semibold text-rose-950 bg-rose-100/85 hover:bg-rose-200/80 border border-rose-300 rounded-lg transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4 text-rose-600" />
                  IELTS ИИ-тренер
                </button>
              )}

              {onEssaysClick && (
                <button
                  onClick={onEssaysClick}
                  className="px-4 py-3 text-sm font-semibold text-teal-950 bg-teal-50/90 border border-teal-300 hover:bg-teal-100/80 rounded-lg transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-4 h-4 text-teal-700" />
                  Примеры эссе и писем
                </button>
              )}

              {onAiAssistantClick && (
                <button
                  onClick={onAiAssistantClick}
                  className="px-4 py-3 text-sm font-semibold text-amber-100 bg-[#2D201B] hover:bg-[#3D2B24] border border-orange-900/30 rounded-lg transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Bot className="w-4 h-4 text-amber-400" />
                  Спросить ассистента
                </button>
              )}
            </div>
          </div>

          {/* Right Column: High-Fidelity Campus Photo with Curatorial Presentation */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative rounded-2xl overflow-hidden shadow-md border border-orange-200/80 group flex-1 min-h-[300px]">
              <img
                src="/images/universities/hero-campus.jpg"
                alt="Радклифф-сквер и кампус Оксфордского университета"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.dataset.fallbackApplied) return;
                  img.dataset.fallbackApplied = '1';
                  img.src = HERO_CAMPUS_PHOTO;
                }}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1410]/85 via-[#1E1410]/25 to-transparent flex flex-col justify-end p-6">
                <div className="text-xs text-amber-300 font-medium tracking-wide uppercase mb-1">
                  Академические стандарты 2025 – 2026
                </div>
                <div className="text-lg font-serif-display text-white font-medium">
                  Оксфорд, Кембридж, MIT, Гарвард, ETH Zurich и другие
                </div>
                <div className="text-xs text-amber-100/85 mt-1">
                  {totalUniversities} ведущих мировых вузов с подробными требованиями
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Adjacency Proof & Warm Multicolored Stats Ribbon */}
        <div className="mt-10 pt-8 border-t border-orange-200/70 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          <div className="p-4 rounded-xl bg-amber-50/90 border border-amber-200/80">
            <div className="text-2xl lg:text-3xl font-serif-display font-semibold text-amber-900 tabular-nums">
              {totalUniversities} вуза
            </div>
            <div className="text-xs text-amber-950/75 mt-1">
              Мировая элита QS, THE и ARWU (Shanghai)
            </div>
          </div>
          <div className="p-4 rounded-xl bg-orange-50/90 border border-orange-200/80">
            <div className="text-2xl lg:text-3xl font-serif-display font-semibold text-orange-800 tabular-nums">
              6 регионов
            </div>
            <div className="text-xs text-orange-950/75 mt-1">
              США, Британия, Европа, Азия, Канада
            </div>
          </div>
          <div className="p-4 rounded-xl bg-emerald-50/85 border border-emerald-200/80">
            <div className="text-2xl lg:text-3xl font-serif-display font-semibold text-emerald-800 tabular-nums">
              100% Aid
            </div>
            <div className="text-xs text-emerald-950/75 mt-1">
              Вузы с Need-Blind для иностранцев
            </div>
          </div>
          <div className="p-4 rounded-xl bg-rose-50/85 border border-rose-200/80">
            <div className="text-2xl lg:text-3xl font-serif-display font-semibold text-rose-800 tabular-nums">
              2025/2026
            </div>
            <div className="text-xs text-rose-950/75 mt-1">
              Свежие правила по SAT и IELTS
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
