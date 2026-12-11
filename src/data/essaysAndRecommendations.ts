export type EssayCategory = 'common_app' | 'ucas' | 'supplement' | 'sop';
export type RecCategory = 'stem_teacher' | 'humanities_teacher' | 'counselor' | 'research_mentor' | 'peer';

export interface EssayParagraphBreakdown {
  section: string;
  explanationRu: string;
}

export interface EssayExample {
  id: string;
  title: string;
  subtitleRu: string;
  category: EssayCategory;
  categoryLabel: string;
  targetUniversities: string[];
  studentProfile: {
    major: string;
    stats: string;
    acceptedTo: string;
  };
  prompt: string;
  wordCountLabel: string;
  fullText: string;
  keyTakeawaysRu: string[];
  paragraphBreakdowns: EssayParagraphBreakdown[];
  strongTechniques: string[];
}

export interface KeyPhraseNote {
  phrase: string;
  meaningRu: string;
}

export interface RecommendationExample {
  id: string;
  title: string;
  subtitleRu: string;
  category: RecCategory;
  categoryLabel: string;
  recommenderRole: string;
  targetUniversities: string[];
  relationshipDuration: string;
  fullText: string;
  whyItWorksRu: string[];
  keyPhrasesToNote: KeyPhraseNote[];
}

export interface BragSheetSection {
  id: string;
  titleRu: string;
  titleEn: string;
  descriptionRu: string;
  prompts: string[];
}

export interface ClicheComparison {
  area: string;
  weakExample: string;
  weakReasonRu: string;
  strongExample: string;
  strongReasonRu: string;
}

