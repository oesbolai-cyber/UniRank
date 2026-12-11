import React from 'react';
import { Compass, GraduationCap, Sparkles } from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: 'catalog' | 'calculator' | 'roadmap' | 'custom_roadmap' | 'ielts' | 'essays') => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  return (
    <footer className="bg-[#231915] text-stone-300 text-xs border-t border-orange-900/30 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Col */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 via-amber-400 to-rose-500 text-stone-950 font-serif-display font-bold text-base flex items-center justify-center shadow-xs">
                U
              </div>
              <span className="text-lg font-serif-display font-bold text-white tracking-tight">
                UniCriteria
              </span>
            </div>
            <p className="text-stone-300/90 text-xs max-w-sm leading-relaxed mb-4">
              Независимый академический навигатор по требованиям, экзаменационным порогам, стоимости и стипендиям ведущих университетов мира.
            </p>
            <div className="text-[11px] text-amber-200/70">
              Данные верифицированы по официальным стандартам приемных комиссий 2025/2026 гг.
            </div>
          </div>

          {/* Nav links */}
          <div>
            <div className="text-amber-300 font-semibold mb-3 text-xs uppercase tracking-wider">
              Разделы
            </div>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onSelectTab('catalog')}
                  className="hover:text-amber-200 transition-colors cursor-pointer"
                >
                  Каталог всех вузов
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('calculator')}
                  className="hover:text-orange-200 transition-colors cursor-pointer"
                >
                  Калькулятор шансов поступления
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('ielts')}
                  className="hover:text-rose-200 transition-colors cursor-pointer flex items-center gap-1.5 text-amber-300 font-medium"
                >
                  <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                  IELTS ИИ-тренер (Writing & Speaking)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('custom_roadmap')}
                  className="hover:text-teal-200 transition-colors cursor-pointer"
                >
                  Персональный Roadmap под шорт-лист
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('essays')}
                  className="hover:text-rose-200 transition-colors cursor-pointer"
                >
                  Примеры эссе и рекомендаций
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('roadmap')}
                  className="hover:text-amber-200 transition-colors cursor-pointer"
                >
                  Общий гайд поступления
                </button>
              </li>
            </ul>
          </div>

          {/* Academic disclaimer */}
          <div>
            <div className="text-amber-300 font-semibold mb-3 text-xs uppercase tracking-wider">
              Информация
            </div>
            <p className="text-stone-300/85 text-xs leading-relaxed">
              Требования к минимальным баллам и сроки подачи могут варьироваться в зависимости от конкретного факультета и гражданства. Рекомендуем всегда сверяться с официальным сайтом выбранного университета.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-400">
          <div>
            © {new Date().getFullYear()} UniCriteria. Все права на товарные знаки университетов принадлежат их законным правообладателям.
          </div>
          <div className="flex items-center gap-4 text-amber-200/70">
            <span>QS World Rankings</span>
            <span>·</span>
            <span>THE Rankings</span>
            <span>·</span>
            <span>ARWU</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
