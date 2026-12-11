import React from 'react';
import { ArrowDownWideNarrow, ArrowUpNarrowWide, Check, Layers, Search, Wallet, X } from 'lucide-react';
import { Region } from '../types/university';

export type PriceTier = 'all' | 'free' | 'budget' | 'medium' | 'high' | 'premium';

export interface FilterOptions {
  searchQuery: string;
  region: Region;
  priceTier: PriceTier;
  onlyNeedBlind: boolean;
  onlyFullRide: boolean;
  groupByPrice: boolean;
  satRequirement: 'all' | 'required' | 'optional';
  maxIelts: 'all' | '6.5' | '7.0' | '7.5';
  sortBy: 'rank_asc' | 'rank_the_asc' | 'rank_arwu_asc' | 'acceptance_asc' | 'tuition_asc' | 'tuition_desc';
}

interface FilterBarProps {
  filters: FilterOptions;
  setFilters: React.Dispatch<React.SetStateAction<FilterOptions>>;
  totalFound: number;
  priceCounts?: Record<PriceTier, number>;
  onReset: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  setFilters,
  totalFound,
  priceCounts,
  onReset,
}) => {
  const regions: { id: Region; label: string; activeClass: string; idleClass: string }[] = [
    {
      id: 'all',
      label: 'Все регионы',
      activeClass: 'bg-[#2D201B] text-amber-200 shadow-xs',
      idleClass: 'bg-stone-100 text-stone-700 hover:bg-stone-200',
    },
    {
      id: 'usa',
      label: 'США',
      activeClass: 'bg-orange-600 text-white shadow-xs',
      idleClass: 'bg-orange-50/90 text-orange-900 hover:bg-orange-100 border border-orange-200/60',
    },
    {
      id: 'uk',
      label: 'Великобритания',
      activeClass: 'bg-rose-700 text-white shadow-xs',
      idleClass: 'bg-rose-50/90 text-rose-900 hover:bg-rose-100 border border-rose-200/60',
    },
    {
      id: 'europe',
      label: 'Европа',
      activeClass: 'bg-teal-700 text-white shadow-xs',
      idleClass: 'bg-teal-50/90 text-teal-900 hover:bg-teal-100 border border-teal-200/60',
    },
    {
      id: 'asia',
      label: 'Азия',
      activeClass: 'bg-amber-600 text-white shadow-xs',
      idleClass: 'bg-amber-50/90 text-amber-900 hover:bg-amber-100 border border-amber-200/60',
    },
    {
      id: 'canada_australia',
      label: 'Канада и Австралия',
      activeClass: 'bg-emerald-700 text-white shadow-xs',
      idleClass: 'bg-emerald-50/90 text-emerald-900 hover:bg-emerald-100 border border-emerald-200/60',
    },
  ];

  const priceTiers: { id: PriceTier; label: string; activeClass: string; idleClass: string }[] = [
    {
      id: 'all',
      label: 'Любая цена',
      activeClass: 'bg-[#2D201B] text-amber-200 shadow-xs',
      idleClass: 'bg-stone-100 text-stone-700 hover:bg-stone-200',
    },
    {
      id: 'free',
      label: 'Бесплатно / до $3k',
      activeClass: 'bg-emerald-700 text-white shadow-xs',
      idleClass: 'bg-emerald-50/90 text-emerald-900 hover:bg-emerald-100 border border-emerald-200/70',
    },
    {
      id: 'budget',
      label: '$3k – $15k / год',
      activeClass: 'bg-teal-700 text-white shadow-xs',
      idleClass: 'bg-teal-50/90 text-teal-900 hover:bg-teal-100 border border-teal-200/70',
    },
    {
      id: 'medium',
      label: '$15k – $35k / год',
      activeClass: 'bg-amber-600 text-white shadow-xs',
      idleClass: 'bg-amber-50/90 text-amber-900 hover:bg-amber-100 border border-amber-200/70',
    },
    {
      id: 'high',
      label: '$35k – $55k / год',
      activeClass: 'bg-orange-600 text-white shadow-xs',
      idleClass: 'bg-orange-50/90 text-orange-900 hover:bg-orange-100 border border-orange-200/70',
    },
    {
      id: 'premium',
      label: '$55k+ / год',
      activeClass: 'bg-rose-700 text-white shadow-xs',
      idleClass: 'bg-rose-50/90 text-rose-900 hover:bg-rose-100 border border-rose-200/70',
    },
  ];

  const hasActiveFilters =
    filters.searchQuery !== '' ||
    filters.region !== 'all' ||
    filters.priceTier !== 'all' ||
    filters.onlyNeedBlind ||
    filters.onlyFullRide ||
    filters.groupByPrice ||
    filters.satRequirement !== 'all' ||
    filters.maxIelts !== 'all';

  return (
    <div className="bg-[#FFFEFB] rounded-xl border border-orange-200/80 p-4 sm:p-5 shadow-xs mb-8">
      {/* Top Search & Sorting Row */}
      <div className="flex flex-col md:flex-row gap-3.5 items-stretch md:items-center justify-between mb-4">
        {/* Search input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-orange-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
            placeholder="Поиск по названию (MIT, Oxford), городу или специальности..."
            className="w-full pl-10 pr-9 py-2.5 bg-orange-50/40 border border-orange-200/80 rounded-lg text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-colors"
          />
          {filters.searchQuery && (
            <button
              onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-stone-500 whitespace-nowrap hidden sm:inline">
            Сортировка:
          </span>
          <div className="relative w-full sm:w-auto">
            <select
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, sortBy: e.target.value as FilterOptions['sortBy'] }))
              }
              className="w-full sm:w-auto text-xs font-medium bg-amber-50/50 border border-amber-200/80 rounded-lg px-3 py-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 cursor-pointer"
            >
              <option value="rank_asc">По мировому рейтингу QS (#1)</option>
              <option value="rank_the_asc">По мировому рейтингу THE (#1)</option>
              <option value="rank_arwu_asc">По рейтингу ARWU / Shanghai (#1)</option>
              <option value="acceptance_asc">По проценту зачисления (строгий отбор)</option>
              <option value="tuition_asc">По цене: от дешёвого к дорогому</option>
              <option value="tuition_desc">По цене: от дорогого к дешёвому</option>
            </select>
          </div>
        </div>
      </div>

      {/* Region Segmented Bar (Interactive Filter Buttons) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 mb-3.5 no-scrollbar">
        {regions.map((r) => {
          const isActive = filters.region === r.id;
          return (
            <button
              key={r.id}
              onClick={() => setFilters((prev) => ({ ...prev, region: r.id }))}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                isActive ? r.activeClass : r.idleClass
              }`}
            >
              {r.label}
            </button>
          );
        })}
      </div>

      {/* Price Tiers & Quick Price Sorting Row */}
      <div className="pt-3 pb-3 border-t border-orange-100 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700">
            <Wallet className="w-3.5 h-3.5 text-orange-600" />
            <span>Разделение по стоимости обучения (USD / год):</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  sortBy: prev.sortBy === 'tuition_asc' ? 'rank_asc' : 'tuition_asc',
                }))
              }
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all flex items-center gap-1 cursor-pointer ${
                filters.sortBy === 'tuition_asc'
                  ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                  : 'bg-[#FFF8F0] text-stone-700 border-orange-200/80 hover:border-emerald-300'
              }`}
            >
              <ArrowUpNarrowWide className="w-3.5 h-3.5" />
              От дешёвых к дорогим
            </button>

            <button
              type="button"
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  sortBy: prev.sortBy === 'tuition_desc' ? 'rank_asc' : 'tuition_desc',
                }))
              }
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all flex items-center gap-1 cursor-pointer ${
                filters.sortBy === 'tuition_desc'
                  ? 'bg-rose-700 text-white border-rose-700 shadow-xs'
                  : 'bg-[#FFF8F0] text-stone-700 border-orange-200/80 hover:border-rose-300'
              }`}
            >
              <ArrowDownWideNarrow className="w-3.5 h-3.5" />
              От дорогих к дешёвым
            </button>

            <button
              type="button"
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  groupByPrice: !prev.groupByPrice,
                  priceTier: !prev.groupByPrice ? 'all' : prev.priceTier,
                }))
              }
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all flex items-center gap-1 cursor-pointer ${
                filters.groupByPrice
                  ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white border-orange-600 shadow-xs'
                  : 'bg-[#FFF8F0] text-stone-700 border-orange-200/80 hover:border-orange-400'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              {filters.groupByPrice ? 'Группы по ценам: вкл' : 'Разбить на группы цен'}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {priceTiers.map((tier) => {
            const isActive = filters.priceTier === tier.id;
            const count = priceCounts ? priceCounts[tier.id] : undefined;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    priceTier: tier.id,
                    groupByPrice: tier.id !== 'all' ? false : prev.groupByPrice,
                  }))
                }
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer shrink-0 flex items-center gap-1.5 ${
                  isActive ? tier.activeClass : tier.idleClass
                }`}
              >
                <span>{tier.label}</span>
                {typeof count === 'number' && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded tabular-nums ${
                      isActive ? 'bg-white/20 text-white' : 'bg-white/80 text-stone-600'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Secondary Quick Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-orange-100 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* Need-Blind Toggle */}
          <button
            onClick={() => setFilters((prev) => ({ ...prev, onlyNeedBlind: !prev.onlyNeedBlind }))}
            className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              filters.onlyNeedBlind
                ? 'bg-emerald-100/90 border-emerald-400 text-emerald-900 font-semibold'
                : 'bg-white border-stone-200 text-stone-700 hover:border-emerald-300'
            }`}
          >
            <span className={`w-3.5 h-3.5 rounded flex items-center justify-center border text-[9px] ${
              filters.onlyNeedBlind ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-stone-300'
            }`}>
              {filters.onlyNeedBlind && <Check className="w-2.5 h-2.5" />}
            </span>
            Need-Blind (100% гранты)
          </button>

          {/* Full Ride Toggle */}
          <button
            onClick={() => setFilters((prev) => ({ ...prev, onlyFullRide: !prev.onlyFullRide }))}
            className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              filters.onlyFullRide
                ? 'bg-amber-100/90 border-amber-400 text-amber-950 font-semibold'
                : 'bg-white border-stone-200 text-stone-700 hover:border-amber-300'
            }`}
          >
            <span className={`w-3.5 h-3.5 rounded flex items-center justify-center border text-[9px] ${
              filters.onlyFullRide ? 'bg-amber-600 border-amber-600 text-white' : 'border-stone-300'
            }`}>
              {filters.onlyFullRide && <Check className="w-2.5 h-2.5" />}
            </span>
            Есть Full-Ride стипендии
          </button>

          {/* SAT Requirement */}
          <select
            value={filters.satRequirement}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                satRequirement: e.target.value as FilterOptions['satRequirement'],
              }))
            }
            className="px-2.5 py-1.5 rounded-lg border border-orange-200/80 bg-white text-stone-700 text-xs font-medium cursor-pointer focus:outline-none"
          >
            <option value="all">Тест SAT: Любая политика</option>
            <option value="required">SAT строго обязателен</option>
            <option value="optional">SAT опционален / не требуется</option>
          </select>

          {/* IELTS Threshold */}
          <select
            value={filters.maxIelts}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                maxIelts: e.target.value as FilterOptions['maxIelts'],
              }))
            }
            className="px-2.5 py-1.5 rounded-lg border border-orange-200/80 bg-white text-stone-700 text-xs font-medium cursor-pointer focus:outline-none"
          >
            <option value="all">IELTS: Любой порог</option>
            <option value="6.5">IELTS до 6.5 (доступный)</option>
            <option value="7.0">IELTS до 7.0</option>
            <option value="7.5">IELTS 7.5+ (максимальный)</option>
          </select>
        </div>

        {/* Counter and Reset */}
        <div className="flex items-center gap-3 ml-auto text-stone-500">
          <span className="tabular-nums font-semibold text-stone-800">
            Найдено: {totalFound} вузов
          </span>
          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="text-orange-700 hover:text-orange-900 font-semibold cursor-pointer underline text-xs"
            >
              Сбросить фильтры
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