export const ESSAY_EXAMPLES: EssayExample[] = [
  {
    id: 'common-app-acoustics',
    title: 'The Quiet Architecture of a Broken Balalaika',
    subtitleRu: 'Личная история на стыке акустики, физики и семейной памяти',
    category: 'common_app',
    categoryLabel: 'Common App Personal Statement',
    targetUniversities: ['MIT', 'Stanford', 'Caltech', 'Princeton'],
    studentProfile: {
      major: 'Applied Physics & Mechanical Engineering',
      stats: 'GPA 4.0 · SAT 1560 · IELTS 8.0',
      acceptedTo: 'Stanford (REA), MIT, UC Berkeley',
    },
    prompt: 'Common App Prompt #5: Discuss an accomplishment, event, or realization that sparked a period of personal growth and a new understanding of yourself or others.',
    wordCountLabel: '618 слов',
    fullText: `The triangular spruce soundboard of my grandfather’s 1974 balalaika split down the grain the winter our apartment radiator burst. Everyone in the family assumed it was firewood; I saw an acoustic inverse problem.

At fifteen, my idea of repair was optimistic superglue. When I clamped the belly back together and plucked the steel E-string, the note died in half a second—flat, choked, and rattling like a loose radiator valve. That dead note bothered me more than the crack itself. Why did three millimeters of dried cyanoacrylate erase forty years of resonance?

To find out, I cleared off my desk, borrowed a kitchen scale, and began treating the instrument less like an heirloom and more like an oscillating membrane. I downloaded open-source FFT spectrum analyzer software onto my laptop and taped a cheap piezo contact mic beneath the bridge. For six weeks, my bedroom smelled of hide glue and cedar shavings. I mapped Chladni nodal lines by sprinkling fine semolina flour across the soundboard and driving it with a sine-wave generator hooked to an old Bluetooth speaker. At 184 Hz, the grains danced into an asymmetric butterfly—proof that my superglue seam had created a rigid boundary node right across the treble bar.

Replacing the brace meant learning patience from scratch. Modern epoxy cures in five minutes and forgives haste; traditional hot hide glue gives you forty seconds before gelling, forcing you to plan every clamp placement like a surgical sequence. The first brace I carved out of quarter-sawn pine snapped under tension. The second was two grams too heavy, muting the overtones above 900 Hz. By the fourth attempt, I wasn’t guessing—I was logging wood density, tap-tone frequencies, and humidity shifts in a dog-eared graph notebook.

When I finally strung the balalaika three months later, I expected relief. Instead, I heard a bright third harmonic bloom above the fundamental pitch—a clear, woody ring I had never noticed before the break. My grandfather, who hadn’t touched the instrument since his arthritis worsened, ran his thumb along the shaved brace and laughed: "You didn't fix my balalaika. You tuned it to the room."

He was right, in a way that went beyond acoustics. Before that winter, I treated science as a clean set of textbook equations where friction is "negligible" and beams are "ideally rigid." Scraping spruce down to 2.2 millimeters taught me that real engineering lives inside imperfections: grain runout, seasonal humidity, a stubborn knot in the wood. Later that year, when our school robotics team struggled with chassis vibration that threw off our LiDAR readings, I didn't reach for thicker aluminum brackets. I pulled out the same piezo mic, plotted the resonant peaks, and added three small rubber damping collars at the exact antinodes—cutting sensor noise by 64% without adding weight.

I still keep the semolina-stained notebook on my shelf next to my physics textbooks. Whenever a theoretical model fails in the lab—or an experiment refuses to match a neat curve—I remember that forty seconds of hot hide glue and a dead E-string. Sometimes understanding a system means refusing to glue over its fractures, and instead listening closely enough to learn why it stopped singing.`,
    keyTakeawaysRu: [
      'Мгновенный «крючок» без воды: автор начинает с конкретной детали (треснувшая дека балалайки и «мертвая нота»), а не с фразы «Я всегда любил физику с детства».',
      'Показана реальная инженерная методология (FFT-анализ, фигуры Хладни с манной крупой, пьезодатчик), но человеческим языком, понятным и гуманитарию в приемной комиссии.',
      'Соблюден мостик от личного опыта к академическому вкладу: навык из реставрации переносится в школьную команду по робототехнике и дает измеримый результат (-64% шума LiDAR).',
      'В тексте слышен живой голос 17-летнего подростка и его отношение к семье, а не сухое резюме достижений.'
    ],
    paragraphBreakdowns: [
      {
        section: 'Абзац 1–2 (Хук и постановка вопроса)',
        explanationRu: 'Вместо общего вступления — сенсорная сцена и интеллектуальное любопытство: «почему 3 мм клея убили 40 лет резонанса?»'
      },
      {
        section: 'Абзац 3–4 (Действие и интеллектуальная глубина)',
        explanationRu: 'Показан цикл проб и ошибок: неудачи с эпоксидкой, 4 попытки вырезать пружину деки, ведение лабораторного журнала. Это доказывает упорство через факты.'
      },
      {
        section: 'Абзац 5–6 (Эмоциональный пик и перенос навыка)',
        explanationRu: 'Тёплый диалог с дедушкой очеловечивает историю, а переход к задаче с LiDAR на робототехнике связывает хобби с будущей специальностью.'
      }
    ],
    strongTechniques: ['Show, Don\'t Tell', 'Интеллектуальная витальность', 'Мостик к будущей профессии', 'Отсутствие пафосных клише']
  },
  {
    id: 'common-app-archive',
    title: 'Cataloguing Silence: What 400 Cassette Tapes Taught Me About Memory',
    subtitleRu: 'Гуманитарно-исследовательское эссе на стыке нейробиологии и истории',
    category: 'common_app',
    categoryLabel: 'Common App Personal Statement',
    targetUniversities: ['Harvard', 'Yale', 'Columbia', 'Brown'],
    studentProfile: {
      major: 'Neuroscience & History of Science',
      stats: 'GPA 3.98 · SAT 1540 · IELTS 8.5',
      acceptedTo: 'Yale, Brown, Johns Hopkins',
    },
    prompt: 'Common App Prompt #1: Some students have a background, identity, interest, or talent that is so meaningful they believe their application would be incomplete without it.',
    wordCountLabel: '594 слова',
    fullText: `On Sunday afternoons, my grandmother’s living room smelled of Earl Grey tea and ferric oxide. In the bottom drawer of her oak sideboard lived 412 unlabeled cassette tapes—thirty years of family dinners, forgotten radio broadcasts, and my late grandfather’s lectures on plant genetics, slowly demagnetizing in the dry apartment heat.

When my grandmother began forgetting the names of streets she had walked for sixty years, our family panicked in small, polite ways. Everyone tried quizzing her with photo albums. When she drew a blank, the room grew tense, and she retreated into silence. Watching her pull away, I wondered if we were testing the wrong sensory channel. Photographs freeze a single frame; voices carry cadence, laughter, and the ambient hum of a kitchen.

That October, I bought a secondhand Walkman with a USB audio interface and started digitizing the drawer. At first, it was pure preservation—scrubbing 50 Hz mains hum in Audacity and naming files by rough decade. Then I noticed something extraordinary during our playback sessions. Showing my grandmother a 1989 snapshot of our summer dacha produced polite confusion. Playing four seconds of rain hitting that same tin roof—followed by my grandfather complaining about damp matches—unlocked a twenty-minute story about how they built the porch stairs.

Curious about why auditory context worked where static images failed, I dove into open-access papers on episodic memory and hippocampal pattern completion. Unlike visual recognition, which often relies on isolated semantic labels ("who is this?"), continuous acoustic scenes weave temporal cues directly into emotional prosody, bypassing damaged retrieval pathways. I didn't just want to archive my family's past; I wanted to understand how the human brain indexes time.

With permission from a local geriatric day center, I partnered with two classmates to pilot "Audio Postcards"—short, three-minute soundscapes compiled from residents' youth: tram bells from the 1970s, vinyl crackle, market chatter, and snippets of folk songs. We didn't claim to cure dementia; we simply recorded how residents responded during afternoon tea. Over twelve weeks, staff logs showed that residents who listened to personalized soundscapes spoke in sentences twice as long during subsequent conversations compared to sessions using printed flashcards alone.

Yet the moments that stayed with me never fit into a spreadsheet. One Tuesday, a retired railway dispatcher who hadn't spoken more than monosyllables all month listened to the hiss of an old steam brake, tapped two fingers sharply on his armrest, and muttered, "Platform four is always late in November." The room burst into laughter—and for the first time in weeks, he smiled because he had told the joke, not because someone was trying to cheer him up.

Growing up, I used to think the sciences and humanities lived on opposite sides of campus: neurons and synapses in one building, oral histories and old tapes in another. Digitizing 412 cassettes collapsed that wall for me. Memory isn't a hard drive storing isolated files; it is a living chorus of context, emotion, and community. As I step into university research, I want to study the cellular mechanics of recall without ever forgetting the voices waiting on the other side of the tape.`,
    keyTakeawaysRu: [
      'Очень зрелая и этичная позиция: автор честно пишет «We didn’t claim to cure dementia», избегая преувеличения («я изобрел лекарство от Альцгеймера в 16 лет» — главный красный флаг приемных комиссий).',
      'Органичный синтез эмпатии, социальной инициативы (Audio Postcards) и научной любознательности (гиппокамп, episodic memory).',
      'Показана реальная междисциплинарность (Neuroscience + Humanities), которую особенно ценят Yale, Brown и Harvard.'
    ],
    paragraphBreakdowns: [
      {
        section: 'Абзац 1–2 (Личная проблема)',
        explanationRu: 'Конкретная проблема внутри семьи (фотоальбомы вызывают стресс у бабушки) рождает нестандартную гипотезу о роли слуховой памяти.'
      },
      {
        section: 'Абзац 3–5 (Инициатива и научная база)',
        explanationRu: 'От оцифровки домашних кассет к чтению научных статей и волонтерскому проекту в центре для пожилых людей — плавная эскалация масштаба.'
      },
      {
        section: 'Абзац 6–7 (Кульминация и вывод)',
        explanationRu: 'Живая деталь с железнодорожным диспетчером и четкое формулирование академической миссии для университета.'
      }
    ],
    strongTechniques: ['Скромность и честность масштаба', 'Междисциплинарный фокус', 'Яркие сенсорные детали', 'Академическая рефлексия']
  },
  {
    id: 'ucas-cambridge-cs',
    title: 'UCAS Personal Statement: Pure Mathematics & Theoretical CS',
    subtitleRu: 'Эталонный британский Personal Statement (85%+ чистой науки и super-curriculars)',
    category: 'ucas',
    categoryLabel: 'UCAS Personal Statement (UK)',
    targetUniversities: ['Cambridge', 'Oxford', 'Imperial College London', 'Warwick'],
    studentProfile: {
      major: 'Computer Science / Mathematics & CS',
      stats: 'A-level A*A*A* · TMUA 8.1 · IELTS 8.0',
      acceptedTo: 'Cambridge (Trinity), Imperial, Warwick (MORSE)',
    },
    prompt: 'UCAS Personal Statement (~4,000 символов): Why do you want to study this course, and how have your independent academic pursuits prepared you for it?',
    wordCountLabel: '3,890 знаков (~605 слов)',
    fullText: `What draws me to Mathematics and Computer Science is not the speed of modern silicon, but the moment an apparently intractable physical problem collapses into an elegant proof. While studying graph algorithms independently last year, I encountered Dijkstra’s shortest-path algorithm and wondered why greedy local choices guarantee a global optimum only when edge weights remain non-negative. Attempting to construct counterexamples—and subsequently formalizing the Bellman-Ford relaxation invariant—convinced me that computation is, at its core, applied logic.

My fascination with formal proofs deepened while reading Eugenia Cheng’s "The Art of Logic" alongside Martin Kleppmann’s lectures on distributed systems. Initially, the two seemed worlds apart: abstract deductive reasoning versus fault-tolerant engineering. However, exploring the Byzantine Generals Problem revealed that consensus protocols are essentially mathematical theorems operating under adversarial uncertainty. To test my grasp of these mechanics, I implemented a simplified Raft consensus simulator in Python. Debugging split-brain edge cases under simulated packet loss forced me to think rigorously about state invariants, loop termination, and formal edge-case verification rather than relying on trial-and-error coding.

In school mathematics, my curiosity centers on number theory and combinatorics. Preparing for the Senior Mathematical Challenge and the National Olympiad exposed me to Olympiad-style proof writing, particularly modular arithmetic and the Pigeonhole Principle. Yet the hardest step was moving from solving short contest puzzles to reading sustained academic literature. In "Concrete Mathematics" by Graham, Knuth, and Patashnik, I spent three weeks working through generating functions to derive closed-form solutions for non-homogeneous recurrence relations. Mapping a recursive algorithmic runtime directly onto a power series transformed asymptotic notation from a mechanical rule into a predictive analytical tool.

Beyond theory, I applied algorithmic optimization to a tangible constraint in our city: public bus scheduling along congested winter routes. Using open GTFS transit feeds and Python’s NetworkX library, I modeled peak-hour transfer bottlenecks across 44 stops. Standard shortest-path routing overlooked passenger waiting variance during snowy weather, so I modified the edge-cost heuristic using empirical delay distributions from a 30-day municipal dataset. Presenting the resulting heatmaps to a local transport analyst taught me a humbling lesson about modeling: an algorithm is only as reliable as the assumptions encoded in its objective function.

To sharpen my communication of technical ideas, I founded a weekly school seminar on algorithmic problem-solving for younger students. Teaching dynamic programming to fourteen-year-olds stripped away my reliance on jargon; if I could not explain memoization using a staircase analogy before introducing recurrence tables, I did not truly understand it myself. Meanwhile, playing competitive blitz chess has trained my capacity to evaluate branching trees under strict time pressure while recognizing when heuristic pruning fails.

I am eager to pursue a rigorous UK degree because of its uncompromising focus on mathematical foundations—from discrete structures and complexity theory to formal verification. Whether probing the boundaries of P vs NP or designing provably safe distributed architectures, I look forward to the intellectual rigor of tutorial-style debate and problem sheets that challenge every assumption I bring.`,
    keyTakeawaysRu: [
      'Соблюдено золотое правило UCAS: 85–90% текста посвящено математике, алгоритмам, книгам и коду, и лишь один небольшой абзац — школьному кружку и шахматам.',
      'Книги не просто перечислены списком («Я прочитал Кнута»), а проанализированы: автор объясняет, ЧТО ИМЕННО понял из Concrete Mathematics (производящие функции и асимптотика).',
      'Идеальная зацепка для интервью в Оксбридже: тьютор может прямо на собеседовании спросить про Bellman-Ford, Raft или задачу о византийских генералах — и студент готов это защищать.'
    ],
    paragraphBreakdowns: [
      {
        section: 'Абзац 1 (Интеллектуальный вход без воды)',
        explanationRu: 'Никаких «компьютеры — наше будущее». Сразу математический вопрос: почему алгоритм Дейкстры ломается на отрицательных весах?'
      },
      {
        section: 'Абзац 2–3 (Super-Curricular: книги + код + олимпиады)',
        explanationRu: 'Симулятор алгоритма Raft на Python и разбор «Конкретной математики» показывают уровень, намного превышающий школьную программу.'
      },
      {
        section: 'Абзац 4–5 (Исследование + преподавание)',
        explanationRu: 'Анализ городских автобусных маршрутов (GTFS) показывает умение работать с реальными данными и критически оценивать модели.'
      }
    ],
    strongTechniques: ['90% фокус на предмете', 'Критический анализ прочитанных книг', 'Крючки для Оксбридж-интервью', 'Минимум лирики']
  },
  {
    id: 'ucas-oxford-ppe',
    title: 'UCAS Personal Statement: Philosophy, Politics & Economics (PPE)',
    subtitleRu: 'Аналитическое эссе для Оксфорда и LSE без общих политических лозунгов',
    category: 'ucas',
    categoryLabel: 'UCAS Personal Statement (UK)',
    targetUniversities: ['Oxford', 'LSE', 'UCL', 'Edinburgh'],
    studentProfile: {
      major: 'Politics, Philosophy and Economics (PPE)',
      stats: 'IB 43/45 · TSA Section 1: 78 · IELTS 8.5',
      acceptedTo: 'Oxford (Balliol), LSE, UCL',
    },
    prompt: 'UCAS Personal Statement (~4,000 символов): Academic readiness and critical engagement across Philosophy, Politics, and Economics.',
    wordCountLabel: '3,740 знаков (~560 слов)',
    fullText: `During our municipal debate on subsidizing suburban tram fares, two classmates used the same fiscal report to reach opposite conclusions: one called the subsidy a regressive transfer to middle-class commuters; the other called it an indispensable green investment. Watching numbers bend so effortlessly around competing definitions of fairness convinced me that neither economics nor political theory can stand alone—and drew me toward PPE.

To move beyond surface-level debate, I explored Amartya Sen’s "Development as Freedom" alongside Robert Nozick’s "Anarchy, State, and Utopia". Nozick’s entitlement theory initially appealed to me for its crisp deductive rigor: if holdings are justly acquired and transferred, redistribution looks coercive. Yet Sen’s capability approach exposed the blind spot in purely procedural justice. Formal liberty means little if structural barriers—such as lack of transit or healthcare—prevent individuals from converting resources into genuine agency. Confronting that tension taught me that economic policy always smuggles in philosophical premises about what constitutes a good life.

In economics, I became curious about how behavioral deviations challenge rational-choice models. Reading Daniel Kahneman and Richard Thaler prompted me to design an empirical Extended Essay analyzing how "green default" nudges influence electricity tariff selection among 140 local households surveyed through a neighborhood association. Rather than confirming textbook predictions outright, my data revealed an unexpected nuance: low-income respondents opted out of green defaults at three times the rate of higher-income peers, not out of climate skepticism, but due to heightened sensitivity to short-term tariff volatility. Behavioral nudges, I concluded, cannot substitute for transparent risk insurance when household budgets lack slack.

This empirical skepticism carried directly into my reading of comparative politics. Studying Steven Levitsky and Daniel Ziblatt’s "How Democracies Die" led me to ask why institutional norms erode even when constitutional text remains intact. For a regional humanities colloquium, I compared municipal budget transparency portals across three post-industrial cities. Where citizens had accessible participatory-budgeting tools, trust in local councils remained resilient despite economic stagnation; where fiscal reporting was technically "public" yet buried in unsearchable PDFs, turnout collapsed. Institutions fail not solely through dramatic coups, but through quiet administrative friction that disincentivizes civic scrutiny.

Outside formal coursework, chairing our school’s Model Parliament forced me to translate theoretical trade-offs into coalition compromises under strict time limits. Simultaneously, working part-time as a translator for a local consumer-rights clinic brought me face-to-face with the human cost of asymmetric contracts—predatory micro-lending clauses written precisely to exploit bounded rationality.

Studying PPE offers the rare interdisciplinary laboratory to examine these intersections rigorously: testing normative philosophical arguments against empirical econometrics, and grounding institutional design in human psychology. I look forward to dissecting primary texts, challenging my own priors in tutorials, and learning to ask sharper questions when numbers and values collide.`,
    keyTakeawaysRu: [
      'Блестящая связка всех трех дисциплин (Философия + Политика + Экономика) в единую нить, а не три разрозненных абзаца.',
      'Собственное микроисследование (опрос 140 домохозяйств для IB Extended Essay) показало, что автор не просто соглашается с учебниками, а находит ограничения в теории «наджа» (behavioral nudges).',
      'Позиция взвешенная и академичная: автор критически разбирает Нозика, Сена и Левицкого без политических лозунгов.'
    ],
    paragraphBreakdowns: [
      {
        section: 'Абзац 1 (Единый тезис PPE)',
        explanationRu: 'Спор о субсидиях на транспорт мгновенно показывает, почему экономику нельзя оторвать от этики и политики.'
      },
      {
        section: 'Абзац 2–3 (Философия + Экономическое исследование)',
        explanationRu: 'Столкновение Нозика и Сена, а затем собственный анализ поведения потребителей (nudge vs риск бедности).'
      },
      {
        section: 'Абзац 4–5 (Политология + Реальный опыт)',
        explanationRu: 'Сравнение муниципальных бюджетов и работа переводчиком в клинике по защите прав потребителей связывают теорию с практикой.'
      }
    ],
    strongTechniques: ['Синтез трех наук в одном тексте', 'Собственные эмпирические данные', 'Академическая нейтральность', 'Отсутствие лозунгов']
  },
  {
    id: 'us-supplements-bundle',
    title: 'US Supplemental Essays: "Why This University?" & MIT Maker Portfolio',
    subtitleRu: 'Два выигрышных коротких эссе (Stanford Intellectual Vitality + MIT Collaboration)',
    category: 'supplement',
    categoryLabel: 'US Supplemental Essays',
    targetUniversities: ['Stanford', 'MIT', 'Columbia', 'Cornell'],
    studentProfile: {
      major: 'Computer Science & Robotics / Bioengineering',
      stats: 'GPA 3.97 · SAT 1550 · TOEFL 114',
      acceptedTo: 'MIT (EA), Stanford, Cornell',
    },
    prompt: '1) Stanford: Reflect on an idea or experience that makes you genuinely excited about learning (250 words). 2) MIT: Tell us about a way you collaborated or contributed to your community (225 words).',
    wordCountLabel: '2 эссе (238 + 216 слов)',
    fullText: `--- ESSAY 1: STANFORD "INTELLECTUAL VITALITY" (238 words) ---
Last spring, a footnote in a fluid mechanics paper sent me down a three-week rabbit hole: how do desert beetles harvest drinking water from morning fog using microscopic bumps on their wings? I didn't have a scanning electron microscope, but our biology teacher let me borrow a 400x optical microscope after hours, and I began testing condensation rates on 3D-printed PLA surfaces coated with varying ratios of candle wax and hydrophilic silica gel.

Most of my early prototypes failed spectacularly—water formed stubborn sheet films instead of rolling cleanly into collection channels. Instead of abandoning the project, I emailed a graduate researcher whose paper I had cited. Expecting silence, I received a fifteen-minute reply explaining contact-angle hysteresis and suggesting I measure droplet roll-off angles on a tilted ruler.

That exchange flipped a switch in how I learn. Textbook chapters are neat because every variable behaves; real curiosity starts in the messy margin between disciplines—where polymer chemistry dictates fluid physics, and an insect’s cuticle inspires passive architecture. At Stanford, I want to keep chasing those footnotes in courses like ME 131A (Fluid Mechanics) and through undergraduate research at the Biomimetics and Dextrous Manipulation Lab, where failure isn't a wrong answer on a quiz, just data for the next surface print.

--- ESSAY 2: MIT COLLABORATION & COMMUNITY (216 words) ---
When our school’s freshman robotics cohort lost half its members by November, the problem wasn't lack of interest—it was intimidation. Upperclassmen threw around terms like "PID loops" and "CAD tolerances" while freshmen watched from the back wall holding spare wrenches.

Rather than running another formal lecture, I proposed "Broken Bot Fridays": every Friday afternoon, we intentionally sabotaged a spare drivetrain—inverting a motor polarity, slipping a belt tensioner, or introducing a typo in an autonomous script—and handed the debugging checklist exclusively to ninth graders while seniors kept their hands in their pockets.

The first session was chaotic. A team spent forty minutes debugging code before realizing the battery wasn't plugged in. Yet by week four, the laughter replaced the fear. Freshmen stopped asking seniors "Can you fix this?" and started arguing over multimeter readings on their own. Two of those ninth graders later designed the intake mechanism that took us to regional finals. Collaborating at MIT’s Edgerton Center appeals to me for the exact same reason: great engineering cultures aren't built by solo geniuses hoarding knowledge, but by teams generous enough to hand over the screwdriver.`,
    keyTakeawaysRu: [
      'Секрет идеального "Why Stanford / Why Major": названы конкретный курс (ME 131A) и реальная лаборатория (Biomimetics Lab), но только в самом конце — 80% текста посвящено живому характеру самого студента!',
      'В эссе для MIT блестяще показана культура «Mens et Manus» и лидерство через делегирование ("Broken Bot Fridays" — «спрятать руки в карманы и дать младшим ошибаться»).',
      'Короткие тексты не пытаются пересказать все резюме; каждое эссе бьет ровно в одну ценность вуза.'
    ],
    paragraphBreakdowns: [
      {
        section: 'Stanford: От сноски в статье до лаборатории',
        explanationRu: 'Вместо громких слов об «интеллектуальной жажде» — реальная сцена: восковая пропитка на 3D-принтере и письмо аспиранту.'
      },
      {
        section: 'MIT: Лидерство без эго',
        explanationRu: 'MIT ценит тех, кто делает команду сильнее. Фраза «seniors kept their hands in their pockets» — идеальная метафора наставничества.'
      }
    ],
    strongTechniques: ['Точечные детали курса/лаборатории', 'Юмор и самоирония', 'Лидерство через помощь другим', 'Высокая плотность смысла на 200 слов']
  },
  {
    id: 'sop-eth-tum',
    title: 'Statement of Purpose: ETH Zurich / TUM Robotics & Autonomous Systems',
    subtitleRu: 'Континентально-европейский академический SoP без американской лирики',
    category: 'sop',
    categoryLabel: 'Motivation Letter / SoP (Европа)',
    targetUniversities: ['ETH Zurich', 'TU Munich (TUM)', 'EPFL', 'TU Delft'],
    studentProfile: {
      major: 'M.Sc. Robotics, Systems and Control',
      stats: 'GPA 3.92/4.0 · GRE Quant 169 · IELTS 8.0',
      acceptedTo: 'ETH Zurich, TU Munich, TU Delft',
    },
    prompt: 'Statement of Purpose (1–1.5 pages): Academic background, research experience, technical alignment with research groups, and career objectives.',
    wordCountLabel: '540 слов',
    fullText: `My academic focus lies at the intersection of state estimation, sensor fusion, and motion planning for autonomous robots operating in GPS-denied environments. During my undergraduate studies in Mechatronics, building a reliable localization pipeline for an indoor quadrotor taught me that classical control laws fail rapidly when perception drifts under motion blur or low illumination. That realization shifted my coursework and research entirely toward probabilistic robotics.

During my junior year, I joined the Autonomous Systems Lab as an undergraduate researcher working on visual-inertial odometry (VIO) in feature-sparse corridors. Standard ORB-SLAM3 tracking frequently lost lock along uniform concrete walls. Under the supervision of Dr. K. Lindner, I implemented a tightly coupled factor-graph estimator in C++ integrating wheel/IMU pre-integration with line-segment features extracted via LSD. Evaluating our pipeline on the EuRoC MAV benchmark and our lab’s motion-capture arena reduced translational RMSE by 21% in rapid-yaw sequences. More importantly, profiling real-time execution on an NVIDIA Jetson Orin taught me how theoretical estimator accuracy trades off against deterministic latency budgets.

To broaden my mathematical toolkit, I completed advanced electives in Convex Optimization, Nonlinear Control, and Probabilistic Graphical Models, finishing in the top 2% of my cohort (GPA 3.92/4.0). In my bachelor thesis, I investigated Model Predictive Path Integral (MPPI) control for agile obstacle avoidance on uneven terrain, deriving GPU-parallelized rollout kernels in CUDA that maintained a 100 Hz control loop alongside an onboard LiDAR occupancy grid.

ETH Zurich’s M.Sc. in Robotics, Systems and Control aligns precisely with both my mathematical preparation and my research trajectory. Unlike generalist computer science programs, the ETH curriculum bridges deep control theory with hands-on embodied AI. In particular, the work of the Autonomous Systems Lab (ASL) under Prof. Roland Siegwart on resilient multi-sensor navigation in subterranean environments, as well as the Robotic Systems Lab’s advances in perceptive legged locomotion, directly extend the sensor-fusion problems I tackled in my thesis. I am eager to take core specialization courses such as "Probabilistic Artificial Intelligence" and "Autonomous Mobile Robots" and contribute to a semester project exploring uncertainty-aware planning in dynamic environments.

In the long term, my objective is to pursue doctoral research in resilient field robotics before leading R&D teams developing autonomous inspection systems for disaster response and infrastructure maintenance. With a strong foundation in C++, ROS 2, optimal control, and real-time embedded deployment, I am prepared for the rigorous analytical standards of ETH Zurich and excited to contribute actively to its research community.`,
    keyTakeawaysRu: [
      'Европейские вузы (ETH, EPFL, TUM, TU Delft) НЕ любят эмоциональные истории из детства. В SoP нужно начинать с исследовательской проблемы со 2-го предложения.',
      'Указаны конкретные технологии, метрики и бенчмарки (ORB-SLAM3, EuRoC MAV, -21% RMSE, 100 Hz CUDA MPPI), доказывающие готовность к серьезным нагрузкам.',
      'Названы реальные лаборатории (ASL, RSL), профессора (Prof. Roland Siegwart) и конкретные курсы из учебного плана.'
    ],
    paragraphBreakdowns: [
      {
        section: 'Абзац 1 (Исследовательский фокус)',
        explanationRu: 'Четкое определение научной ниши (sensor fusion & GPS-denied navigation) без общих слов о «любви к роботам».'
      },
      {
        section: 'Абзац 2–3 (Технические проекты и математическая база)',
        explanationRu: 'Языки (C++, CUDA, ROS 2), конкретные алгоритмы и измеримое улучшение точности.'
      },
      {
        section: 'Абзац 4–5 (Fit с программой + план)',
        explanationRu: 'Точное попадание в лаборатории и курсы ETH Zurich плюс ясный карьерный вектор (PhD -> R&D).'
      }
    ],
    strongTechniques: ['Нулевая «вода»', 'Конкретные научные бенчмарки', 'Точное знание лабораторий вуза', 'Ясный PhD/R&D вектор']
  }
];

