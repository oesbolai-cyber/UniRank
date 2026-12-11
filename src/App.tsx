import React, { useState, useEffect, useMemo } from 'react';
import { UNIVERSITIES } from './data/universities';
import { University, SavedApplication, Region } from './types/university';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FilterBar, FilterOptions, PriceTier } from './components/FilterBar';
import { UniversityCard } from './components/UniversityCard';
import { UniversityModal } from './components/UniversityModal';
import { ChanceCalculator } from './components/ChanceCalculator';
import { CompareModal } from './components/CompareModal';
import { RoadmapGuide } from './components/RoadmapGuide';
import { PersonalizedRoadmap } from './components/PersonalizedRoadmap';
import { MyShortlist } from './components/MyShortlist';
import { AiAssistant } from './components/AiAssistant';
import { IeltsCoach } from './components/IeltsCoach';
import { EssaysAndRecommendations } from './components/EssaysAndRecommendations';
import { Footer } from './components/Footer';
import { Bot } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'catalog' | 'calculator' | 'compare' | 'roadmap' | 'custom_roadmap' | 'shortlist' | 'ielts' | 'essays'>('catalog');
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [fontStyle, setFontStyle] = useState<'academic' | 'classic' | 'modern'>('academic');
  const [visibleCount, setVisibleCount] = useState<number>(24);
  const [expandedPriceGroups, setExpandedPriceGroups] = useState<Record<string, boolean>>({});

  // Filter state
  const [filters, setFilters] = useState<FilterOptions>({
    searchQuery: '',
    region: 'all',
    priceTier: 'all',
    onlyNeedBlind: false,
    onlyFullRide: false,
    groupByPrice: false,
    satRequirement: 'all',
    maxIelts: 'all',
    sortBy: 'rank_asc',
  });

  useEffect(() => {
    setVisibleCount(24);
    setExpandedPriceGroups({});
  }, [filters]);

  // Modal & Comparison state
  const [selectedUniversity, setSelectedUniversity] = useState<University | null>(null);
  const [comparedIds, setComparedIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Saved universities & application tracking (LocalStorage)
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('unicriteria_saved_ids');
      return saved ? JSON.parse(saved) : ['mit', 'oxford', 'eth-zurich'];
    } catch {
      return ['mit', 'oxford', 'eth-zurich'];
    }
  });

  const [applications, setApplications] = useState<Record<string, SavedApplication>>(() => {
    try {
      const saved = localStorage.getItem('unicriteria_applications');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [savedChecklists, setSavedChecklists] = useState<Record<string, string[]>>(() => {
    try {
      const saved = localStorage.getItem('unicriteria_checklists');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('unicriteria_saved_ids', JSON.stringify(savedIds));
    } catch (e) {
      console.error(e);
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('unicriteria_applications', JSON.stringify(applications));
    } catch (e) {
      console.error(e);
    }
  }, [applications]);

  useEffect(() => {
    try {
      localStorage.setItem('unicriteria_checklists', JSON.stringify(savedChecklists));
    } catch (e) {
      console.error(e);
    }
  }, [savedChecklists]);

  // Handlers
  const toggleSave = (uni: University) => {
    setSavedIds((prev) => {
      const exists = prev.includes(uni.id);
      if (exists) {
        return prev.filter((id) => id !== uni.id);
      } else {
        // init application state if not exists
        if (!applications[uni.id]) {
          setApplications((apps) => ({
            ...apps,
            [uni.id]: {
              universityId: uni.id,
              status: 'planning',
              notes: '',
              completedChecklist: [],
              targetIntake: 'Fall 2026',
              dateAdded: new Date().toISOString(),
            },
          }));
        }
        return [...prev, uni.id];
      }
    });
  };

  const toggleCompare = (uni: University) => {
    setComparedIds((prev) => {
      if (prev.includes(uni.id)) {
        return prev.filter((id) => id !== uni.id);
      } else {
        if (prev.length >= 4) {
          alert('В сравнение можно одновременно добавить не более 4 университетов.');
          return prev;
        }
        return [...prev, uni.id];
      }
    });
  };

  const toggleChecklistItem = (uniId: string, item: string) => {
    setSavedChecklists((prev) => {
      const currentList = prev[uniId] || [];
      const updated = currentList.includes(item)
        ? currentList.filter((i) => i !== item)
        : [...currentList, item];
      return { ...prev, [uniId]: updated };
    });

    // sync with application record
    setApplications((prev) => {
      const currentApp = prev[uniId] || {
        universityId: uniId,
        status: 'preparing_docs',
        notes: '',
        completedChecklist: [],
        targetIntake: 'Fall 2026',
        dateAdded: new Date().toISOString(),
      };
      const currentList = currentApp.completedChecklist || [];
      const updated = currentList.includes(item)
        ? currentList.filter((i) => i !== item)
        : [...currentList, item];
      return {
        ...prev,
        [uniId]: { ...currentApp, completedChecklist: updated },
      };
    });
  };

  const updateApplicationStatus = (uniId: string, status: SavedApplication['status']) => {
    setApplications((prev) => ({
      ...prev,
      [uniId]: {
        ...(prev[uniId] || {
          universityId: uniId,
          notes: '',
          completedChecklist: [],
          targetIntake: 'Fall 2026',
          dateAdded: new Date().toISOString(),
        }),
        status,
      },
    }));
  };

  const removeFromShortlist = (uniId: string) => {
    setSavedIds((prev) => prev.filter((id) => id !== uniId));
  };

  const resetFilters = () => {
    setFilters({
      searchQuery: '',
      region: 'all',
      priceTier: 'all',
      onlyNeedBlind: false,
      onlyFullRide: false,
      groupByPrice: false,
      satRequirement: 'all',
      maxIelts: 'all',
      sortBy: 'rank_asc',
    });
  };

  const getPriceTier = (tuitionUsd: number): Exclude<PriceTier, 'all'> => {
    if (tuitionUsd <= 3000) return 'free';
    if (tuitionUsd <= 15000) return 'budget';
    if (tuitionUsd <= 35000) return 'medium';
    if (tuitionUsd <= 55000) return 'high';
    return 'premium';
  };

  // Filtered (excluding priceTier so counts stay visible across all brackets) & Sorted universities
  const baseFilteredUniversities = useMemo(() => {
    return UNIVERSITIES.filter((uni) => {
      // 1. Search Query
      if (filters.searchQuery.trim() !== '') {
        const q = filters.searchQuery.toLowerCase();
        const matchesName = uni.name.toLowerCase().includes(q);
        const matchesNameRu = uni.nameRu.toLowerCase().includes(q);
        const matchesAcronym = uni.acronym.toLowerCase().includes(q);
        const matchesCity = uni.city.toLowerCase().includes(q);
        const matchesCountry = uni.country.toLowerCase().includes(q);
        const matchesMajor = uni.topMajors.some((m) => m.name.toLowerCase().includes(q));

        if (!matchesName && !matchesNameRu && !matchesAcronym && !matchesCity && !matchesCountry && !matchesMajor) {
          return false;
        }
      }

      // 2. Region
      if (filters.region !== 'all' && uni.region !== filters.region) {
        return false;
      }

      // 3. Need-Blind only
      if (filters.onlyNeedBlind && !uni.financials.needBlindInternational) {
        return false;
      }

      // 4. Full-Ride scholarships available
      if (filters.onlyFullRide && !uni.financials.fullRideAvailable) {
        return false;
      }

      // 5. SAT Requirement
      if (filters.satRequirement === 'required' && uni.requirements.satPolicy !== 'Required') {
        return false;
      }
      if (filters.satRequirement === 'optional' && uni.requirements.satPolicy === 'Required') {
        return false;
      }

      // 6. Max IELTS
      if (filters.maxIelts !== 'all') {
        const threshold = parseFloat(filters.maxIelts);
        if (uni.requirements.minIelts > threshold) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'rank_asc') return a.rankQS - b.rankQS;
      if (filters.sortBy === 'rank_the_asc') return a.rankTimes - b.rankTimes || a.rankQS - b.rankQS;
      if (filters.sortBy === 'rank_arwu_asc') return a.rankARWU - b.rankARWU || a.rankQS - b.rankQS;
      if (filters.sortBy === 'acceptance_asc') return a.acceptanceRate - b.acceptanceRate || a.rankQS - b.rankQS;
      if (filters.sortBy === 'tuition_asc') {
        return a.financials.tuitionUsdPerYear - b.financials.tuitionUsdPerYear || a.rankQS - b.rankQS;
      }
      if (filters.sortBy === 'tuition_desc') {
        return b.financials.tuitionUsdPerYear - a.financials.tuitionUsdPerYear || a.rankQS - b.rankQS;
      }
      return 0;
    });
  }, [filters]);

  const priceCounts = useMemo<Record<PriceTier, number>>(() => {
    const counts: Record<PriceTier, number> = {
      all: baseFilteredUniversities.length,
      free: 0,
      budget: 0,
      medium: 0,
      high: 0,
      premium: 0,
    };
    for (const uni of baseFilteredUniversities) {
      counts[getPriceTier(uni.financials.tuitionUsdPerYear)] += 1;
    }
    return counts;
  }, [baseFilteredUniversities]);

  const filteredUniversities = useMemo(() => {
    if (filters.priceTier === 'all') return baseFilteredUniversities;
    return baseFilteredUniversities.filter(
      (uni) => getPriceTier(uni.financials.tuitionUsdPerYear) === filters.priceTier
    );
  }, [baseFilteredUniversities, filters.priceTier]);

  const groupedByPrice = useMemo(() => {
    const definitions: {
      id: Exclude<PriceTier, 'all'>;
      title: string;
      subtitle: string;
      rangeLabel: string;
      bannerClass: string;
      badgeClass: string;
    }[] = [
      {
        id: 'free',
        title: 'Бесплатное обучение и минимальные сборы',
        subtitle: 'Государственные вузы Европы, Азии и программы со взносом до $3,000 в год',
        rangeLabel: '$0 – $3,000 / год',
        bannerClass: 'bg-gradient-to-r from-emerald-50 via-teal-50/70 to-white border-emerald-200/80',
        badgeClass: 'bg-emerald-700 text-white',
      },
      {
        id: 'budget',
        title: 'Бюджетный сегмент',
        subtitle: 'Доступная стоимость обучения по международным меркам — от $3k до $15k в год',
        rangeLabel: '$3,001 – $15,000 / год',
        bannerClass: 'bg-gradient-to-r from-teal-50 via-cyan-50/60 to-white border-teal-200/80',
        badgeClass: 'bg-teal-700 text-white',
      },
      {
        id: 'medium',
        title: 'Средняя стоимость обучения',
        subtitle: 'Ведущие университеты Европы, Азии и государственные вузы Канады/Австралии',
        rangeLabel: '$15,001 – $35,000 / год',
        bannerClass: 'bg-gradient-to-r from-amber-50 via-yellow-50/60 to-white border-amber-200/80',
        badgeClass: 'bg-amber-600 text-white',
      },
      {
        id: 'high',
        title: 'Высокая стоимость (с развитыми грантами)',
        subtitle: 'Крупные исследовательские университеты Великобритании, Канады, Австралии и США',
        rangeLabel: '$35,001 – $55,000 / год',
        bannerClass: 'bg-gradient-to-r from-orange-50 via-amber-50/60 to-white border-orange-200/80',
        badgeClass: 'bg-orange-600 text-white',
      },
      {
        id: 'premium',
        title: 'Премиум-сегмент (Лига Плюща и топ частные вузы)',
        subtitle: 'Максимальный ценник, но часто доступны 100% Need-Blind или Full-Ride гранты',
        rangeLabel: '$55,000+ / год',
        bannerClass: 'bg-gradient-to-r from-rose-50 via-orange-50/60 to-white border-rose-200/80',
        badgeClass: 'bg-rose-700 text-white',
      },
    ];

    const ordered = filters.sortBy === 'tuition_desc' ? [...definitions].reverse() : definitions;

    return ordered
      .map((def) => {
        const items = filteredUniversities.filter(
          (uni) => getPriceTier(uni.financials.tuitionUsdPerYear) === def.id
        );
        return { ...def, items };
      })
      .filter((group) => group.items.length > 0);
  }, [filteredUniversities, filters.sortBy]);

  const comparedUniversities = useMemo(() => {
    return comparedIds
      .map((id) => UNIVERSITIES.find((u) => u.id === id))
      .filter((u): u is University => !!u);
  }, [comparedIds]);

  const savedUniversities = useMemo(() => {
    return savedIds
      .map((id) => UNIVERSITIES.find((u) => u.id === id))
      .filter((u): u is University => !!u);
  }, [savedIds]);

  return (
    <div
      data-font-style={fontStyle}
      className="min-h-screen flex flex-col bg-[#FFFBF5] text-stone-900 selection:bg-orange-100 selection:text-orange-950"
    >
      {/* Universal Top Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedCount={savedIds.length}
        compareCount={comparedIds.length}
        onOpenCompare={() => setIsCompareOpen(true)}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
        fontStyle={fontStyle}
        onChangeFontStyle={setFontStyle}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'catalog' && (
          <div>
            <HeroSection
              onExploreClick={() => {
                const el = document.getElementById('catalog-grid');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              onCalculatorClick={() => {
                setActiveTab('calculator');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onIeltsClick={() => {
                setActiveTab('ielts');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onEssaysClick={() => {
                setActiveTab('essays');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onAiAssistantClick={() => setIsAiAssistantOpen(true)}
              totalUniversities={UNIVERSITIES.length}
            />

            <div id="catalog-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
              <div className="mb-6">
                <div className="text-xs uppercase tracking-widest font-semibold text-orange-700 mb-1">
                  Академическая база данных ({UNIVERSITIES.length} вузов)
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif-display font-medium text-stone-900">
                  Каталог топовых университетов
                </h2>
                <p className="text-sm text-stone-600 mt-1">
                  Фильтруйте по стоимости обучения (от бесплатных до премиум-вузов), порогам баллов, рейтингам QS / THE / ARWU, региону и грантам
                </p>
              </div>

              {/* Filter controls */}
              <FilterBar
                filters={filters}
                setFilters={setFilters}
                totalFound={filteredUniversities.length}
                priceCounts={priceCounts}
                onReset={resetFilters}
              />

              {/* Grid of University Cards */}
              {filteredUniversities.length > 0 ? (
                filters.groupByPrice ? (
                  <div className="space-y-10">
                    {groupedByPrice.map((group) => {
                      const isExpanded = !!expandedPriceGroups[group.id];
                      const visibleItems = isExpanded ? group.items : group.items.slice(0, 6);
                      return (
                        <section key={group.id} className="space-y-4">
                          <div className={`rounded-xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${group.bannerClass}`}>
                            <div>
                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold ${group.badgeClass}`}>
                                  {group.rangeLabel}
                                </span>
                                <span className="text-xs font-semibold text-stone-600 tabular-nums">
                                  {group.items.length} вузов
                                </span>
                              </div>
                              <h3 className="text-lg sm:text-xl font-serif-display font-semibold text-stone-900">
                                {group.title}
                              </h3>
                              <p className="text-xs text-stone-600 mt-0.5">
                                {group.subtitle}
                              </p>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  setFilters((prev) => ({
                                    ...prev,
                                    priceTier: group.id,
                                    groupByPrice: false,
                                  }))
                                }
                                className="px-3 py-1.5 rounded-lg bg-white/90 hover:bg-white border border-stone-200/90 text-xs font-semibold text-stone-800 transition-colors cursor-pointer"
                              >
                                Открыть только эту группу
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {visibleItems.map((uni) => (
                              <UniversityCard
                                key={uni.id}
                                university={uni}
                                onOpenDetails={(u) => setSelectedUniversity(u)}
                                isSaved={savedIds.includes(uni.id)}
                                onToggleSave={toggleSave}
                                isCompared={comparedIds.includes(uni.id)}
                                onToggleCompare={toggleCompare}
                                activeRanking={
                                  filters.sortBy === 'rank_the_asc'
                                    ? 'the'
                                    : filters.sortBy === 'rank_arwu_asc'
                                    ? 'arwu'
                                    : 'qs'
                                }
                              />
                            ))}
                          </div>

                          {group.items.length > 6 && (
                            <div className="flex justify-center pt-1">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedPriceGroups((prev) => ({
                                    ...prev,
                                    [group.id]: !isExpanded,
                                  }))
                                }
                                className="px-5 py-2 bg-white hover:bg-orange-50 text-stone-800 border border-orange-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                              >
                                {isExpanded
                                  ? 'Свернуть список категории'
                                  : `Показать все ${group.items.length} вузов в категории`}
                              </button>
                            </div>
                          )}
                        </section>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredUniversities.slice(0, visibleCount).map((uni) => (
                        <UniversityCard
                          key={uni.id}
                          university={uni}
                          onOpenDetails={(u) => setSelectedUniversity(u)}
                          isSaved={savedIds.includes(uni.id)}
                          onToggleSave={toggleSave}
                          isCompared={comparedIds.includes(uni.id)}
                          onToggleCompare={toggleCompare}
                          activeRanking={
                            filters.sortBy === 'rank_the_asc'
                              ? 'the'
                              : filters.sortBy === 'rank_arwu_asc'
                              ? 'arwu'
                              : 'qs'
                          }
                        />
                      ))}
                    </div>

                    {visibleCount < filteredUniversities.length && (
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                        <button
                          onClick={() => setVisibleCount((prev) => prev + 24)}
                          className="px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white text-xs font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
                        >
                          Показать ещё {Math.min(24, filteredUniversities.length - visibleCount)} вузов (показано {Math.min(visibleCount, filteredUniversities.length)} из {filteredUniversities.length})
                        </button>
                        <button
                          onClick={() => setVisibleCount(filteredUniversities.length)}
                          className="px-5 py-3 bg-white hover:bg-orange-50 text-stone-800 border border-orange-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                        >
                          Показать все ({filteredUniversities.length})
                        </button>
                      </div>
                    )}
                  </div>
                )
              ) : (
                <div className="bg-white rounded-xl border border-orange-200/80 p-12 text-center">
                  <p className="text-base text-stone-800 font-medium mb-2">
                    По заданным критериям ничего не найдено
                  </p>
                  <p className="text-xs text-stone-500 mb-4">
                    Попробуйте ослабить фильтры или сбросить поисковый запрос
                  </p>
                  <button
                    onClick={resetFilters}
                    className="px-4 py-2 bg-orange-600 text-white rounded-lg text-xs font-semibold hover:bg-orange-700 transition-colors cursor-pointer"
                  >
                    Сбросить все фильтры
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'calculator' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <ChanceCalculator
              universities={UNIVERSITIES}
              onOpenDetails={(u) => setSelectedUniversity(u)}
              savedIds={savedIds}
              onToggleSave={toggleSave}
            />
          </div>
        )}

        {activeTab === 'ielts' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <IeltsCoach
              defaultTargetBand={7.5}
              shortlistedUniNames={savedUniversities.map((u) => u.nameRu)}
            />
          </div>
        )}

        {activeTab === 'essays' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <EssaysAndRecommendations />
          </div>
        )}

        {activeTab === 'roadmap' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <RoadmapGuide
              onOpenPersonalizedRoadmap={() => setActiveTab('custom_roadmap')}
              onOpenEssays={() => setActiveTab('essays')}
            />
          </div>
        )}

        {activeTab === 'custom_roadmap' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <PersonalizedRoadmap
              allUniversities={UNIVERSITIES}
              shortlistIds={savedIds}
              onOpenDetails={(u) => setSelectedUniversity(u)}
              onExploreMore={() => setActiveTab('catalog')}
            />
          </div>
        )}

        {activeTab === 'shortlist' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <MyShortlist
              savedUniversities={savedUniversities}
              applications={applications}
              onUpdateStatus={updateApplicationStatus}
              onRemove={removeFromShortlist}
              onOpenDetails={(u) => setSelectedUniversity(u)}
              onExploreMore={() => setActiveTab('catalog')}
              onGenerateRoadmap={() => setActiveTab('custom_roadmap')}
            />
          </div>
        )}
      </main>

      {/* Floating Action Triggers (Compare and AI Assistant) */}
      <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2.5">
        {comparedIds.length > 0 && !isCompareOpen && (
          <button
            onClick={() => setIsCompareOpen(true)}
            className="px-4 py-2.5 bg-[#2D201B] text-white text-xs font-semibold rounded-xl shadow-xl hover:bg-[#3D2B24] transition-all flex items-center gap-2 cursor-pointer border border-amber-400/40"
          >
            <span className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-stone-950 font-bold flex items-center justify-center text-[11px]">
              {comparedIds.length}
            </span>
            <span>Сравнить ({comparedIds.length})</span>
          </button>
        )}

        {!isAiAssistantOpen && (
          <button
            onClick={() => setIsAiAssistantOpen(true)}
            className="px-4 py-2.5 bg-gradient-to-r from-[#2D201B] via-[#3A2720] to-[#4A2820] text-white hover:brightness-110 rounded-2xl shadow-xl border border-orange-400/35 transition-all hover:scale-105 flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-300 via-orange-400 to-rose-400 text-stone-950 flex items-center justify-center font-bold">
              <Bot className="w-4 h-4 text-stone-950" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-white group-hover:text-amber-200 transition-colors">
                ИИ-консультант
              </div>
              <div className="text-[10px] text-amber-200/80">
                Задать вопрос
              </div>
            </div>
          </button>
        )}
      </div>

      {/* AI Admissions Assistant Drawer / Modal */}
      <AiAssistant
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        shortlistedUnis={savedUniversities}
      />

      {/* University Detail Dossier Modal */}
      {selectedUniversity && (
        <UniversityModal
          university={selectedUniversity}
          onClose={() => setSelectedUniversity(null)}
          isSaved={savedIds.includes(selectedUniversity.id)}
          onToggleSave={toggleSave}
          isCompared={comparedIds.includes(selectedUniversity.id)}
          onToggleCompare={toggleCompare}
          savedChecklist={savedChecklists[selectedUniversity.id] || []}
          onToggleChecklistItem={toggleChecklistItem}
        />
      )}

      {/* Side-by-Side Compare Modal */}
      {isCompareOpen && (
        <CompareModal
          comparedUniversities={comparedUniversities}
          onClose={() => setIsCompareOpen(false)}
          onRemoveFromCompare={(id) => setComparedIds((prev) => prev.filter((i) => i !== id))}
          onClearAll={() => {
            setComparedIds([]);
            setIsCompareOpen(false);
          }}
          onOpenDetails={(u) => {
            setIsCompareOpen(false);
            setSelectedUniversity(u);
          }}
        />
      )}

      {/* Footer */}
      <Footer onSelectTab={(tab) => {
        setActiveTab(tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />
    </div>
  );
}
