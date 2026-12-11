import React, { useState, useMemo } from 'react';
import {
  AlertCircle,
  Award,
  Bookmark,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Compass,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  HelpCircle,
  Info,
  Lightbulb,
  Printer,
  RotateCcw,
  Search,
  Sliders,
  Sparkles,
  Target,
  Trophy,
  X,
} from 'lucide-react';
import { University, UserProfile } from '../types/university';
import { RoadmapPhase, RoadmapTask, ShortlistAssessment } from '../types/roadmap';

interface PersonalizedRoadmapProps {
  allUniversities: University[];
  shortlistIds: string[];
  onOpenDetails: (uni: University) => void;
  onExploreMore: () => void;
}

export const PersonalizedRoadmap: React.FC<PersonalizedRoadmapProps> = ({
  allUniversities,
  shortlistIds,
  onOpenDetails,
  onExploreMore,
}) => {
  // Selected universities for this roadmap (defaults to all shortlisted)
  const [selectedUniIds, setSelectedUniIds] = useState<string[]>(() => {
    return shortlistIds.length > 0 ? shortlistIds : ['mit', 'oxford', 'eth-zurich'];
  });

  // User Profile
  const [profile, setProfile] = useState<UserProfile>(() => {
    return {
      gpa: 3.85,
      ielts: 7.0,
      toefl: 100,
      satScore: 1460,
      needFinancialAid: true,
      targetRegion: 'all',
      preferredMajor: 'Computer Science / Engineering',
    };
  });

  const [hasNoSat, setHasNoSat] = useState<boolean>(false);
  const [targetIntake, setTargetIntake] = useState<'fall_2026' | 'fall_2027'>('fall_2026');
  const [copied, setCopied] = useState<boolean>(false);
  const [uniSelectorQuery, setUniSelectorQuery] = useState<string>('');
  const [showAllSelectorUnis, setShowAllSelectorUnis] = useState<boolean>(false);

  // Completed roadmap tasks stored in localStorage
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('unicriteria_completed_roadmap_tasks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleTask = (taskId: string) => {
    setCompletedTaskIds((prev) => {
      const updated = prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId];
      try {
        localStorage.setItem('unicriteria_completed_roadmap_tasks', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  // Selected University Objects
  const selectedUnis = useMemo(() => {
    return selectedUniIds
      .map((id) => allUniversities.find((u) => u.id === id))
      .filter((u): u is University => !!u);
  }, [selectedUniIds, allUniversities]);

  // Assess Shortlist Balance & Chances
  const assessment = useMemo<ShortlistAssessment>(() => {
    if (selectedUnis.length === 0) {
      return {
        totalUniversities: 0,
        reachCount: 0,
        targetCount: 0,
        safetyCount: 0,
        balanceStatus: 'incomplete',
        balanceMessage: 'Выберите хотя бы один университет для формирования roadmap.',
        highestIeltsRequired: 6.5,
        highestToeflRequired: 90,
        satRequirementFound: false,
        satRequiredUniversities: [],
        earliestDeadline: { uniName: '—', date: '15 января', type: 'Regular Decision' },
        needBlindFound: false,
        criticalGaps: [],
        strategicAdvice: [],
      };
    }

    let reach = 0;
    let target = 0;
    let safety = 0;
    let maxIelts = 6.0;
    let maxToefl = 80;
    const satReqUnis: string[] = [];
    let hasNeedBlind = false;

    // Check deadlines
    let earliestDate = '2026-12-31';
    let earliestUni = '';
    let earliestType = 'Regular Decision';

    for (const uni of selectedUnis) {
      if (uni.acceptanceRate <= 7.0) {
        reach++;
      } else if (uni.acceptanceRate <= 20.0) {
        target++;
      } else {
        safety++;
      }

      if (uni.requirements.minIelts > maxIelts) maxIelts = uni.requirements.minIelts;
      if (uni.requirements.minToefl > maxToefl) maxToefl = uni.requirements.minToefl;
      if (uni.requirements.satPolicy === 'Required') satReqUnis.push(uni.acronym || uni.name);
      if (uni.financials.needBlindInternational) hasNeedBlind = true;

      if (uni.earlyDeadline.includes('15 октября')) {
        earliestDate = '15 октября';
        earliestUni = uni.nameRu;
        earliestType = 'UCAS Oxbridge Deadline';
      } else if (earliestDate !== '15 октября' && uni.earlyDeadline.includes('1 ноября')) {
        earliestDate = '1 ноября';
        earliestUni = uni.nameRu;
        earliestType = 'Early Action / Early Decision';
      }
    }

    // Balance calculation
    let balanceStatus: ShortlistAssessment['balanceStatus'] = 'balanced';
    let balanceMessage = '';

    if (reach > 0 && target === 0 && safety === 0) {
      balanceStatus = 'reach_heavy';
      balanceMessage = 'Высокий риск: в вашем списке только вузы с экстремальным конкурсом (Reach). Настоятельно рекомендуется добавить 2-3 вуза категории Target и Safety.';
    } else if (reach === 0 && (target > 0 || safety > 0)) {
      balanceStatus = 'conservative';
      balanceMessage = 'Консервативный шорт-лист: все вузы имеют реалистичный шанс поступления. Вы можете смело добавить 1-2 амбициозных университета категории Reach (Гарвард, MIT или Кембридж).';
    } else {
      balanceStatus = 'balanced';
      balanceMessage = 'Отлично сбалансированный портфель: сочетает амбициозные цели (Reach) с надежными вариантами (Target / Safety).';
    }

    // Critical gaps calculation
    const criticalGaps: string[] = [];
    const strategicAdvice: string[] = [];

    if (profile.ielts < maxIelts) {
      const diff = (maxIelts - profile.ielts).toFixed(1);
      criticalGaps.push(`Разрыв по IELTS: максимальный порог в списке — ${maxIelts}, ваш балл — ${profile.ielts} (необходимо улучшить на +${diff})`);
    }

    if (satReqUnis.length > 0) {
      if (hasNoSat || profile.satScore === null) {
        criticalGaps.push(`Экзамен SAT строго обязателен для: ${satReqUnis.join(', ')}. Вы указали, что еще не сдавали SAT.`);
      } else if (profile.satScore < 1500) {
        criticalGaps.push(`Для вузов ${satReqUnis.join(', ')} медианный балл SAT составляет 1520-1580 (ваш балл: ${profile.satScore}). Желательна пересдача.`);
      }
    }

    if (profile.gpa < 3.85 && reach > 0) {
      criticalGaps.push(`Ваш средний балл GPA (${profile.gpa.toFixed(2)}) чуть ниже медианы для сверхселективных вузов США (3.95+). Компенсируйте это олимпиадами и глубокими эссе.`);
    }

    if (hasNeedBlind) {
      strategicAdvice.push('В вашем списке есть вузы с Need-Blind для иностранцев (MIT/Гарвард/Йель/Принстон) — финансовая помощь покроет до 100% расходов без учета платежеспособности.');
    }

    if (earliestDate.includes('15 октября')) {
      strategicAdvice.push('Ранний дедлайн 15 октября для Великобритании (Оксбридж) наступит на 2 недели раньше американского Early Action.');
    }

    return {
      totalUniversities: selectedUnis.length,
      reachCount: reach,
      targetCount: target,
      safetyCount: safety,
      balanceStatus,
      balanceMessage,
      highestIeltsRequired: maxIelts,
      highestToeflRequired: maxToefl,
      satRequirementFound: satReqUnis.length > 0,
      satRequiredUniversities: satReqUnis,
      earliestDeadline: {
        uniName: earliestUni || selectedUnis[0]?.nameRu || 'Вузы списка',
        date: earliestDate === '2026-12-31' ? '1-15 января' : earliestDate,
        type: earliestType,
      },
      needBlindFound: hasNeedBlind,
      criticalGaps,
      strategicAdvice,
    };
  }, [selectedUnis, profile, hasNoSat]);

  // Dynamic Timeline Phases specifically built for this shortlist & chances
  const roadmapPhases = useMemo<RoadmapPhase[]>(() => {
    if (selectedUnis.length === 0) return [];

    const is2026 = targetIntake === 'fall_2026';
    const year = is2026 ? '2025' : '2026';
    const nextYear = is2026 ? '2026' : '2027';

    const phases: RoadmapPhase[] = [];

    // Phase 1: Academic & Test Foundation
    const p1Tasks: RoadmapTask[] = [
      {
        id: 'task_gpa_freeze',
        title: 'Фиксация высшего среднего балла (GPA)',
        description: `Завершить текущий академический семестр с максимальными оценками (целевой GPA от ${profile.gpa >= 3.9 ? '3.9+' : '3.85+'}) по профильным предметам (математика, физика, английский).`,
        deadline: `Май – Июнь ${year}`,
        relevantUniversities: selectedUnis.map((u) => u.acronym),
        isCritical: true,
        tag: 'Академика & Тесты',
      },
    ];

    if (assessment.criticalGaps.some((g) => g.includes('IELTS'))) {
      p1Tasks.push({
        id: 'task_ielts_target',
        title: `Интенсивная подготовка и сдача IELTS (цель: ${assessment.highestIeltsRequired}+)`,
        description: `Сдать официальный тест IELTS Academic с результатом не менее ${assessment.highestIeltsRequired} (не ниже 7.0 по разделам Writing & Speaking) для удовлетворения требований всех выбранных вузов.`,
        deadline: `Июль – Август ${year}`,
        relevantUniversities: selectedUnis.filter((u) => u.requirements.minIelts >= 7.0).map((u) => u.acronym),
        isCritical: true,
        tag: 'Академика & Тесты',
      });
    } else {
      p1Tasks.push({
        id: 'task_ielts_standard',
        title: 'Подтверждение языкового сертификата (IELTS / TOEFL)',
        description: `Убедиться, что срок действия сертификата IELTS (${profile.ielts}) покрывает период до зачисления в ${nextYear} году.`,
        deadline: `Август ${year}`,
        relevantUniversities: selectedUnis.map((u) => u.acronym),
        isCritical: false,
        tag: 'Академика & Тесты',
      });
    }

    if (assessment.satRequirementFound) {
      p1Tasks.push({
        id: 'task_sat_digital',
        title: `Сдача Digital SAT для ${assessment.satRequiredUniversities.join(', ')}`,
        description: `Пройти тестирование Digital SAT (целевой балл 1520+ с фокусом на Math 790-800 для MIT и технических вузов). Зарегистрироваться на сессию College Board.`,
        deadline: `Август / Октябрь ${year}`,
        relevantUniversities: assessment.satRequiredUniversities,
        isCritical: true,
        tag: 'Академика & Тесты',
      });
    }

    phases.push({
      id: 'phase_1',
      phaseNumber: 1,
      title: 'Ликвидация академических гэпов и тесты',
      timeframe: `Май – Август ${year}`,
      badge: 'Академический спринт',
      summary: 'Достижение необходимых проходных порогов по языку и стандартизированным тестам до начала осени.',
      tasks: p1Tasks,
    });

    // Phase 2: Extracurricular Spike & Portfolio
    const p2Tasks: RoadmapTask[] = [
      {
        id: 'task_spike_project',
        title: 'Усиление флагманского проекта («Spike»)',
        description: `Завершить значимый исследовательский, инженерный или социальный проект в выбранной сфере (${profile.preferredMajor}). Оформить результаты в виде публикации, репозитория на GitHub или участия в конференции.`,
        deadline: `Июнь – Август ${year}`,
        relevantUniversities: selectedUnis.filter((u) => u.selectionCriteria.extracurricularsWeight >= 25).map((u) => u.acronym),
        isCritical: assessment.reachCount > 0,
        tag: 'Внеклассный профиль',
      },
      {
        id: 'task_summer_reading',
        title: 'Академический ридинг-лист и глубокое погружение',
        description: 'Изучить 4-6 фундаментальных монографий и ключевых научных статей преподавателей выбранных университетов для использования аргументов в эссе и интервью.',
        deadline: `Июль – Август ${year}`,
        relevantUniversities: selectedUnis.filter((u) => u.region === 'uk' || u.id === 'columbia').map((u) => u.acronym),
        isCritical: false,
        tag: 'Внеклассный профиль',
      },
    ];

    phases.push({
      id: 'phase_2',
      phaseNumber: 2,
      title: 'Проектная деятельность и профиль абитуриента',
      timeframe: `Июнь – Август ${year}`,
      badge: 'Внеклассный профиль',
      summary: 'Создание убедительного портфолио достижений, подтверждающего вашу страсть к дисциплине.',
      tasks: p2Tasks,
    });

    // Phase 3: Essays & Recommendation Letters
    const p3Tasks: RoadmapTask[] = [
      {
        id: 'task_commonapp_essay',
        title: 'Основное эссе Personal Statement (Common App / UCAS)',
        description: 'Написание и 3-4 раунда глубокой редактуры личного мотивационного эссе (до 650 слов для Common App или 4000 знаков для UCAS). Фокус на подлинной истории мышления, а не шаблонных клише.',
        deadline: `Сентябрь – Октябрь ${year}`,
        relevantUniversities: selectedUnis.map((u) => u.acronym),
        isCritical: true,
        tag: 'Эссе & Рекомендации',
      },
      {
        id: 'task_recommendations',
        title: 'Запрос официальных рекомендательных писем',
        description: 'Договориться с двумя школьными учителями (один профильный преподаватель точных наук, один гуманитарный) и классным руководителем. Предоставить им Brag Sheet с списком ваших достижений.',
        deadline: `До 25 сентября ${year}`,
        relevantUniversities: selectedUnis.map((u) => u.acronym),
        isCritical: true,
        tag: 'Эссе & Рекомендации',
      },
      {
        id: 'task_supplements_batch',
        title: `Написание дополнительных вузовских эссе (Supplements)`,
        description: `Подготовить узкоспециализированные ответы на темы «Why this college?» и эссе о ценностях для: ${selectedUnis.map((u) => u.acronym).join(', ')}.`,
        deadline: `Октябрь ${year}`,
        relevantUniversities: selectedUnis.map((u) => u.acronym),
        isCritical: true,
        tag: 'Эссе & Рекомендации',
      },
    ];

    phases.push({
      id: 'phase_3',
      phaseNumber: 3,
      title: 'Эссе, мотивация и рекомендации',
      timeframe: `Сентябрь – Октябрь ${year}`,
      badge: 'Сбор пакета',
      summary: 'Подготовка главного нарратива вашей заявки: рекомендации наставников и авторские тексты эссе.',
      tasks: p3Tasks,
    });

    // Phase 4: Early Deadlines Submission
    const p4Tasks: RoadmapTask[] = [];

    const hasOxbridge = selectedUnis.some((u) => u.id === 'oxford' || u.id === 'cambridge');
    if (hasOxbridge) {
      p4Tasks.push({
        id: 'task_ucas_oxbridge',
        title: 'Отправка заявки UCAS на Оксфорд / Кембридж',
        description: 'Финальная проверка и отправка заявки через портал UCAS строго до 18:00 по британскому времени. Регистрация на пре-тесты (TMUA, ESAT, MAT, PAT).',
        deadline: `15 октября ${year}`,
        relevantUniversities: selectedUnis.filter((u) => u.id === 'oxford' || u.id === 'cambridge').map((u) => u.acronym),
        isCritical: true,
        tag: 'Подача заявок',
      });
    }

    const hasUSAEarly = selectedUnis.some((u) => u.region === 'usa' && (u.earlyDeadline.includes('1 ноября')));
    if (hasUSAEarly) {
      p4Tasks.push({
        id: 'task_usa_early_action',
        title: 'Подача Early Action / Early Decision в США (MIT, Harvard, Yale)',
        description: 'Отправка документов раннего раунда. Процент зачисления в ранний раунд значительно выше регулярного.',
        deadline: `1 ноября ${year}`,
        relevantUniversities: selectedUnis.filter((u) => u.region === 'usa').map((u) => u.acronym),
        isCritical: true,
        tag: 'Подача заявок',
      });
    }

    phases.push({
      id: 'phase_4',
      phaseNumber: 4,
      title: 'Раунд ранней подачи (Early Submission)',
      timeframe: `Октябрь – Ноябрь ${year}`,
      badge: 'Ранний дедлайн',
      summary: 'Отправка первых заявок в Оксбридж и на программы Early Action в американские университеты.',
      tasks: p4Tasks,
    });

    // Phase 5: Regular Decision & Financial Aid
    const p5Tasks: RoadmapTask[] = [
      {
        id: 'task_regular_submission',
        title: 'Отправка заявок Regular Decision',
        description: `Финальная отправка пакетов документов в университеты регулярного раунда: ${selectedUnis.map((u) => u.nameRu).join(', ')}.`,
        deadline: `1 – 15 января ${nextYear}`,
        relevantUniversities: selectedUnis.map((u) => u.acronym),
        isCritical: true,
        tag: 'Подача заявок',
      },
    ];

    if (profile.needFinancialAid) {
      p5Tasks.push({
        id: 'task_css_profile',
        title: 'Заполнение финансовых деклараций CSS Profile / ISFAA',
        description: 'Загрузка официальных налоговых справок родителей и банковских выписок на портал IDOC для получения 100% Need-Based стипендий.',
        deadline: `15 января – 1 февраля ${nextYear}`,
        relevantUniversities: selectedUnis.filter((u) => u.financials.needBlindInternational || u.financials.fullRideAvailable).map((u) => u.acronym),
        isCritical: true,
        tag: 'Финпомощь',
      });
    }

    phases.push({
      id: 'phase_5',
      phaseNumber: 5,
      title: 'Основной раунд подачи и финансовые формы',
      timeframe: `Декабрь ${year} – Январь ${nextYear}`,
      badge: 'Регулярная подача',
      summary: 'Завершение подачи всех регулярных заявок и оформление документов на финансовую помощь.',
      tasks: p5Tasks,
    });

    // Phase 6: Interviews, Decisions & Student Visa
    const p6Tasks: RoadmapTask[] = [
      {
        id: 'task_interviews_prep',
        title: 'Прохождение интервью с выпускниками (Alumni Interview)',
        description: 'Участие в видео-собеседованиях с членами приемных комиссий и выпускниками. Обсуждение личных проектов, ценностей и академических планов.',
        deadline: `Февраль – Март ${nextYear}`,
        relevantUniversities: selectedUnis.map((u) => u.acronym),
        isCritical: false,
        tag: 'Интервью & Визы',
      },
      {
        id: 'task_ivy_day',
        title: 'Оглашение результатов и выбор лучшего оффера',
        description: 'Получение решений (Ivy Day в конце марта). Сравнение сумм финансовой помощи (Financial Aid Award Letters) и принятие финального решения.',
        deadline: `Конец марта – Апрель ${nextYear}`,
        relevantUniversities: selectedUnis.map((u) => u.acronym),
        isCritical: true,
        tag: 'Интервью & Визы',
      },
      {
        id: 'task_deposit_visa',
        title: 'Внесение депозита (College Decision Day) и виза F-1 / CAS',
        description: 'Подтверждение зачисления в выбранный вуз до 1 мая. Получение формы I-20 / номера CAS, оплата сбора SEVIS и запись на интервью в посольство.',
        deadline: `Май – Июль ${nextYear}`,
        relevantUniversities: ['Финальный вуз'],
        isCritical: true,
        tag: 'Интервью & Визы',
      },
    ];

    phases.push({
      id: 'phase_6',
      phaseNumber: 6,
      title: 'Интервью, офферы и оформление визы',
      timeframe: `Февраль – Июль ${nextYear}`,
      badge: 'Финальный этап',
      summary: 'Собеседования, оглашение зачисления, сравнение грантов и получение студенческой визы.',
      tasks: p6Tasks,
    });

    return phases;
  }, [selectedUnis, profile, hasNoSat, targetIntake, assessment]);

  // Overall Task Progress Calculation
  const allTasks = useMemo(() => roadmapPhases.flatMap((p) => p.tasks), [roadmapPhases]);
  const completedCount = allTasks.filter((t) => completedTaskIds.includes(t.id)).length;
  const progressPercent = allTasks.length > 0 ? Math.round((completedCount / allTasks.length) * 100) : 0;

  // Toggle university in roadmap
  const toggleUniInRoadmap = (uniId: string) => {
    setSelectedUniIds((prev) => {
      if (prev.includes(uniId)) {
        if (prev.length === 1) return prev; // keep at least 1
        return prev.filter((id) => id !== uniId);
      } else {
        return [...prev, uniId];
      }
    });
  };

  const handleCopyRoadmap = () => {
    if (roadmapPhases.length === 0) return;
    const textLines: string[] = [
      `ПЕРСОНАЛЬНЫЙ ROADMAP ПОСТУПЛЕНИЯ (${targetIntake === 'fall_2026' ? 'Осень 2026' : 'Осень 2027'})`,
      `Вузы в плане: ${selectedUnis.map((u) => u.nameRu).join(', ')}`,
      `Ваш профиль: GPA ${profile.gpa.toFixed(2)}, IELTS ${profile.ielts}, SAT ${hasNoSat ? 'без SAT' : profile.satScore}`,
      `Статус баланса: ${assessment.balanceMessage}`,
      '',
    ];

    for (const phase of roadmapPhases) {
      textLines.push(`=== ФАЗА ${phase.phaseNumber}: ${phase.title.toUpperCase()} (${phase.timeframe}) ===`);
      for (const t of phase.tasks) {
        const check = completedTaskIds.includes(t.id) ? '[x]' : '[ ]';
        textLines.push(`${check} ${t.title} [Срок: ${t.deadline}]`);
        textLines.push(`    ${t.description}`);
      }
      textLines.push('');
    }

    navigator.clipboard.writeText(textLines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      {/* Top Banner & Header */}
      <div className="bg-gradient-to-br from-[#FFFEFB] via-amber-50/45 to-orange-50/40 rounded-2xl border border-orange-200/80 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest font-semibold text-orange-700 mb-2 flex items-center gap-2">
              <Compass className="w-4 h-4 text-orange-600" />
              Персональный генератор стратегии
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif-display font-medium text-stone-900 tracking-tight mb-2">
              Персональный Roadmap поступления под ваш шорт-лист
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Динамический пошаговый план поступления, синхронизированный с конкретными требованиями ваших университетов, дедлайнами, академическими разрывами (GPA / IELTS / SAT) и датами подачи на 100% стипендии.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleCopyRoadmap}
              className="px-4 py-2.5 bg-white hover:bg-orange-50 text-stone-800 border border-orange-200 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5 text-orange-600" />
              {copied ? 'Скопировано!' : 'Скопировать план'}
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
            >
              <Printer className="w-3.5 h-3.5 text-amber-100" />
              Печать / Сохранить в PDF
            </button>
          </div>
        </div>

        {/* Shortlist Universities Filter Chips for Roadmap */}
        <div className="mt-8 pt-6 border-t border-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 text-xs">
            <div>
              <span className="font-semibold text-slate-700">
                Вузы, включенные в данный план ({selectedUniIds.length}):
              </span>
              <span className="text-slate-500 ml-2">
                Нажимайте для включения / исключения
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={uniSelectorQuery}
                  onChange={(e) => setUniSelectorQuery(e.target.value)}
                  placeholder="Поиск вуза..."
                  className="pl-7 pr-2.5 py-1 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400 w-44"
                />
              </div>
              <button
                onClick={() => setShowAllSelectorUnis((prev) => !prev)}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[11px] font-semibold cursor-pointer whitespace-nowrap"
              >
                {showAllSelectorUnis ? 'Свернуть' : `Все (${allUniversities.length})`}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 max-h-56 overflow-y-auto pr-1">
            {(() => {
              const q = uniSelectorQuery.trim().toLowerCase();
              const filtered = q
                ? allUniversities.filter(
                    (u) =>
                      u.name.toLowerCase().includes(q) ||
                      u.nameRu.toLowerCase().includes(q) ||
                      u.acronym.toLowerCase().includes(q)
                  )
                : showAllSelectorUnis
                ? allUniversities
                : allUniversities.filter(
                    (u, idx) =>
                      selectedUniIds.includes(u.id) ||
                      shortlistIds.includes(u.id) ||
                      idx < 15
                  );

              return filtered.map((uni) => {
                const isSelected = selectedUniIds.includes(uni.id);
                const isSaved = shortlistIds.includes(uni.id);

                return (
                  <button
                    key={uni.id}
                    onClick={() => toggleUniInRoadmap(uni.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors flex items-center gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-[#2D201B] text-white border-[#2D201B] shadow-xs'
                        : isSaved
                        ? 'bg-amber-50 text-amber-900 border-amber-200 hover:border-amber-300'
                        : 'bg-[#FFFEFB] text-stone-600 border-orange-200/80 hover:border-orange-300'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[9px] ${
                      isSelected ? 'bg-amber-400 text-[#2D201B] font-bold' : 'border border-orange-300'
                    }`}>
                      {isSelected ? '✓' : ''}
                    </span>
                    <span>{uni.nameRu}</span>
                    <span className="text-[10px] opacity-70">QS #{uni.rankQS}</span>
                  </button>
                );
              });
            })()}
          </div>
        </div>

        {/* Interactive Stats & Target Intake Tuning */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-orange-100 text-xs">
          {/* Intake year */}
          <div className="p-3 bg-teal-50/55 rounded-xl border border-teal-200/80">
            <label className="font-semibold text-stone-700 block mb-1">
              Целевой год поступления:
            </label>
            <select
              value={targetIntake}
              onChange={(e) => setTargetIntake(e.target.value as 'fall_2026' | 'fall_2027')}
              className="w-full bg-white border border-teal-200 rounded-lg p-1.5 font-medium text-stone-900 cursor-pointer"
            >
              <option value="fall_2026">Осень 2026 (Подача осенью 2025)</option>
              <option value="fall_2027">Осень 2027 (Подача осенью 2026)</option>
            </select>
          </div>

          {/* Current GPA */}
          <div className="p-3 bg-[#FFF8F0]/90 rounded-xl border border-orange-200/80">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-stone-700">Ваш средний балл GPA:</span>
              <span className="font-bold text-orange-950 tabular-nums">{profile.gpa.toFixed(2)}</span>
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
          </div>

          {/* Current IELTS */}
          <div className="p-3 bg-rose-50/55 rounded-xl border border-rose-200/80">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-stone-700">Ваш балл IELTS:</span>
              <span className="font-bold text-rose-950 tabular-nums">{profile.ielts.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="5.5"
              max="9.0"
              step="0.5"
              value={profile.ielts}
              onChange={(e) => setProfile((p) => ({ ...p, ielts: parseFloat(e.target.value) }))}
              className="w-full accent-rose-600 cursor-pointer"
            />
          </div>

          {/* SAT */}
          <div className="p-3 bg-amber-50/60 rounded-xl border border-amber-200/80">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-stone-700">Балл SAT:</span>
              <span className="font-bold text-amber-950 tabular-nums">
                {hasNoSat ? 'Не сдавал' : profile.satScore || 1400}
              </span>
            </div>
            {!hasNoSat ? (
              <input
                type="range"
                min="1100"
                max="1600"
                step="10"
                value={profile.satScore || 1400}
                onChange={(e) => setProfile((p) => ({ ...p, satScore: parseInt(e.target.value, 10) }))}
                className="w-full accent-amber-600 cursor-pointer"
              />
            ) : (
              <div className="text-[11px] text-stone-400 py-1">Планируется сдача тестов</div>
            )}
            <label className="flex items-center gap-1.5 cursor-pointer text-[11px] text-stone-600 mt-1">
              <input
                type="checkbox"
                checked={hasNoSat}
                onChange={(e) => {
                  setHasNoSat(e.target.checked);
                  if (e.target.checked) setProfile((p) => ({ ...p, satScore: null }));
                  else setProfile((p) => ({ ...p, satScore: 1460 }));
                }}
                className="rounded accent-amber-600 focus:ring-0"
              />
              Еще не сдавал
            </label>
          </div>
        </div>
      </div>

      {/* Portfolio Health & Gap Analysis Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Balance and Health Card */}
        <div className="lg:col-span-5 bg-[#FFFEFB] rounded-2xl border border-orange-200/80 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="text-xs font-semibold uppercase text-orange-700 tracking-wider mb-2">
              Баланс шансов вашего шорт-листа
            </div>

            <div className="flex items-center gap-2 mb-3">
              <span className={`px-2.5 py-0.5 rounded text-xs font-bold border ${
                assessment.balanceStatus === 'balanced'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : assessment.balanceStatus === 'reach_heavy'
                  ? 'bg-orange-50 text-orange-900 border-orange-300'
                  : 'bg-teal-50 text-teal-900 border-teal-300'
              }`}>
                {assessment.balanceStatus === 'balanced'
                  ? 'Сбалансированный портфель'
                  : assessment.balanceStatus === 'reach_heavy'
                  ? 'Высокий риск'
                  : 'Консервативный план'}
              </span>
              <span className="text-xs text-stone-500 tabular-nums">
                Всего {assessment.totalUniversities} вузов
              </span>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed mb-4">
              {assessment.balanceMessage}
            </p>

            {/* Categorization numbers */}
            <div className="grid grid-cols-3 gap-2 text-center pt-3 border-t border-orange-100">
              <div className="p-2 bg-orange-50 border border-orange-200/60 rounded-lg">
                <div className="text-lg font-bold font-serif-display text-orange-950 tabular-nums">
                  {assessment.reachCount}
                </div>
                <div className="text-[11px] text-orange-800">Reach (&lt;7%)</div>
              </div>
              <div className="p-2 bg-teal-50 border border-teal-200/60 rounded-lg">
                <div className="text-lg font-bold font-serif-display text-teal-950 tabular-nums">
                  {assessment.targetCount}
                </div>
                <div className="text-[11px] text-teal-800">Target (7-20%)</div>
              </div>
              <div className="p-2 bg-emerald-50 border border-emerald-200/60 rounded-lg">
                <div className="text-lg font-bold font-serif-display text-emerald-950 tabular-nums">
                  {assessment.safetyCount}
                </div>
                <div className="text-[11px] text-emerald-800">Safety (20%+)</div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-orange-100 text-[11px] text-stone-500 flex items-center justify-between">
            <span>Ближайший дедлайн:</span>
            <strong className="text-stone-900">{assessment.earliestDeadline.date} ({assessment.earliestDeadline.uniName})</strong>
          </div>
        </div>

        {/* Right: Critical Gaps Identified */}
        <div className="lg:col-span-7 bg-[#FFFEFB] rounded-2xl border border-orange-200/80 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="text-xs font-semibold uppercase text-rose-700 tracking-wider mb-2">
              Выявленные разрывы (Gap Analysis) и фокусы подготовки
            </div>

            {assessment.criticalGaps.length > 0 ? (
              <div className="space-y-2.5 my-3">
                {assessment.criticalGaps.map((gap, idx) => (
                  <div key={idx} className="p-3 bg-rose-50/75 border border-rose-200 rounded-xl text-xs text-rose-950 flex items-start gap-2.5 leading-relaxed">
                    <span className="font-bold text-rose-600 mt-0.5">!</span>
                    <span>{gap}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Все ваши текущие академические баллы (GPA, IELTS, SAT) полностью перекрывают минимальные пороги выбранных университетов!</span>
              </div>
            )}

            {/* Strategic Notes */}
            <div className="space-y-1.5 mt-3">
              {assessment.strategicAdvice.map((adv, idx) => (
                <div key={idx} className="text-xs text-stone-600 flex items-start gap-2">
                  <span className="text-amber-700 font-bold">💡</span>
                  <span>{adv}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Tracker */}
          <div className="mt-5 pt-3 border-t border-orange-100">
            <div className="flex items-center justify-between text-xs text-stone-600 mb-1.5">
              <span>Прогресс выполнения задач плана:</span>
              <strong className="text-stone-900 tabular-nums">
                {completedCount} из {allTasks.length} ({progressPercent}%)
              </strong>
            </div>
            <div className="w-full h-2.5 bg-orange-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Chronological Roadmap Timeline */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-serif-display font-bold text-stone-900">
            Хронологический график контрольных точек
          </h3>
          <span className="text-xs text-stone-500">
            Кликайте по задачам для отметки выполнения
          </span>
        </div>

        {roadmapPhases.map((phase) => (
          <div
            key={phase.id}
            className="bg-[#FFFEFB] rounded-2xl border border-orange-200/80 overflow-hidden shadow-xs"
          >
            {/* Phase Header */}
            <div className="p-4 sm:p-5 bg-gradient-to-r from-[#FFF8F0] via-amber-50/50 to-orange-50/40 border-b border-orange-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-600 to-amber-600 text-white font-serif-display font-bold text-xs flex items-center justify-center shrink-0">
                  {phase.phaseNumber}
                </div>
                <div>
                  <h4 className="text-base font-serif-display font-bold text-stone-900">
                    {phase.title}
                  </h4>
                  <div className="text-xs text-stone-500">
                    {phase.summary}
                  </div>
                </div>
              </div>

              <div className="text-xs font-semibold text-orange-900 bg-white px-3 py-1 rounded-lg border border-orange-200 self-start sm:self-auto tabular-nums">
                {phase.timeframe}
              </div>
            </div>

            {/* Tasks List */}
            <div className="p-4 sm:p-5 divide-y divide-slate-100 space-y-3">
              {phase.tasks.map((task) => {
                const isDone = completedTaskIds.includes(task.id);

                return (
                  <div
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className={`pt-3 first:pt-0 flex items-start gap-3.5 cursor-pointer group transition-opacity ${
                      isDone ? 'opacity-60' : 'opacity-100'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0 text-slate-400 group-hover:text-slate-700 transition-colors">
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300" />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-semibold ${isDone ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                            {task.title}
                          </span>
                          {task.isCritical && (
                            <span className="text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-1.5 py-0.2 rounded">
                              Критично
                            </span>
                          )}
                        </div>

                        <span className="text-xs font-semibold text-slate-600 tabular-nums">
                          Срок: {task.deadline}
                        </span>
                      </div>

                      <p className={`text-xs leading-relaxed ${isDone ? 'line-through text-slate-400' : 'text-slate-600'}`}>
                        {task.description}
                      </p>

                      <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-2">
                        <span>Относится к: <strong>{task.relevantUniversities.join(', ')}</strong></span>
                        <span>·</span>
                        <span>{task.tag}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
