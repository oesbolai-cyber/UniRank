import React from 'react';
import { Bookmark, Compass, FileText, GitCompare, GraduationCap, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeTab: 'catalog' | 'calculator' | 'compare' | 'roadmap' | 'custom_roadmap' | 'shortlist' | 'ielts' | 'essays';
  setActiveTab: (tab: 'catalog' | 'calculator' | 'compare' | 'roadmap' | 'custom_roadmap' | 'shortlist' | 'ielts' | 'essays') => void;
  savedCount: number;
  compareCount: number;
  onOpenCompare: () => void;
  onOpenAiAssistant: () => void;
  fontStyle: 'academic' | 'classic' | 'modern';
  onChangeFontStyle: (style: 'academic' | 'classic' | 'modern') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  savedCount,
  compareCount,
  onOpenCompare,
  onOpenAiAssistant,
  fontStyle,
  onChangeFontStyle,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF9]/92 backdrop-blur-md border-b border-orange-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          {/* Zone 1: Single text element wordmark in display face */}
          <button
            onClick={() => setActiveTab('catalog')}
            className="flex items-center gap-2.5 text-left cursor-pointer group shrink-0"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-600 via-amber-500 to-rose-500 text-white flex items-center justify-center font-serif-display font-bold text-lg shadow-sm">
              U
            </div>
            <span className="text-xl font-bold tracking-tight text-stone-900 group-hover:text-orange-700 transition-colors whitespace-nowrap">
              UniCriteria
            </span>
          </button>

          {/* Zone 2: Clean single-line text navigation links with subtle hover underlines */}
          <nav className="hidden xl:flex items-center gap-3.5 text-[13px] font-medium">
            <button
              onClick={() => setActiveTab('catalog')}
              className={`transition-colors whitespace-nowrap cursor-pointer py-1 relative ${
                activeTab === 'catalog'
                  ? 'text-stone-900 font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gradient-to-r after:from-orange-500 after:to-amber-500'
                  : 'text-stone-600 hover:text-orange-800'
              }`}
            >
              Каталог
            </button>
            <button
              onClick={() => setActiveTab('calculator')}
              className={`transition-colors whitespace-nowrap cursor-pointer py-1 relative flex items-center gap-1 ${
                activeTab === 'calculator'
                  ? 'text-stone-900 font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gradient-to-r after:from-orange-500 after:to-amber-500'
                  : 'text-stone-600 hover:text-orange-800'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              Шансы
            </button>
            <button
              onClick={() => setActiveTab('custom_roadmap')}
              className={`transition-colors whitespace-nowrap cursor-pointer py-1 relative flex items-center gap-1 ${
                activeTab === 'custom_roadmap'
                  ? 'text-stone-900 font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gradient-to-r after:from-teal-600 after:to-emerald-500'
                  : 'text-stone-600 hover:text-teal-800'
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-teal-600" />
              Roadmap
            </button>
            <button
              onClick={() => setActiveTab('essays')}
              className={`transition-colors whitespace-nowrap cursor-pointer py-1 relative flex items-center gap-1 ${
                activeTab === 'essays'
                  ? 'text-stone-900 font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gradient-to-r after:from-rose-500 after:to-orange-500'
                  : 'text-stone-600 hover:text-rose-800'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-rose-600" />
              Эссе и письма
            </button>
            <button
              onClick={() => setActiveTab('ielts')}
              className={`transition-colors whitespace-nowrap cursor-pointer py-1 relative flex items-center gap-1 ${
                activeTab === 'ielts'
                  ? 'text-stone-900 font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gradient-to-r after:from-amber-500 after:to-orange-500'
                  : 'text-stone-600 hover:text-amber-800'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5 text-amber-600" />
              IELTS Тренер
            </button>
            <button
              onClick={() => setActiveTab('roadmap')}
              className={`transition-colors whitespace-nowrap cursor-pointer py-1 relative ${
                activeTab === 'roadmap'
                  ? 'text-stone-900 font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gradient-to-r after:from-amber-500 after:to-rose-500'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Гайд
            </button>
            <button
              onClick={() => setActiveTab('shortlist')}
              className={`transition-colors whitespace-nowrap cursor-pointer py-1 relative flex items-center gap-1 ${
                activeTab === 'shortlist'
                  ? 'text-stone-900 font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gradient-to-r after:from-emerald-600 after:to-teal-500'
                  : 'text-stone-600 hover:text-emerald-800'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 text-emerald-600" />
              Мой список
              {savedCount > 0 && (
                <span className="text-xs font-semibold tabular-nums text-orange-700">
                  ({savedCount})
                </span>
              )}
            </button>
          </nav>

          {/* Zone 3: Font switcher, AI Assistant trigger & Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Font Style Toggle Selector */}
            <div className="hidden lg:flex items-center gap-1 text-xs text-stone-500 bg-orange-50/80 border border-orange-200/60 p-1 rounded-lg">
              <span className="px-1 text-[11px] font-semibold text-stone-500">Шрифт:</span>
              <button
                onClick={() => onChangeFontStyle('academic')}
                title="Академический (Fraunces + Outfit)"
                className={`px-2 py-0.8 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                  fontStyle === 'academic'
                    ? 'bg-white text-stone-900 shadow-2xs font-semibold'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Fraunces
              </button>
              <button
                onClick={() => onChangeFontStyle('classic')}
                title="Классическая антиква (Cormorant Garamond + Plus Jakarta)"
                className={`px-2 py-0.8 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                  fontStyle === 'classic'
                    ? 'bg-white text-stone-900 shadow-2xs font-semibold'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Garamond
              </button>
              <button
                onClick={() => onChangeFontStyle('modern')}
                title="Современный чистый гротеск (Outfit)"
                className={`px-2 py-0.8 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                  fontStyle === 'modern'
                    ? 'bg-white text-stone-900 shadow-2xs font-semibold'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Outfit
              </button>
            </div>

            {/* AI Assistant Button */}
            <button
              onClick={onOpenAiAssistant}
              className="px-3 py-2 text-xs font-semibold text-stone-950 bg-gradient-to-r from-amber-300 via-orange-300 to-rose-300 hover:brightness-105 rounded-lg transition-all whitespace-nowrap cursor-pointer shadow-xs flex items-center gap-1.5 border border-orange-300/80"
            >
              <Sparkles className="w-3.5 h-3.5 text-orange-900" />
              <span>ИИ-консультант</span>
            </button>

            {compareCount > 0 && (
              <button
                onClick={onOpenCompare}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-stone-800 hover:text-orange-900 bg-orange-50/70 border border-orange-200 rounded-lg hover:border-orange-300 transition-colors whitespace-nowrap cursor-pointer"
              >
                <GitCompare className="w-3.5 h-3.5 text-orange-600" />
                Сравнить ({compareCount})
              </button>
            )}
          </div>
        </div>

        {/* Mobile & Tablet Navigation bar */}
        <div className="flex xl:hidden overflow-x-auto gap-4 py-2.5 border-t border-orange-100 text-xs font-medium no-scrollbar">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`whitespace-nowrap px-1 py-0.5 cursor-pointer ${
              activeTab === 'catalog' ? 'text-orange-800 font-bold border-b-2 border-orange-500' : 'text-stone-600'
            }`}
          >
            Каталог
          </button>
          <button
            onClick={() => setActiveTab('calculator')}
            className={`whitespace-nowrap px-1 py-0.5 flex items-center gap-1 cursor-pointer ${
              activeTab === 'calculator' ? 'text-orange-800 font-bold border-b-2 border-orange-500' : 'text-stone-600'
            }`}
          >
            <Sparkles className="w-3 h-3 text-orange-600" />
            Калькулятор
          </button>
          <button
            onClick={() => setActiveTab('custom_roadmap')}
            className={`whitespace-nowrap px-1 py-0.5 flex items-center gap-1 cursor-pointer ${
              activeTab === 'custom_roadmap' ? 'text-teal-800 font-bold border-b-2 border-teal-600' : 'text-stone-600'
            }`}
          >
            <Compass className="w-3 h-3 text-teal-600" />
            Мой Roadmap
          </button>
          <button
            onClick={() => setActiveTab('essays')}
            className={`whitespace-nowrap px-1 py-0.5 flex items-center gap-1 cursor-pointer ${
              activeTab === 'essays' ? 'text-rose-800 font-bold border-b-2 border-rose-500' : 'text-stone-600'
            }`}
          >
            <FileText className="w-3 h-3 text-rose-600" />
            Эссе и письма
          </button>
          <button
            onClick={() => setActiveTab('ielts')}
            className={`whitespace-nowrap px-1 py-0.5 flex items-center gap-1 cursor-pointer ${
              activeTab === 'ielts' ? 'text-amber-800 font-bold border-b-2 border-amber-500' : 'text-stone-600'
            }`}
          >
            <GraduationCap className="w-3 h-3 text-amber-600" />
            IELTS Тренер
          </button>
          <button
            onClick={() => setActiveTab('roadmap')}
            className={`whitespace-nowrap px-1 py-0.5 cursor-pointer ${
              activeTab === 'roadmap' ? 'text-stone-900 font-bold border-b-2 border-orange-500' : 'text-stone-600'
            }`}
          >
            Общий гайд
          </button>
          <button
            onClick={() => setActiveTab('shortlist')}
            className={`w-[77.175px] whitespace-nowrap px-1 py-0.5 cursor-pointer ${
              activeTab === 'shortlist' ? 'text-emerald-800 font-bold border-b-2 border-emerald-600' : 'text-stone-600'
            }`}
          >
            Мой список {savedCount > 0 ? `(${savedCount})` : ''}
          </button>
          {compareCount > 0 && (
            <button
              onClick={onOpenCompare}
              className="whitespace-nowrap px-1 py-0.5 text-orange-800 font-semibold cursor-pointer"
            >
              Сравнение ({compareCount})
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