export const RECOMMENDATION_EXAMPLES: RecommendationExample[] = [
  {
    id: 'rec-stem-physics',
    title: 'Рекомендация учителя физики / информатики (STEM)',
    subtitleRu: 'Для поступления в MIT, Caltech, Stanford, Cambridge, ETH Zurich',
    category: 'stem_teacher',
    categoryLabel: 'STEM-преподаватель',
    recommenderRole: 'AP Physics C & Olympiad Physics Teacher (14 years experience)',
    targetUniversities: ['MIT', 'Caltech', 'Stanford', 'Cambridge', 'ETH Zurich'],
    relationshipDuration: 'Преподавал 2 года + руководил олимпиадным кружком',
    fullText: `To the Admissions Committee,

In fourteen years of teaching Honors and AP Physics—including over 600 students, several of whom have gone on to MIT, Cambridge, and ETH Zurich—Artem K. stands firmly in the top 1% for intellectual independence and experimental intuition.

Most top-performing high school students excel at executing known algorithms: give them a clear formula, and they will compute the answer flawlessly. Artem consistently challenges the assumptions behind the formula. During our sophomore unit on rotational dynamics, while demonstrating a simple physical pendulum, Artem stayed after class to ask why our textbook neglected pivot rolling friction and air drag scaling at larger amplitudes. Rather than accepting a hand-wavy answer, he returned three days later with video-tracking data captured on his phone at 240 fps and a Python script fitting nonlinear damping curves to our classroom pendulum. His experimental error analysis was sharper than what I routinely see from first-year engineering undergraduates.

In the classroom, Artem elevates everyone around him without ever dominating discussions. When I paired him with a struggling lab partner during our electromagnetism module, Artem never grabbed the oscilloscope probes out of impatience; instead, he sketched equivalent circuit diagrams step by step until his partner discovered the grounding fault independently. During our school’s Olympiad prep sessions, he voluntarily compiled a 40-page set of intuitive visual hints for younger ninth graders—not giving away solutions, but showing how to draw cleaner free-body diagrams.

Is Artem flawless? Not at all—and his growth in managing perfectionism has been impressive to watch. In tenth grade, he occasionally missed minor lab-report deadlines because he spent excessive hours refining error bars on secondary measurements. When I pointed out that engineering requires shipping reliable work within time constraints, he immediately adopted structured sprint checklists and did not submit a single late assignment across all of eleventh and twelfth grade.

Artem possesses the rare combination of theoretical depth, hands-on curiosity, and genuine generosity toward peers. I recommend him with my highest, unreserved enthusiasm; he will thrive in the most demanding STEM environment you can offer.

Sincerely,
Dr. Viktor Sergeev
Senior Physics Instructor`,
    whyItWorksRu: [
      'Конкретная сравнительная калибровка («in the top 1% of 600+ students over 14 years») — это именно то, что приемные комиссии ищут в первую очередь.',
      'Сила подтверждена не прилагательными («он очень умный и любознательный»), а мини-сценой (снял маятник на 240 fps и написал скрипт на Python для оценки нелинейного затухания).',
      'Показан командный характер (не вырывал щупы осциллографа у напарника, а помог разобраться) — для MIT и Stanford это не менее важно, чем олимпиады.',
      'Включена честная «зона роста» (перфекционизм -> научился укладываться в дедлайны), что делает рекомендацию живой и правдоподобной на 100%.'
    ],
    keyPhrasesToNote: [
      {
        phrase: '"stands firmly in the top 1% for intellectual independence"',
        meaningRu: 'Сравнительный бенчмарк на базе сотен учеников за 14 лет преподавания — задает объективный масштаб.'
      },
      {
        phrase: '"returned three days later with video-tracking data captured at 240 fps"',
        meaningRu: 'Конкретный факт-анекдот, доказывающий самостоятельную исследовательскую страсть.'
      },
      {
        phrase: '"never grabbed the oscilloscope probes out of impatience"',
        meaningRu: 'Живая деталь, подтверждающая эмоциональный интеллект и умение работать в лаборатории с людьми.'
      }
    ]
  },
  {
    id: 'rec-humanities-history',
    title: 'Рекомендация учителя истории / литературы (Humanities)',
    subtitleRu: 'Важнейшее «второе письмо» даже для технарей, подающих в США (Yale, Harvard, Princeton)',
    category: 'humanities_teacher',
    categoryLabel: 'Гуманитарный преподаватель',
    recommenderRole: 'IB History HL & Seminar Literature Teacher (11 years experience)',
    targetUniversities: ['Harvard', 'Yale', 'Princeton', 'Columbia', 'Oxford'],
    relationshipDuration: 'Преподавал 2 года (History & Academic Writing)',
    fullText: `Dear Admissions Officers,

As a humanities teacher, I am occasionally wary when prospective engineering or economics applicants enroll in my senior seminar solely to check a rigor box. Sofia M. proved the exact opposite: she treated historical inquiry with the same intellectual seriousness and precision she brings to mathematics, becoming one of the finest analytical writers I have taught in eleven years.

What distinguishes Sofia is her reluctance to accept neat historical binaries. During our unit on late-19th-century industrialization, class consensus quickly split between celebrating technological efficiency and condemning urban labor conditions. Sofia dug into digitized municipal railway tariffs and local newspaper editorials from the era to write a striking paper arguing that rural grain-storage failures—not factory wages alone—drove seasonal migration patterns. In seminar debates, she listens with unusual focus; twice I watched her pause, acknowledge a peer’s primary-source counterexample, and revise her own thesis mid-discussion. That intellectual honesty—caring more about getting closer to the truth than winning an argument—is exceedingly rare at seventeen.

Sofia’s writing mirrors her mind: spare, lucid, and allergic to filler. Early in eleventh grade, her essays occasionally read too clinically, resembling technical memos rather than persuasive prose. When I challenged her to bring human voice back into her historiography, she interviewed two retired textile archivists in our city and wove their firsthand memories seamlessly into her quantitative analysis, producing the strongest Extended Research paper in her graduating class of 110 students.

Beyond academics, Sofia quietly anchors classroom culture. Whenever international transfer students hesitated to speak up during fast-paced Socratic seminars, Sofia made a habit of referencing their earlier comments by name to draw them back into the conversation.

Sofia will not merely succeed in rigorous university seminars—she will sharpen the thinking of everyone seated around the table. She earns my strongest recommendation.

Warm regards,
Elena Voronova
Chair of Humanities`,
    whyItWorksRu: [
      'Многие абитуриенты из СНГ совершают ошибку, отправляя в США 2 письма от математика и физика. Гарвард, MIT и Принстон часто требуют или настоятельно советуют 1 STEM + 1 Humanities письмо, чтобы увидеть, умеет ли кандидат мыслить, писать и дискутировать.',
      'Показана способность менять точку зрения под давлением фактов в дискуссии («intellectual honesty») — качество №1 на гуманитарных и междисциплинарных программах.',
      'Упоминание эволюции стиля письма (от сухого технического отчета к сильному историческому эссе) показывает обучаемость.'
    ],
    keyPhrasesToNote: [
      {
        phrase: '"reluctance to accept neat historical binaries"',
        meaningRu: 'Сразу показывает зрелость мышления и отказ от шаблонных суждений.'
      },
      {
        phrase: '"revise her own thesis mid-discussion"',
        meaningRu: 'Очень ценное для Оксбриджа и Лиги плюща качество: готовность учиться и адаптировать аргумент.'
      },
      {
        phrase: '"Strongest Extended Research paper in her graduating class of 110 students"',
        meaningRu: 'Точный количественный рейтинг внутри выпуска.'
      }
    ]
  },
  {
    id: 'rec-counselor',
    title: 'Рекомендация School Counselor (Школьного куратора)',
    subtitleRu: 'Контекст школы, академическая сложность нагрузки и целостный портрет личности',
    category: 'counselor',
    categoryLabel: 'School Counselor',
    recommenderRole: 'Academic Advisor / Vice Principal for Senior School',
    targetUniversities: ['Harvard', 'Stanford', 'Penn', 'Columbia', 'UChicago'],
    relationshipDuration: 'Курировала обучение в 9–11 (или 10–12) классах',
    fullText: `To Whom It May Concern,

I am pleased to provide my highest recommendation for Timur A., one of the most resilient and community-minded students in our graduating class of 185 seniors at Lyceum #14.

To evaluate Timur’s academic record fairly, it helps to understand our school’s context. As a public STEM lyceum, our grading scale is notoriously rigorous—only 4% of seniors maintain an average above 4.85/5.0—and we do not offer official AP or IB tracks. Within this ceiling, Timur pursued the single most demanding course load available: advanced tracks in Mathematics, Physics, and Computer Science while independently preparing for national Olympiad qualifiers and taking two university-level MOOCs on linear algebra. Notably, he maintained a flawless 5.0 average despite spending ten hours each week helping care for his younger sibling after his mother’s hospital rotation schedule changed during tenth grade.

While teachers rightly praise Timur’s analytical gift, his defining legacy at Lyceum #14 is institutional. Recognizing that students from non-specialized neighborhood schools lacked access to Olympiad math coaching, Timur partnered with our school administration to launch an open Saturday problem-solving circle. Navigating school bureaucracy wasn’t glamorous—he drafted safety forms, secured weekend classroom keys, and recruited three senior peers as volunteer mentors. Within two semesters, attendance grew from 9 to 48 middle-school students across four local schools, and three participants placed at the regional math contest for the first time.

Timur operates without fanfare. He is equally likely to stay late troubleshooting the auditorium sound system before a school concert as he is to debate algorithmic complexity in the corridor. He leaves our school stronger and kinder than he found it, and I recommend him to your incoming class without hesitation.

Respectfully,
Irina Petrova
Deputy Principal & Academic Counselor`,
    whyItWorksRu: [
      'Главная задача Counselor Recommendation — объяснить КОНТЕКСТ школы (почему 4.85/5.0 — это топ-4% выпуска, и почему в школе нет AP/IB). Без этого приемная комиссия США не сможет правильно оценить транскрипт!',
      'Описаны семейные обстоятельства (помощь с младшим братом/сестрой) корректно и с гордостью, без попытки выжать жалость — это резко повышает вес достижений студента.',
      'Инициатива показана через реальные организационные шаги («drafted safety forms, secured classroom keys»), а не просто красивое название клуба.'
    ],
    keyPhrasesToNote: [
      {
        phrase: '"only 4% of seniors maintain an average above 4.85/5.0"',
        meaningRu: 'Калибровка строгости оценок школы (Grade Deflation Context) — критически важна для стран СНГ.'
      },
      {
        phrase: '"pursued the single most demanding course load available"',
        meaningRu: 'Подтверждение статуса "Most Demanding Curriculum" в School Report.'
      },
      {
        phrase: '"drafted safety forms, secured weekend classroom keys"',
        meaningRu: 'Приземленные бытовые детали доказывают, что проект настоящий, а не "липовый клуб ради строчки в Common App".'
      }
    ]
  },
  {
    id: 'rec-research-mentor',
    title: 'Рекомендация научного руководителя (Research / Lab Mentor)',
    subtitleRu: 'Дополнительное (Optional) письмо для исследовательских треков и PhD/Master/Bachelor с проектом',
    category: 'research_mentor',
    categoryLabel: 'Научный руководитель',
    recommenderRole: 'Associate Professor / Research Lab Lead (Computational Biology)',
    targetUniversities: ['MIT', 'Johns Hopkins', 'ETH Zurich', 'Stanford', 'Caltech'],
    relationshipDuration: '8 месяцев научной стажировки в лаборатории',
    fullText: `Dear Selection Committee,

I typically hesitate before welcoming high school students into our university bioinformatics group, as training often consumes more senior researcher bandwidth than it produces. Daria V., who spent eight months working under my supervision on protein-ligand binding affinity benchmarks, was a remarkable exception.

Daria approached me after reading two of our lab’s preprints, arriving at our introductory meeting not with vague enthusiasm, but with three specific questions about why our graph neural network underperformed on flexible macrocyclic peptides. I assigned her a scoped baseline task: cleaning a noisy subset of 1,800 experimental assays from ChEMBL and auditing duplicate structural records. Where most newcomers lose focus on unglamorous data hygiene, Daria wrote automated RDKit validation scripts that uncovered a subtle stereochemistry mismatch affecting 7% of our validation split—an issue even my second-year master’s students had overlooked.

Earned trust quickly led to deeper responsibility. Over the winter, Daria co-implemented cross-validation pipelines in PyTorch Geometric and contributed directly to the ablation table of a workshop manuscript currently under peer review. She took critical code reviews gracefully, regularly asking why a vectorization pattern improved memory throughput rather than blindly pasting fixes.

In short, Daria already thinks and works like a disciplined junior researcher. She balances healthy skepticism toward messy empirical data with persistence when experiments fail. I recommend her most enthusiastically for your undergraduate research community.

Sincerely,
Prof. Alexei Smirnov, Ph.D.
Head of Computational Structural Biology Group`,
    whyItWorksRu: [
      'Отсекает главный скепсис комиссий к «школьным публикациям»: ментор прямо объясняет, КАК ИМЕННО студентка попала в лабораторию (задала 3 конкретных вопроса по препринту) и какую реальную работу сделала.',
      'Описана настоящая негламурная рутина науки (чистка данных ChEMBL, поиск ошибки стереохимии в 7% валидации) — это звучит в 10 раз убедительнее фраз «она возглавила нашу лабораторию».',
      'Идеальное дополнительное письмо (Other Recommender в Common App) для вузов вроде MIT, Caltech, JHU и европейских технических вузов.'
    ],
    keyPhrasesToNote: [
      {
        phrase: '"arriving with three specific questions about why our GNN underperformed"',
        meaningRu: 'Доказывает инициативу самой школьницы, а не «связи родителей».'
      },
      {
        phrase: '"uncovered a subtle stereochemistry mismatch affecting 7% of our split"',
        meaningRu: 'Конкретный измеримый научный вклад на уровне студента вуза.'
      }
    ]
  },
  {
    id: 'rec-peer-dartmouth',
    title: 'Peer Recommendation (Рекомендация от друга / одноклассника)',
    subtitleRu: 'Уникальный формат, который требует Dartmouth (и принимают некоторые топ-вузы США)',
    category: 'peer',
    categoryLabel: 'Peer Recommendation',
    recommenderRole: 'Classmate & Debate Partner (Peer Recommender)',
    targetUniversities: ['Dartmouth', 'Davidson', 'Некоторые LAC в США'],
    relationshipDuration: 'Близкие друзья и партнеры по дебатам 5 лет',
    fullText: `Dear Dartmouth Admissions Team,

Everyone who knows Leo expects him to be the person building an automated weather balloon at midnight. What surprises people is that he is also the first person in our friend group to notice when someone is quietly burning out—and the only one who responds by showing up at their door with hot dumplings and zero unsolicited advice.

I met Leo five years ago during a miserable rain-soaked regional debate tournament where I completely froze during my rebuttal speech. While our team captain launched into a critique of my timing, Leo walked over, handed me his dry hoodie, and spent twenty minutes debating completely absurd topics—like whether pigeons secretly run municipal transit—until I stopped shaking. Since then, whether we are cramming for chemistry finals or running our school radio club, Leo has been the emotional ballast of our group.

He has a contagious, slightly eccentric curiosity. On a four-hour train ride last summer, he convinced our entire compartment to estimate how many piano tuners exist in Berlin using only back-of-the-envelope Fermi calculations, turning boredom into a loud argument involving three strangers across the aisle. Yet he never makes people feel small for getting an answer wrong; he treats every mistake as an invitation to think together.

College is full of brilliant minds, but you only want to share a dorm hallway at 2 a.m. with someone who makes curiosity feel welcoming and kindness feel effortless. That person is Leo.

Best,
Mila K. (Classmate and Debate Partner)`,
    whyItWorksRu: [
      'Peer Recommendation НЕ должна повторять список олимпиад из резюме (для этого есть учителя!). Она должна показать, каково с этим человеком дружить, спорить и жить в одном общежитии в 2 часа ночи.',
      'Тёплые, запоминающиеся живые сцены (оценка Ферми в поезде, горячие пельмени вместо непрошеных советов) раскрывают человеческую сторону кандидата.',
      'Написано живым подростковым голосом, а не «вылизанным корпоративным канцеляритом».'
    ],
    keyPhrasesToNote: [
      {
        phrase: '"show up with hot dumplings and zero unsolicited advice"',
        meaningRu: 'Маленькая живая деталь, которая моментально создает симпатию к человеку.'
      },
      {
        phrase: '"someone you want to share a dorm hallway at 2 a.m. with"',
        meaningRu: 'Прямой ответ на главный вопрос Peer Rec: каким соседом по кампусу будет этот студент.'
      }
    ]
  }
];

