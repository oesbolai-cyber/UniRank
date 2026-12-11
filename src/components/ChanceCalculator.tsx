import React, { useState, useMemo } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  DollarSign,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { MatchResult, Region, University, UserProfile } from '../types/university';

interface ChanceCalculatorProps {
  universities: University[];
  onOpenDetails: (uni: University) => void;
  savedIds: string[];
  onToggleSave: (uni: University) => void;
}

export const ChanceCalculator: React.FC<ChanceCalculatorProps> = ({
  universities,
  onOpenDetails,
  savedIds,
  onToggleSave,
}) => {
  const [profile, setProfile] = useState<UserProfile>({
    gpa: 3.85,
    ielts: 7.5,
    toefl: 105,
    satScore: 1480,
    needFinancialAid: true,
    targetRegion: 'all',
    preferredMajor: 'Любая специальность',
  });

  const [hasNoSat, setHasNoSat] = useState<boolean>(false);
  const [testType, setTestType] = useState<'ielts' | 'toefl'>('ielts');

  // Match Calculation Engine
  const matchResults = useMemo(() => {
    const results: MatchResult[] = [];

    // Filter by region if specified
    const pool = profile.targetRegion === 'all'
      ? universities
      : universities.filter((u) => u.region === profile.targetRegion);

    for (const uni of pool) {
      const req = uni.requirements;
      const fin = uni.financials;

      // 1. GPA Status
      let gpaStatus: MatchResult['gpaStatus'] = 'meets';
      if (profile.gpa >= req.minGpa + 0.1) {
        gpaStatus = 'exceeds';
      } else if (profile.gpa < req.minGpa - 0.15) {
        gpaStatus = 'below';
      }

      // 2. Language Status
      let ieltsStatus: MatchResult['ieltsStatus'] = 'meets';
      if (testType === 'ielts') {
        if (profile.ielts >= req.minIelts + 0.5) ieltsStatus = 'exceeds';
        else if (profile.ielts < req.minIelts) ieltsStatus = 'below';
      } else {
        if (profile.toefl >= req.minToefl + 5) ieltsStatus = 'exceeds';
        else if (profile.toefl < req.minToefl) ieltsStatus = 'below';
      }

      // 3. SAT Status
      let satStatus: MatchResult['satStatus'] = 'meets';
      if (req.satPolicy === 'Test-Blind' || req.satPolicy === 'Test-Optional') {
        satStatus = 'exempt';
      } else if (hasNoSat || profile.satScore === null) {
        satStatus = req.satPolicy === 'Required' ? 'below' : 'not_taken';
      } else {
        const lowerRange = parseInt(req.satRange.split('–')[0].replace(/\D/g, '') || '1450', 10);
        if (profile.satScore >= lowerRange + 40) satStatus = 'exceeds';
        else if (profile.satScore < lowerRange - 30) satStatus = 'below';
      }

      // 4. Determine Match Type
      let matchType: MatchResult['matchType'] = 'target';
      let matchScore = 70;

      // Harvard, MIT, Stanford, Oxford, Cambridge, Caltech are always Reach due to <10% acceptance
      if (uni.acceptanceRate <= 7.0) {
        matchType = 'reach';
        matchScore = gpaStatus === 'exceeds' && ieltsStatus !== 'below' && satStatus !== 'below' ? 55 : 30;
      } else if (uni.acceptanceRate <= 18.0) {
        if (gpaStatus === 'below' || ieltsStatus === 'below' || satStatus === 'below') {
          matchType = 'reach';
          matchScore = 40;
        } else {
          matchType = 'target';
          matchScore = 65;
        }
      } else {
        // High acceptance or public formula (e.g. TUM, UniMelb, UofT, ETH Zurich)
        if (gpaStatus !== 'below' && ieltsStatus !== 'below' && (satStatus === 'meets' || satStatus === 'exempt' || satStatus === 'exceeds')) {
          matchType = 'safety';
          matchScore = 85;
        } else {
          matchType = 'target';
          matchScore = 60;
        }
      }

      // Build personalized notes and recommendations
      const reasons: string[] = [];
      const actionItems: string[] = [];

      if (ieltsStatus === 'below') {
        reasons.push(`Балл по языку ниже минимального порога вуза (${testType === 'ielts' ? `требуется ${req.minIelts}` : `требуется ${req.minToefl}`})`);
        actionItems.push(`Пересдать ${testType.toUpperCase()} до минимального балла ${testType === 'ielts' ? req.minIelts : req.minToefl}`);
      } else {
        reasons.push(`Ваш языковой балл ${testType === 'ielts' ? profile.ielts : profile.toefl} полностью удовлетворяет критериям вуза`);
      }

      if (req.satPolicy === 'Required' && (hasNoSat || satStatus === 'below')) {
        reasons.push(`Вуз строго требует сдачи SAT (${req.satRange})`);
        actionItems.push(`Подготовиться и сдать SAT не ниже ${req.satRange.split('–')[0].trim()}`);
      } else if (req.satPolicy === 'Test-Optional') {
        reasons.push(`Политика Test-Optional: можно подаваться без SAT`);
      } else if (req.satPolicy === 'Test-Blind') {
        reasons.push(`Test-Blind: стандартизированные тесты не рассматриваются`);
      }

      if (profile.needFinancialAid && fin.needBlindInternational) {
        reasons.push(`Действует 100% Need-Blind финансовая помощь для иностранцев`);
      } else if (profile.needFinancialAid && !fin.needBlindInternational && fin.fullRideAvailable) {
        reasons.push(`Доступны полные стипендии (требуется отдельная ранняя подача)`);
      }

      results.push({
        university: uni,
        matchType,
        matchScore,
        gpaStatus,
        ieltsStatus,
        satStatus,
        reasons,
        actionItems,
      });
    }

    // Sort by match score & QS rank
    return results.sort((a, b) => b.matchScore - a.matchScore || a.university.rankQS - b.university.rankQS);
  }, [profile, hasNoSat, testType, universities]);

  const reachCount = matchResults.filter((m) => m.matchType === 'reach').length;
  const targetCount = matchResults.filter((m) => m.matchType === 'target').length;
  const safetyCount = matchResults.filter((m) => m.matchType === 'safety').length;

  return (
    <div className="space-y-8">
      {/* Top Explanatory Header */}
      <div className="bg-gradient-to-br from-[#FFFEFB] via-amber-50/45 to-orange-50/40 rounded-2xl border border-orange-200/80 p-6 sm:p-8 shadow-xs">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-widest font-semibold text-orange-700 mb-2">
            Индивидуальный расчет шансов поступления
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif-display font-medium text-stone-900 tracking-tight mb-3">
            Подбор университетов под ваш академический профиль
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Введите ваш средний балл GPA, текущий или планируемый балл по английскому (IELTS/TOEFL) и экзамену SAT. Алгоритм сопоставит ваши данные с реальными требованиями каждого вуза и распределит их по категориям: <strong className="text-orange-900">Reach</strong> (высокий конкурс), <strong className="text-teal-900">Target</strong> (реалистичный шанс) и <strong className="text-emerald-900">Safety</strong> (высокая вероятность).
          </p>
        </div>

        {/* Inputs Form Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-orange-100">
          {/* GPA Input */}
          <div className="p-3.5 bg-[#FFF8F0]/90 rounded-xl border border-orange-200/80">
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-stone-700">
                Средний балл (GPA):
              </label>
              <span className="text-xs font-bold text-orange-950 tabular-nums">
                {profile.gpa.toFixed(2)} / 4.0
              </span>
            </div>
            <input
              type="range"
              min="3.0"
              max="4.0"
              step="0.05"
              value={profile.gpa}
              onChange={(e) => setProfile((p) => ({ ...p, gpa: parseFloat(e.target.value) }))}
              className="w-full accent-orange-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-stone-400 mt-1">
              <span>3.0 (Хорошо)</span>
              <span>4.0 (Отлично)</span>
            </div>
          </div>

          {/* Language Test Input */}
          <div className="p-3.5 bg-rose-50/50 rounded-xl border border-rose-200/80">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700">
                <span>Языковой тест:</span>
                <button
                  type="button"
                  onClick={() => setTestType(testType === 'ielts' ? 'toefl' : 'ielts')}
                  className="text-rose-700 underline font-bold cursor-pointer"
                >
                  {testType.toUpperCase()}
                </button>
              </div>
              <span className="text-xs font-bold text-rose-950 tabular-nums">
                {testType === 'ielts' ? profile.ielts.toFixed(1) : profile.toefl}
              </span>
            </div>

            {testType === 'ielts' ? (
              <input
                type="range"
                min="5.5"
                max="9.0"
                step="0.5"
                value={profile.ielts}
                onChange={(e) => setProfile((p) => ({ ...p, ielts: parseFloat(e.target.value) }))}
                className="w-full accent-rose-600 cursor-pointer"
              />
            ) : (
              <input
                type="range"
                min="70"
                max="120"
                step="1"
                value={profile.toefl}
                onChange={(e) => setProfile((p) => ({ ...p, toefl: parseInt(e.target.value, 10) }))}
                className="w-full accent-rose-600 cursor-pointer"
              />
            )}

            <div className="flex justify-between text-[11px] text-stone-400 mt-1">
              <span>{testType === 'ielts' ? '5.5' : '70'}</span>
              <span>{testType === 'ielts' ? '9.0' : '120'}</span>
            </div>
          </div>

          {/* SAT Test Input */}
          <div className="p-3.5 bg-amber-50/60 rounded-xl border border-amber-200/80">
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-stone-700">
                Балл SAT:
              </label>
              <span className="text-xs font-bold text-amber-950 tabular-nums">
                {hasNoSat ? 'Не сдавал' : `${profile.satScore || 1400} / 1600`}
              </span>
            </div>

            {!hasNoSat && (
              <input
                type="range"
                min="1100"
                max="1600"
                step="10"
                value={profile.satScore || 1400}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, satScore: parseInt(e.target.value, 10) }))
                }
                className="w-full accent-amber-600 cursor-pointer"
              />
            )}

            <div className="flex items-center justify-between text-[11px] mt-1.5">
              <label className="flex items-center gap-1.5 cursor-pointer text-stone-600">
                <input
                  type="checkbox"
                  checked={hasNoSat}
                  onChange={(e) => {
                    setHasNoSat(e.target.checked);
                    if (e.target.checked) setProfile((p) => ({ ...p, satScore: null }));
                    else setProfile((p) => ({ ...p, satScore: 1450 }));
                  }}
                  className="rounded accent-amber-600 focus:ring-0"
                />
                Еще не сдавал
              </label>
              {!hasNoSat && <span className="text-stone-400">макс 1600</span>}
            </div>
          </div>

          {/* Region & Aid Preferences */}
          <div className="p-3.5 bg-teal-50/50 rounded-xl border border-teal-200/80 flex flex-col justify-between">
            <div>
              <label className="text-xs font-semibold text-stone-700 block mb-1.5">
                Регион обучения:
              </label>
              <select
                value={profile.targetRegion}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, targetRegion: e.target.value as Region }))
                }
                className="w-full text-xs font-medium bg-white border border-teal-200 rounded-lg p-1.5 text-stone-800 cursor-pointer"
              >
                <option value="all">Все регионы мира</option>
                <option value="usa">Только США</option>
                <option value="uk">Только Великобритания</option>
                <option value="europe">Только Европа (Германия, Швейцария)</option>
                <option value="asia">Только Азия (Сингапур, Япония, Корея)</option>
                <option value="canada_australia">Канада и Австралия</option>
              </select>
            </div>

            <label className="flex items-center gap-1.5 text-[11px] font-medium text-stone-700 cursor-pointer mt-2 pt-1.5 border-t border-teal-200/70">
              <input
                type="checkbox"
                checked={profile.needFinancialAid}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, needFinancialAid: e.target.checked }))
                }
                className="rounded accent-teal-700 focus:ring-0"
              />
              Нужна 100% финпомощь / грант
            </label>
          </div>
        </div>

        {/* Breakdown Summary Strip */}
        <div className="mt-6 pt-4 border-t border-orange-100 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-stone-600">
              Распределение вузов:
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-orange-50 border border-orange-200 font-semibold text-orange-900">
              {reachCount} Reach (Мечта)
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-teal-50 border border-teal-200 font-semibold text-teal-900">
              {targetCount} Target (Реальные)
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 font-semibold text-emerald-900">
              {safetyCount} Safety (Высокий шанс)
            </span>
          </div>

          <button
            onClick={() => {
              setProfile({
                gpa: 3.85,
                ielts: 7.5,
                toefl: 105,
                satScore: 1480,
                needFinancialAid: true,
                targetRegion: 'all',
                preferredMajor: 'Любая специальность',
              });
              setHasNoSat(false);
            }}
            className="text-stone-500 hover:text-orange-700 flex items-center gap-1 text-xs cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Сбросить параметры
          </button>
        </div>
      </div>

      {/* Results Clusters */}
      <div className="space-y-6">
        {matchResults.map((result) => {
          const uni = result.university;
          const isSaved = savedIds.includes(uni.id);

          const badgeConfig = {
            reach: {
              label: 'Reach · Высокий конкурс',
              color: 'bg-orange-100 text-orange-950 border-orange-300',
              desc: 'Жесточайший отбор (<7-10% acceptance rate) либо параметры на границе проходных. Потребуются выдающиеся эссе и олимпиады.',
            },
            target: {
              label: 'Target · Реалистичный шанс',
              color: 'bg-teal-50 text-teal-900 border-teal-200',
              desc: 'Ваш профиль хорошо соответствует портрету зачисленного студента. Высокие шансы при грамотной подготовке документов.',
            },
            safety: {
              label: 'Safety · Высокая вероятность',
              color: 'bg-emerald-50 text-emerald-900 border-emerald-200',
              desc: 'Ваши академические показатели выше средних требований программы. Отличный базовый вариант в шорт-листе.',
            },
          }[result.matchType];

          return (
            <div
              key={uni.id}
              className="bg-[#FFFEFB] rounded-xl border border-orange-200/80 p-5 sm:p-6 shadow-xs hover:border-orange-300 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              {/* Left Info Column */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className={`px-2.5 py-0.5 rounded text-xs font-semibold border ${badgeConfig.color}`}>
                    {badgeConfig.label}
                  </span>
                  <span className="text-xs text-stone-500 tabular-nums">
                    QS #{uni.rankQS} · THE #{uni.rankTimes} · ARWU #{uni.rankARWULabel ?? uni.rankARWU} · {uni.country} · Прием: {uni.acceptanceRate}%
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-serif-display font-semibold text-stone-900">
                  {uni.nameRu} ({uni.acronym})
                </h3>

                <p className="text-xs text-stone-500 mt-1 mb-3">
                  {badgeConfig.desc}
                </p>

                {/* Bullets of analysis */}
                <div className="space-y-1.5 mt-2">
                  {result.reasons.map((reason, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-stone-700">
                      <span className="text-emerald-700 font-bold shrink-0">✓</span>
                      <span>{reason}</span>
                    </div>
                  ))}
                  {result.actionItems.map((action, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-rose-700 font-medium">
                      <span className="text-rose-600 font-bold shrink-0">!</span>
                      <span>Рекомендация: {action}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Action & Stats Column */}
              <div className="lg:w-64 shrink-0 flex flex-col gap-2.5 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-orange-100 lg:pl-6">
                <div className="text-xs text-stone-600">
                  <div>Стоимость: <strong>{uni.financials.tuitionText}</strong></div>
                  <div>Дедлайн: <strong>{uni.regularDeadline}</strong></div>
                </div>

                <button
                  onClick={() => onOpenDetails(uni)}
                  className="w-full py-2 px-3 text-xs font-semibold text-white bg-[#2D201B] hover:bg-gradient-to-r hover:from-orange-600 hover:to-amber-600 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Полные требования</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                </button>

                <button
                  onClick={() => onToggleSave(uni)}
                  className={`w-full py-1.5 px-3 text-xs font-medium rounded-lg border transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                    isSaved
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-orange-500'
                      : 'bg-white text-stone-700 border-orange-200 hover:border-orange-300'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                  {isSaved ? 'В шорт-листе' : 'Сохранить в шорт-лист'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
