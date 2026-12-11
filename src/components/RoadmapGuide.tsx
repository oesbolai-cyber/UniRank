import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle,
  Clock,
  Compass,
  FileText,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  Sparkles,
} from 'lucide-react';

interface RoadmapGuideProps {
  onOpenPersonalizedRoadmap?: () => void;
  onOpenEssays?: () => void;
}

export const RoadmapGuide: React.FC<RoadmapGuideProps> = ({ onOpenPersonalizedRoadmap, onOpenEssays }) => {
  const [activeStep, setActiveStep] = useState<number>(1);

  const steps = [
    {
      step: 1,
      title: '9–10 классы: Академический фундамент и «Spike»',
      period: '2-3 года до поступления',
      badge: 'Фундамент',
      summary: 'Создание безупречного среднего балла (GPA), выбор профиля и поиск вашего главного отличия (spike).',
      details: [
        'Безупречный GPA: оценки за 9, 10 и 11 классы пойдут в официальный транскрипт. Любая тройка или даже четверка снижает конкурентность в Гарвард или MIT.',
        'Развитие фокусного увлечения («Spike»): комиссии лучших вузов больше не ищут «всесторонне развитых» кандидатов, которые понемногу занимаются всем. Им нужны ярко выраженные эксперты — победители олимпиад, создатели работающих проектов или авторы исследований.',
        'Углубление в английский: чтение научной литературы, академических статей и художественных книг в оригинале для естественного набора лексики.',
      ],
      proTip: 'Начните вести портфолио проектов и олимпиад прямо сейчас. Записывайте часы, результаты и ссылки на репозитории/публикации.',
    },
    {
      step: 2,
      title: 'Лето перед выпускным: Стандартизированные тесты',
      period: 'Июнь – Август (перед 11 классом)',
      badge: 'Тестирование',
      summary: 'Сдача языковых экзаменов и подготовка к SAT/ACT до начала школьного года.',
      details: [
        'Сдача IELTS Academic или TOEFL iBT: сдавайте летом, чтобы при необходимости иметь возможность пересдать осенью без стресса. Целевой балл: IELTS от 7.5 (не менее 7.0 по секциям) или TOEFL от 105+.',
        'Подготовка к Digital SAT: повторение математических тем, отработка чтения сложных текстов (Khan Academy, официальный Bluebook). Целевой балл для топ-20 вузов: 1500+ (с математикой 780-800).',
        'Формирование шорт-листа вузов по формуле «2-4-2»: 2 вуза категории Reach (мечта: MIT, Harvard), 4 вуза Target (реалистичные: U of T, TUM, UniMelb), 2 Safety (надежные).',
      ],
      proTip: 'Если вуз придерживается политики Test-Optional, высокий SAT (1520+) всё равно даст огромное преимущество перед заявителями без тестов.',
    },
    {
      step: 3,
      title: 'Сентябрь – Октябрь: Эссе и рекомендации',
      period: 'Осень выпускного года',
      badge: 'Документы',
      summary: 'Написание персонального эссе, заполнение Common App / UCAS и запрос писем учителей.',
      details: [
        'Основное эссе Personal Statement (до 650 слов): избегайте клише про «травму, которая сделала меня сильнее». Напишите искреннюю историю о том, как вы мыслите, анализируете мир и решаете нестандартные проблемы.',
        'Дополнительные эссе вузов (Supplements): ответы на вопросы «Почему наш университет?» и «Опишите вклад в сообщество». Изучите профессоров и лаборатории конкретного вуза.',
        'Запрос рекомендаций: обратитесь к двум преподавателям ключевых предметов (один точные науки, один гуманитарный) и школьному куратору. Предоставьте им подробный документ со своими достижениями (Brag Sheet).',
      ],
      proTip: 'Никогда не используйте шаблонное эссе «подставьте название вуза». Члены комиссии за 10 секунд распознают копипаст.',
    },
    {
      step: 4,
      title: 'Ноябрь – Январь: Подача заявок и финпомощь',
      period: 'Пик приемной кампании',
      badge: 'Дедлайны',
      summary: 'Отправка документов в раунды Early Decision/Action и подача на финансовую помощь.',
      details: [
        'Дедлайн 15 октября: единый дедлайн Оксфорда, Кембриджа и медицинских программ Великобритании через систему UCAS.',
        'Дедлайн 1 ноября: Early Action (EA) и Early Decision (ED) в американские университеты. По статистике, процент зачисления в ранний раунд в 2-3 раза выше регулярного.',
        'Дедлайн 1-15 января: Regular Decision (RD) в большинство американских и европейских вузов.',
        'Заполнение финансовых форм: профиль CSS Profile и декларации доходов родителей для получения 100% Need-Based стипендий.',
      ],
      proTip: 'Помните: Early Decision (ED) имеет юридическую силу (binding) — если вас приняли, вы обязаны забрать заявки из всех остальных вузов и поступить именно туда.',
    },
    {
      step: 5,
      title: 'Февраль – Апрель: Интервью и долгожданные офферы',
      period: 'Финальный отбор',
      badge: 'Результаты',
      summary: 'Прохождение интервью с выпускниками, получение решений и сравнение пакетов помощи.',
      details: [
        'Интервью с выпускниками (Alumni Interview): непринужденная 30-45 минутная беседа. Будьте готовы рассказать о книгах, проектах и задать продуманные вопросы об опыте интервьюера.',
        'Ivy Day (конец марта): одновременное оглашение решений всеми университетами Лиги плюща (Гарвард, Йель, Принстон, Колумбия и др.).',
        'Анализ пакетов финансовой помощи: сравнение условий грантов (Cost of Attendance минус Institutional Grant). При необходимости можно подать апелляцию на пересмотр суммы помощи.',
      ],
      proTip: 'Отказ или лист ожидания (Waitlist) — это нормальная часть процесса с 3-4% шансами. Не принимайте близко к сердцу: если вы подали в 10-12 сбалансированных вузов, вы получите офферы.',
    },
    {
      step: 6,
      title: 'Май – Август: Подтверждение и получение визы',
      period: 'Перед вылетом на кампус',
      badge: 'Виза & Переезд',
      summary: 'Внесение депозита (National College Decision Day), получение визовых документов и вылет.',
      details: [
        '1 мая (College Decision Day): крайний срок внесения подтверждающего депозита за выбранный университет.',
        'Получение формы I-20 (США) или номера CAS (Великобритания): официальные сертификаты университета о праве на студенческий статус.',
        'Оплата консульского сбора и сбор документов на визу: запись на интервью в консульство США на визу F-1 или подача на британскую Student Visa.',
        'Бронирование общежития на кампусе, вакцинация и покупка авиабилетов.',
      ],
      proTip: 'Следите за дедлайнами подачи на общежитие: в европейских городах (Цюрих, Мюнхен, Лондон) спрос на комнаты огромен, бронируйте жилье в первый же день после получения оффера.',
    },
  ];

  const stepColors: Record<number, { active: string; badge: string; soft: string; num: string }> = {
    1: {
      active: 'bg-orange-600 text-white border-orange-600 shadow-xs',
      badge: 'text-orange-700',
      soft: 'bg-orange-50/75 border-orange-200 text-orange-950',
      num: 'bg-orange-600 text-white',
    },
    2: {
      active: 'bg-amber-600 text-white border-amber-600 shadow-xs',
      badge: 'text-amber-700',
      soft: 'bg-amber-50/75 border-amber-200 text-amber-950',
      num: 'bg-amber-600 text-white',
    },
    3: {
      active: 'bg-teal-700 text-white border-teal-700 shadow-xs',
      badge: 'text-teal-700',
      soft: 'bg-teal-50/75 border-teal-200 text-teal-950',
      num: 'bg-teal-700 text-white',
    },
    4: {
      active: 'bg-rose-700 text-white border-rose-700 shadow-xs',
      badge: 'text-rose-700',
      soft: 'bg-rose-50/75 border-rose-200 text-rose-950',
      num: 'bg-rose-700 text-white',
    },
    5: {
      active: 'bg-emerald-700 text-white border-emerald-700 shadow-xs',
      badge: 'text-emerald-700',
      soft: 'bg-emerald-50/75 border-emerald-200 text-emerald-950',
      num: 'bg-emerald-700 text-white',
    },
    6: {
      active: 'bg-[#2D201B] text-white border-[#2D201B] shadow-xs',
      badge: 'text-orange-800',
      soft: 'bg-[#FFF8F0] border-orange-200 text-stone-900',
      num: 'bg-[#2D201B] text-amber-300',
    },
  };

  return (
    <div className="space-y-8">
      {/* Roadmap Intro Header */}
      <div className="bg-gradient-to-br from-[#FFFEFB] via-amber-50/45 to-orange-50/40 rounded-2xl border border-orange-200/80 p-6 sm:p-8 shadow-xs">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-widest font-semibold text-orange-700 mb-2">
            Стратегия успешного абитуриента
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif-display font-medium text-stone-900 tracking-tight mb-3">
            Пошаговая дорожная карта поступления в топовые вузы мира
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            Поступление в лучшие мировые университеты — это стратегический марафон длиною в 1,5–2 года. Следуйте этому проверенному таймлайну, чтобы своевременно сдать тесты, собрать пакет документов и претендовать на 100% стипендии.
          </p>

          {onOpenPersonalizedRoadmap && (
            <div className="p-4 bg-gradient-to-r from-amber-50/90 via-orange-50/80 to-rose-50/60 border border-orange-200/90 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-orange-600 shrink-0" />
                <div className="text-xs text-stone-900">
                  <strong>Нужен план под ваши университеты и средний балл?</strong>
                  <div className="text-orange-900/80">Создайте персональный таймлайн с учетом дедлайнов вашего шорт-листа.</div>
                </div>
              </div>
              <button
                onClick={onOpenPersonalizedRoadmap}
                className="px-4 py-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-semibold rounded-lg shrink-0 cursor-pointer shadow-xs whitespace-nowrap transition-all"
              >
                Персональный Roadmap →
              </button>
            </div>
          )}
        </div>

        {/* Step navigation bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mt-8 pt-6 border-t border-orange-100">
          {steps.map((s) => {
            const palette = stepColors[s.step] || stepColors[1];
            const isActive = activeStep === s.step;
            return (
              <button
                key={s.step}
                onClick={() => setActiveStep(s.step)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  isActive
                    ? palette.active
                    : 'bg-[#FFFEFB] text-stone-700 border-orange-200/75 hover:border-orange-300 hover:bg-orange-50/40'
                }`}
              >
                <div className={`text-[11px] font-bold mb-1 ${isActive ? 'text-amber-200' : palette.badge}`}>
                  Шаг {s.step}
                </div>
                <div className="text-xs font-semibold line-clamp-1">
                  {s.badge}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Step Deep-Dive Card */}
      {(() => {
        const curr = steps.find((s) => s.step === activeStep) || steps[0];
        const palette = stepColors[curr.step] || stepColors[1];
        return (
          <div className="bg-[#FFFEFB] rounded-2xl border border-orange-200/80 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-orange-100 pb-4">
              <div>
                <span className={`text-xs font-bold uppercase tracking-widest ${palette.badge}`}>
                  Шаг {curr.step} из {steps.length} · {curr.period}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif-display font-bold text-stone-900 mt-1">
                  {curr.title}
                </h3>
              </div>
            </div>

            <p className="text-base text-stone-700 font-medium leading-relaxed">
              {curr.summary}
            </p>

            {/* Step Detail Items */}
            <div className="space-y-3.5">
              {curr.details.map((item, idx) => (
                <div key={idx} className="p-4 bg-[#FFF8F0]/80 border border-orange-200/70 rounded-xl flex items-start gap-3.5">
                  <div className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${palette.num}`}>
                    {idx + 1}
                  </div>
                  <div className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {item}
                  </div>
                </div>
              ))}
            </div>

            {/* Pro-Tip Box */}
            <div className={`p-4 border rounded-xl flex items-start gap-3 ${palette.soft}`}>
              <Lightbulb className={`w-5 h-5 shrink-0 mt-0.5 ${palette.badge}`} />
              <div className="text-xs sm:text-sm leading-relaxed flex-1">
                <strong>Инсайдерский совет:</strong> {curr.proTip}
                {curr.step === 3 && onOpenEssays && (
                  <div className="mt-2.5">
                    <button
                      onClick={onOpenEssays}
                      className="px-3.5 py-1.5 bg-teal-700 hover:bg-teal-600 text-white text-xs font-semibold rounded-lg cursor-pointer transition-colors"
                    >
                      Смотреть примеры сильных эссе и рекомендаций →
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-orange-100">
              <button
                disabled={activeStep === 1}
                onClick={() => setActiveStep((s) => Math.max(1, s - 1))}
                className="px-4 py-2 text-xs font-semibold text-stone-700 bg-[#FFF8F0] border border-orange-200/80 hover:bg-orange-50 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
              >
                ← Предыдущий шаг
              </button>

              <span className="text-xs text-stone-500 font-medium tabular-nums">
                {activeStep} из {steps.length}
              </span>

              <button
                disabled={activeStep === steps.length}
                onClick={() => setActiveStep((s) => Math.min(steps.length, s + 1))}
                className="px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-all"
              >
                Следующий шаг →
              </button>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