export const BRAG_SHEET_SECTIONS: BragSheetSection[] = [
  {
    id: 'brag-academics',
    titleRu: '1. Конкретные эпизоды на уроках этого учителя',
    titleEn: 'In-Class Academic Moments',
    descriptionRu: 'Учителя преподают десяткам классов и часто забывают яркие эпизоды прошлых лет. Напомните им 2–3 конкретных момента именно на ИХ уроке.',
    prompts: [
      'Какую самую сложную задачу, проект или эссе я выполнил в вашем курсе? В чем была нестандартность подхода?',
      'Был ли случай, когда я остался после урока задать вопрос, предложил альтернативное решение у доски или исправил свою ошибку?',
      'Как изменился мой уровень с начала года до сегодняшнего дня (динамика роста)?'
    ]
  },
  {
    id: 'brag-character',
    titleRu: '2. Работа в команде и вклад в атмосферу класса',
    titleEn: 'Collaboration & Classroom Character',
    descriptionRu: 'Вузы Лиги плюща и MIT оценивают не только ум, но и то, каково однокурсникам работать с вами в лаборатории и на семинарах.',
    prompts: [
      'Как я помогал одноклассникам (подготовка к контрольным, объяснение тем, работа в лабораторной паре)?',
      'Как я реагировал на конструктивную критику или неудачную оценку?'
    ]
  },
  {
    id: 'brag-context',
    titleRu: '3. Контекст и внеучебный масштаб (для Counselor)',
    titleEn: 'School Context & Extracurricular Impact',
    descriptionRu: 'Школьному куратору нужно знать ваше место в контексте школы и любые внешние обстоятельства, которые делали учебу сложнее.',
    prompts: [
      'Топ-3 моих главных достижения вне школы с цифрами (например: «создал кружок для 45 учеников», «опубликовал код на GitHub с 300 пользователями»).',
      'Есть ли семейные, финансовые или школьные ограничения (отсутствие AP/IB, строгая шкала оценок), которые важно пояснить комиссии?',
      'На какие 1–2 специальности я подаю и какие 3 слова должны описывать меня после прочтения письма?'
    ]
  }
];

export const CLICHE_COMPARISONS: ClicheComparison[] = [
  {
    area: 'Вступление в Common App Essay',
    weakExample: '"Ever since I was a child, I have always been fascinated by how computers work and dreamed of changing the world with AI."',
    weakReasonRu: 'Общие слова без единого факта («с детства мечтал изменить мир»). Это написано в 40% слабых эссе.',
    strongExample: '"When our school’s library scanner misread Cyrillic barcodes as random punctuation, it took me four hours of hex dumps to realize the bug was older than I was."',
    strongReasonRu: 'Мгновенная конкретная ситуация, живая интрига и доказательство технического любопытства с первого предложения.'
  },
  {
    area: 'Спортивное / преодоленческое клише',
    weakExample: '"Breaking my ankle before the regional championship was the hardest moment of my life, teaching me that failure makes us stronger and to never give up."',
    weakReasonRu: 'Самый заезженный сюжет в мире («травма -> упорство -> победа/урок»). Комиссии читают тысячи таких эссе в неделю.',
    strongExample: '"Six weeks on crutches turned me from our team’s fastest wing into its involuntary statistician—logging opponent pass angles from the bleachers with a clipboard."',
    strongReasonRu: 'Смещает фокус с банального «никогда не сдавайся» на реальное изменение мышления и аналитический взгляд.'
  },
  {
    area: 'UCAS Personal Statement (UK)',
    weakExample: '"I want to study Economics at Oxford because it is a prestigious university in a beautiful city and economics governs every aspect of modern life."',
    weakReasonRu: 'В UCAS нельзя хвалить конкретный вуз (заявление идет сразу в 5 вузов) и писать пустые комплименты науке.',
    strongExample: '"Reading Banerjee and Duflo’s Poor Economics led me to question why micro-credit uptake dropped in rural regions; to test credit-risk framing, I modeled..."',
    strongReasonRu: 'Сразу погружает в экономическую литературу, исследовательский вопрос и конкретный академический анализ.'
  },
  {
    area: 'Рекомендательное письмо учителя',
    weakExample: '"Ivan is a very intelligent, hardworking, polite, and punctual student who always gets A grades and participates actively in class."',
    weakReasonRu: 'Сплошные общие прилагательные («умный, вежливый, старательный») без доказательств и без сравнения с другими учениками.',
    strongExample: '"Among 450 physics students I have taught over 10 years, Ivan is one of two who independently derived the damping correction after our pendulum lab."',
    strongReasonRu: 'Точный статистический ориентир (2 из 450 за 10 лет) + реальный случай, который невозможно выдумать.'
  }
];
