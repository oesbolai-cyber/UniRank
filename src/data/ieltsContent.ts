import {
  WritingPromptItem,
  SpeakingTopicItem,
  ReadingPassageDrill,
  ListeningDrill,
  VocabularyCluster,
  GrammarBlueprintItem,
  BlitzChallengeItem,
} from '../types/ielts';

export const WRITING_PROMPTS: WritingPromptItem[] = [
  {
    id: 'w-free-uni',
    type: 'task2',
    category: 'Discussion + Opinion',
    title: 'Task 2 · Бесплатное высшее образование',
    prompt:
      'Some people argue that university education should be completely free for all students, while others believe that students should bear the financial burden themselves. Discuss both views and give your own opinion.',
    recommendedMinutes: 40,
    structureChecklist: [
      'Introduction: парафраз темы + явная личная позиция',
      'Body 1: аргумент за бесплатное обучение (социальная мобильность, экономика)',
      'Body 2: аргумент за платное обучение (нагрузка на бюджет, качество)',
      'Conclusion: взвешенный синтез (например, гранты + льготные кредиты)',
    ],
    keyVocab: ['tertiary education', 'socio-economic mobility', 'state coffers', 'income-contingent'],
    sampleBand65:
      'In modern society, higher education plays a very big role. Some people think universities should be totally free for everyone because poor students also want to study. If education is free, all people have equal chances. However, other people say students must pay because universities need money for laboratories, professors and buildings. In my opinion, I believe government should give free education to talented students, but rich students can pay their tuition fees.',
    sampleBand80:
      'Whether tertiary education should be fully subsidised by the state or financed by students remains a fiercely contested debate. Proponents of universal free education assert that state funding eliminates socio-economic barriers, fostering social mobility and empowering underprivileged scholars. Furthermore, an educated workforce serves as a catalyst for innovation and economic resilience, yielding societal benefits that far outweigh the initial budgetary allocation. Conversely, opponents argue that unconstrained public funding places an unsustainable strain on state coffers, potentially compromising pedagogical quality. They maintain that students, as direct beneficiaries of elevated earning potential, should make a commensurate contribution. On balance, I contend that a hybrid model—combining income-contingent loans with need-blind scholarships—strikes the most equitable compromise.',
  },
  {
    id: 'w-ai-workplace',
    type: 'task2',
    category: 'Advantages / Disadvantages',
    title: 'Task 2 · Искусственный интеллект и рынок труда',
    prompt:
      'In recent years, artificial intelligence and automation have increasingly transformed the global workplace. Do the advantages of this trend outweigh its disadvantages?',
    recommendedMinutes: 40,
    structureChecklist: [
      'Introduction: контекст + четкий вердикт (перевешивают плюсы или минусы)',
      'Body 1: риски и вытеснение рутинных профессий (с оговоркой)',
      'Body 2: более весомые плюсы — производительность, медицина, новые отрасли',
      'Conclusion: подтверждение позиции + необходимость переквалификации',
    ],
    keyVocab: ['cognitive augmentation', 'routine labour displacement', 'reskilling initiatives', 'eclipse'],
    sampleBand65:
      'Nowadays, artificial intelligence is developing very fast in many countries. Many companies use robots and software instead of human workers. On the one hand, AI makes work faster and helps doctors and engineers. On the other hand, many people lose their jobs and cannot feed their families. Overall, I think advantages are bigger because technology always moves forward.',
    sampleBand80:
      'The inexorable integration of artificial intelligence into the contemporary workplace has precipitated profound economic transformations. While legitimate concerns exist regarding the displacement of routine labour, I firmly believe that the long-term advantages of enhanced productivity, precision medical diagnostics, and cognitive augmentation significantly eclipse the attendant disruptions. Crucially, historical precedent demonstrates that technological revolutions invariably generate novel industries, provided governments implement robust reskilling initiatives.',
  },
  {
    id: 'w-urban-housing',
    type: 'task2',
    category: 'Problem / Solution',
    title: 'Task 2 · Урбанизация и доступность жилья',
    prompt:
      'In many major cities around the world, housing has become increasingly unaffordable for young professionals and families. What are the primary causes of this problem, and what measures can governments take to address it?',
    recommendedMinutes: 40,
    structureChecklist: [
      'Introduction: перефразирование проблемы + анонс причин и решений',
      'Body 1 (Causes): урбанизация, спекулятивные инвестиции, жесткое зонирование',
      'Body 2 (Solutions): налог на пустующее жилье, развитие пригородов и транспорта',
      'Conclusion: резюме связки "причина → системное решение"',
    ],
    keyVocab: ['speculative investment', 'urban sprawl', 'zoning regulations', 'subsidised housing'],
    sampleBand65:
      'Today in big cities like London or New York, houses and apartments are very expensive for young people. One main reason is that many people move from villages to cities for jobs. Also, rich investors buy flats only to make profit. To solve this problem, the government should build more cheap houses and improve public transport to suburbs.',
    sampleBand80:
      'Escalating property prices in metropolitan hubs have rendered homeownership an elusive prospect for younger demographics. This affordability crisis stems predominantly from rapid rural-to-urban migration coupled with speculative real estate investment, which treats residential units as financial assets rather than shelter. To alleviate this pressure, municipal authorities should levy punitive taxes on vacant investment properties while simultaneously relaxing restrictive zoning laws to permit high-density, transit-oriented development.',
  },
  {
    id: 'w-remote-work',
    type: 'task2',
    category: 'Opinion (Agree / Disagree)',
    title: 'Task 2 · Удаленная работа и корпоративная культура',
    prompt:
      'Some employers argue that working remotely reduces team cohesion and innovation, and therefore all employees should return to physical offices. To what extent do you agree or disagree?',
    recommendedMinutes: 40,
    structureChecklist: [
      'Introduction: четкая степень согласия (partially agree / strongly disagree)',
      'Body 1: признание роли очного общения для креативного брейншторма и менторства',
      'Body 2: почему обязательный офис устарел (гибкость, глобальный найм, концентрация)',
      'Conclusion: защита гибридного формата как оптимальной модели',
    ],
    keyVocab: ['spontaneous collaboration', 'autonomous workflow', 'hybrid paradigm', 'talent retention'],
    sampleBand65:
      'Many bosses want workers to come back to the office because they think remote work destroys teamwork. I partly disagree with this idea. Of course, sitting together in one room helps young workers learn faster. However, working from home saves commuting time and makes people happier. Therefore, hybrid work is better than full office.',
    sampleBand80:
      'While certain corporate leaders advocate for a wholesale return to physical offices to safeguard team cohesion, I contend that mandating full-time on-site attendance is both counterproductive and anachronistic. Granted, spontaneous hallway interactions can spark serendipitous innovation and facilitate the onboarding of junior staff. Nevertheless, empirical productivity data indicate that autonomous remote arrangements curb burnout, eliminate exhausting commutes, and widen the talent pool across geographical boundaries. Consequently, a structured hybrid model captures the strengths of both environments.',
  },
  {
    id: 'w-science-vs-arts',
    type: 'task2',
    category: 'Two-Part Question',
    title: 'Task 2 · Финансирование фундаментальной науки и искусства',
    prompt:
      'Some governments prioritize funding scientific research and STEM disciplines over the arts and humanities. Why does this occur, and is this a positive or negative development?',
    recommendedMinutes: 40,
    structureChecklist: [
      'Introduction: ответ на оба вопроса в тезисной форме',
      'Body 1 (Why): измеримый экономический возврат, глобальная конкуренция в технологиях',
      'Body 2 (Evaluation): перекос обедняет критическое мышление и культурную идентичность',
      'Conclusion: необходимость сбалансированного финансирования',
    ],
    keyVocab: ['tangible economic return', 'technological sovereignty', 'cultural erosion', 'interdisciplinary'],
    sampleBand65:
      'Governments often give more money to science and technology than to art and literature. This happens because science creates new inventions, jobs, and helps the economy grow fast. However, I think ignoring arts is negative because music, history, and painting teach empathy and creativity. Both areas are important for a balanced society.',
    sampleBand80:
      'State budgets frequently skew toward STEM research at the expense of the humanities because technological breakthroughs deliver measurable GDP growth and national competitiveness. While prioritizing medical and engineering innovation is pragmatically understandable, sidelining the arts represents a shortsighted policy. Without literature, philosophy, and visual culture, societies risk forfeiting ethical reflection and creative dissent—qualities indispensable for steering scientific progress responsibly.',
  },
  {
    id: 'w-task1-line',
    type: 'task1',
    category: 'Line Graph · Trends',
    title: 'Task 1 · Динамика иностранных студентов (2012–2024)',
    prompt:
      'The line chart illustrates the percentage of international students admitted to four world-leading research universities (Oxford, MIT, ETH Zurich, and NUS) between 2012 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    recommendedMinutes: 20,
    structureChecklist: [
      'Introduction: перефразирование условия (depicts / illustrates)',
      'Overview: 2 общих тренда БЕЗ конкретных цифр',
      'Body 1: лидеры роста (Oxford, MIT) с точными процентами',
      'Body 2: умеренная и стабильная динамика (ETH Zurich, NUS) + сравнение',
    ],
    keyVocab: ['upward trajectory', 'dramatic escalation', 'remained relatively stable', 'outstripped'],
    sampleBand65:
      'The line graph gives information about the percentage of foreign students in four universities from 2012 to 2024. In Oxford, the percentage was 20% in 2012 and went up to 38% in 2024. In MIT, it started at 25% and increased to 35%. Overall, all universities had more international students in 2024 than in 2012.',
    sampleBand80:
      'The line chart depicts the proportion of international admissions across four premier research institutions over a 12-year period from 2012 to 2024. Overall, all four universities witnessed an upward trajectory in overseas enrolment, with Oxford exhibiting the most dramatic escalation, while ETH Zurich demonstrated the most consistent moderate growth throughout the period. Specifically, Oxford climbed sharply from 20% in 2012 to 38% by 2024, overtaking MIT, which rose steadily from 25% to 35%.',
  },
  {
    id: 'w-task1-bar',
    type: 'task1',
    category: 'Bar Chart · Comparison',
    title: 'Task 1 · Распределение бюджетов на исследования в 5 странах',
    prompt:
      'The bar chart compares government expenditure on renewable energy, healthcare AI, and space exploration as a percentage of total R&D budgets across five countries in 2023. Summarise the main features and make comparisons where relevant.',
    recommendedMinutes: 20,
    structureChecklist: [
      'Introduction: что, где и за какой год сравнивается',
      'Overview: доминирующий сектор в целом + контраст между странами',
      'Body 1: страны с фокусом на зеленую энергетику и ИИ',
      'Body 2: космические расходы и сравнительные пропорции (twice as much as...)',
    ],
    keyVocab: ['accounted for', 'disproportionately allocated', 'by contrast', 'a negligible fraction'],
    sampleBand65:
      'The bar chart shows how five countries spent their R&D budget on renewable energy, healthcare AI, and space in 2023. Germany spent the most on renewable energy at 48%, while the USA spent 42% on space exploration. Healthcare AI was around 25% to 35% in most countries. Overall, spending priorities were very different between the five nations.',
    sampleBand80:
      'The bar chart delineates the proportional allocation of national R&D funding across three strategic sectors—renewable energy, healthcare AI, and space exploration—in five economies in 2023. Overall, clean energy commanded the largest share in European nations, whereas space research dominated North American expenditure. Notably, Germany directed nearly half (48%) of its budget toward renewables, more than double its allocation for space exploration.',
  },
  {
    id: 'w-task1-process',
    type: 'task1',
    category: 'Process Diagram · Passive Voice',
    title: 'Task 1 · Цикл переработки пластика в строительные блоки',
    prompt:
      'The diagram illustrates the stages involved in recycling post-consumer plastic waste into modular eco-bricks for urban construction. Summarise the process clearly, highlighting every stage in logical sequence.',
    recommendedMinutes: 20,
    structureChecklist: [
      'Introduction: парафраз диаграммы (depicts the sequential stages...)',
      'Overview: количество этапов, начало (сбор) и финал (готовые блоки)',
      'Body 1: этапы 1–4 (сортировка, очистка, измельчение) в Passive Voice',
      'Body 2: этапы 5–7 (термообработка, прессование, охлаждение и отгрузка)',
    ],
    keyVocab: ['subsequently', 'is shredded into', 'undergoes thermal compression', 'culminating in'],
    sampleBand65:
      'The diagram shows how old plastic is recycled into eco-bricks. First, people collect plastic bottles and bring them to a factory. Then workers sort the plastic by color and wash it. After that, a machine cuts it into small pieces and melts it. Finally, the hot plastic is put into molds to make bricks for building houses.',
    sampleBand80:
      'The process diagram outlines the seven-stage industrial transformation of discarded consumer plastic into modular construction bricks. Overall, the linear procedure begins with municipal waste collection and culminates in standardized building units following mechanical shredding and thermal moulding. Initially, collected polymers are sorted by density and thoroughly cleansed before being shredded into fine flakes. Subsequently, the flakes are melted at high temperatures and compressed into precision moulds.',
  },
];

export const SPEAKING_TOPICS: SpeakingTopicItem[] = [
  {
    id: 's-p1-study',
    part: 'Part 1 (Interview)',
    category: 'Education & Habits',
    title: 'Учеба и цифровые инструменты',
    prompt: 'Do you prefer studying alone or in a group? How do digital tools assist your daily academic routine?',
    followUpQuestions: [
      'Has the way you take notes changed over the last five years?',
      'Do you think paper textbooks will eventually disappear from universities?',
    ],
    keyIdioms: ['deep cognitive immersion', 'streamline my workflow', 'indispensable'],
    sampleBand65:
      'Well, usually I prefer studying alone because I can concentrate better without distractions. However, before big exams, studying in a group is useful because my friends explain difficult topics to me. I use digital tools like Quizlet and Google Docs every day.',
    sampleBand80:
      'Predominantly, I gravitate toward solitary study when assimilating foundational concepts, as it affords deep cognitive immersion. Having said that, for collaborative problem-solving, structured peer study groups are indispensable. Digital platforms such as Notion and academic search repositories substantially streamline my citation workflows.',
  },
  {
    id: 's-p1-hometown',
    part: 'Part 1 (Interview)',
    category: 'Hometown & Architecture',
    title: 'Родной город и городская среда',
    prompt: 'What do you appreciate most about the neighbourhood where you currently live, and what is one thing you would improve?',
    followUpQuestions: [
      'Is your city friendly for pedestrians and cyclists?',
      'How has your neighbourhood changed since your childhood?',
    ],
    keyIdioms: ['a stone’s throw from', 'bustling yet serene', 'green lungs of the city'],
    sampleBand65:
      'I really like my neighbourhood because it is very quiet and close to a big park. There are nice cafes and a subway station nearby. The only thing I would change is traffic in the morning, which makes buses very slow.',
    sampleBand80:
      'What strikes me most about my neighbourhood is its rare equilibrium between accessibility and tranquillity—it sits a stone’s throw from a botanical park while remaining connected to the city centre. If I could overhaul one aspect, however, it would be the morning commuter bottleneck by introducing dedicated cycling lanes.',
  },
  {
    id: 's-p1-reading',
    part: 'Part 1 (Interview)',
    category: 'Books & Media',
    title: 'Привычки чтения и подкасты',
    prompt: 'Do you prefer reading long-form books or listening to educational podcasts? Why?',
    followUpQuestions: [
      'When do you usually find time to read during a busy week?',
      'What kind of topics catch your attention the most?',
    ],
    keyIdioms: ['food for thought', 'on the go', 'immerse myself in'],
    sampleBand65:
      'I enjoy both, actually. When I travel to university by train, I always listen to science podcasts because it is convenient. At night before sleeping, I prefer reading paper books to relax my eyes.',
    sampleBand80:
      'Honestly, my preference hinges on the context. While commuting, I gravitate toward long-form podcasts, as they offer stimulating food for thought on the go. Conversely, in the evening I deliberately unwind with print non-fiction, which lets me immerse myself in nuanced arguments without digital notifications.',
  },
  {
    id: 's-p1-time',
    part: 'Part 1 (Interview)',
    category: 'Productivity & Routine',
    title: 'Управление временем и дедлайны',
    prompt: 'Are you good at managing tight deadlines, or do you tend to leave tasks until the last minute?',
    followUpQuestions: [
      'What strategy helps you stay organized when juggling multiple assignments?',
      'Do you feel more productive in the morning or late at night?',
    ],
    keyIdioms: ['stay on top of things', 'break the back of a task', 'beat the clock'],
    sampleBand65:
      'Sometimes I procrastinate on small tasks, but for important university deadlines I always start early. I write a to-do list every morning so I do not forget anything important.',
    sampleBand80:
      'By and large, I make a conscious effort to stay on top of things rather than scrambling at the eleventh hour. I find that breaking large projects into bite-sized milestones early on helps break the back of the workload and keeps stress levels remarkably low.',
  },
  {
    id: 's-p2-project',
    part: 'Part 2 (Cue Card)',
    category: 'Academic Achievement',
    title: 'Сложный научный или учебный проект',
    prompt:
      'Describe an intellectual challenge or academic project you completed.\nYou should say:\n- What the project was\n- Why it was challenging\n- What resources and methods you used\nAnd explain what you learned from this experience.',
    followUpQuestions: [
      'Would you approach the same problem differently if you did it today?',
      'How important is teamwork in high-level scientific research?',
    ],
    keyIdioms: ['spearhead an endeavour', 'uncharted territory', 'a blessing in disguise'],
    sampleBand65:
      'I would like to speak about my high school biology project. It was very difficult because we had to study bacteria growth and we did not have good equipment in our laboratory. I used books from the city library and watched YouTube tutorials. In the end, I got a high grade and learned that persistence is very important in science.',
    sampleBand80:
      'I would like to recount an empirical research endeavour I spearheaded during my final year of secondary school, which focused on municipal water quality analysis. The core hurdle lay in synthesizing disparate geochemical metrics with limited spectrophotometric apparatus. To circumvent this constraint, my team collaborated with a local university laboratory, employing comparative titration methodologies. Beyond the rigorous scientific findings, this project instilled in me an appreciation for collaborative resilience and methodological precision.',
  },
  {
    id: 's-p2-mentor',
    part: 'Part 2 (Cue Card)',
    category: 'People & Inspiration',
    title: 'Преподаватель или наставник, изменивший ваш взгляд',
    prompt:
      'Describe a teacher, professor, or mentor who significantly influenced your academic goals.\nYou should say:\n- Who this person was and how you met\n- What subject or skill they taught you\n- How their teaching style was unique\nAnd explain why their influence remains important to you.',
    followUpQuestions: [
      'What qualities distinguish an exceptional educator from an average one?',
      'Can AI tutors ever replace human mentorship?',
    ],
    keyIdioms: ['spark intellectual curiosity', 'go the extra mile', 'shape my trajectory'],
    sampleBand65:
      'I want to talk about my physics teacher, Mr. Petrov, whom I met in tenth grade. Before his classes, I thought physics was boring and too mathematical. However, he always brought real experiments to class and asked us to guess what would happen. He encouraged me to join an engineering club, which helped me choose my future major.',
    sampleBand80:
      'I’d like to talk about Dr. Elena Voronova, my high-school seminar mentor who fundamentally shaped my academic trajectory. What set her apart wasn’t merely her encyclopaedic command of biochemistry, but her Socratic refusal to hand out easy answers. Instead of rote memorisation, she pushed us to interrogate primary research papers and spot methodological flaws. Whenever a student struggled, she was willing to go the extra mile after class, which sparked an enduring intellectual curiosity in me.',
  },
  {
    id: 's-p2-innovation',
    part: 'Part 2 (Cue Card)',
    category: 'Technology & Society',
    title: 'Технологическое решение, упростившее вашу жизнь',
    prompt:
      'Describe a piece of technology or software application you find indispensable.\nYou should say:\n- What it is and when you started using it\n- How it works in practice\n- What problem it solves for you\nAnd explain how your routine would differ without it.',
    followUpQuestions: [
      'Do people today rely too heavily on automated software?',
      'How should schools teach digital literacy?',
    ],
    keyIdioms: ['game-changer', 'second nature', 'double-edged sword'],
    sampleBand65:
      'I want to describe a spaced-repetition flashcard app called Anki that I started using two years ago for English vocabulary. It automatically calculates when I am about to forget a word and shows it again. Without it, memorizing hundreds of academic words for IELTS would take twice as long.',
    sampleBand80:
      'An application that has proved to be an absolute game-changer in my academic life is Anki, an algorithmic spaced-repetition flashcard system I adopted two years ago. Rather than passive rereading, it schedules each vocabulary card precisely on the cusp of my forgetting curve. Using it for twenty minutes every morning has become second nature, allowing me to retain complex C1 collocations effortlessly.',
  },
  {
    id: 's-p2-place',
    part: 'Part 2 (Cue Card)',
    category: 'Places & Culture',
    title: 'Вдохновляющее место для учебы и размышлений',
    prompt:
      'Describe a quiet or inspiring place where you like to study, read, or think.\nYou should say:\n- Where this place is located\n- What it looks and sounds like\n- What you usually do there\nAnd explain why it helps you focus.',
    followUpQuestions: [
      'Why do many students prefer studying in cafes or libraries rather than at home?',
      'How does architecture affect human concentration?',
    ],
    keyIdioms: ['sanctuary from the hustle and bustle', 'bathed in natural light', 'laser-sharp focus'],
    sampleBand65:
      'My favourite place to study is the top floor of our municipal library. It has huge windows, wooden tables, and very comfortable chairs. It is extremely quiet, so I usually prepare my essays and practice reading tests there. At home I get distracted by my phone, whereas in the library I focus much better.',
    sampleBand80:
      'A place that serves as my intellectual sanctuary from the hustle and bustle of city life is the historic reading room of our central library. Bathed in natural light through arched skylights, it features high oak ceilings and only the soft murmur of turning pages. Whenever I draft essays there, the collective quiet discipline of fellow readers triggers a laser-sharp focus I rarely replicate at home.',
  },
  {
    id: 's-p3-mobility',
    part: 'Part 3 (Discussion)',
    category: 'Global Education',
    title: 'Будущее глобального образования и кампусов',
    prompt:
      'How might international student mobility change over the next two decades? Will physical university campuses remain essential?',
    followUpQuestions: [
      'Does studying abroad create a "brain drain" problem for developing nations?',
      'Should governments subsidize students who study overseas?',
    ],
    keyIdioms: ['decentralized hybrid paradigm', 'serendipitous collaboration', 'paramount status'],
    sampleBand65:
      'I think more students will study abroad in the future because planes and visas will be easier. But also online courses will be popular. Physical campuses will still exist because students need to meet friends and professors face to face.',
    sampleBand80:
      'Over the forthcoming decades, international mobility is poised to evolve into a decentralized hybrid paradigm. While virtual immersion tools will democratize curriculum access, physical campuses will retain their paramount status as irreplaceable hubs for serendipitous collaboration, high-calibre laboratory experimentation, and cultural assimilation.',
  },
  {
    id: 's-p3-ai-ethics',
    part: 'Part 3 (Discussion)',
    category: 'AI & Ethics',
    title: 'Искусственный интеллект в академической среде',
    prompt:
      'Should universities ban generative AI tools for student coursework, or integrate them into assessments? What ethical risks do you foresee?',
    followUpQuestions: [
      'How can professors verify genuine critical thinking in the AI era?',
      'Will AI widen or narrow the educational gap between wealthy and poorer regions?',
    ],
    keyIdioms: ['futile endeavour', 'critical discernment', 'level the playing field'],
    sampleBand65:
      'I think banning AI completely is impossible because students will still use it at home. Instead, universities should change exams to oral interviews or in-class projects and teach students how to check AI facts carefully.',
    sampleBand80:
      'Attempting to enforce an outright ban on generative AI in higher education is arguably a futile endeavour. Rather than policing tools, institutions should redesign assessments around oral defences, process portfolios, and critical discernment—training students to audit algorithmic outputs for bias rather than outsourcing their own reasoning.',
  },
  {
    id: 's-p3-climate',
    part: 'Part 3 (Discussion)',
    category: 'Environment & Policy',
    title: 'Ответственность государств vs граждан в экологии',
    prompt:
      'Who bears greater responsibility for combating climate change: individual consumers or national governments and corporations?',
    followUpQuestions: [
      'Why do green policies often face public resistance?',
      'Can carbon taxes effectively change industrial behaviour?',
    ],
    keyIdioms: ['drop in the ocean', 'systemic overhaul', 'vested interests'],
    sampleBand65:
      'While recycling and saving electricity by ordinary citizens is good, I believe big companies and governments have much more power. Only governments can pass strict laws to stop factories from polluting rivers and air.',
    sampleBand80:
      'Although individual lifestyle shifts foster environmental consciousness, relying solely on consumer choices is a drop in the ocean compared to industrial emissions. Meaningful decarbonisation demands a systemic overhaul driven by legislation, carbon pricing, and green subsidies that compel corporations to internalise environmental costs.',
  },
  {
    id: 's-p3-urban',
    part: 'Part 3 (Discussion)',
    category: 'Society & Cities',
    title: 'Мегаполисы будущего и качество жизни',
    prompt:
      'As megacities continue to expand, what social and psychological challenges do residents face, and how can urban planners mitigate them?',
    followUpQuestions: [
      'Is high-rise living detrimental to community spirit?',
      'How important are public spaces for social equality?',
    ],
    keyIdioms: ['social isolation', 'fifteen-minute city', 'civic cohesion'],
    sampleBand65:
      'Living in huge cities makes people feel lonely and stressed because of noise and long commutes. City planners can fix this by building more parks, community centres, and pedestrian streets where neighbours can meet.',
    sampleBand80:
      'Unchecked megacity expansion frequently breeds acute housing stress alongside paradoxical social isolation despite high population density. Progressive urban planners are countering this through the "fifteen-minute city" concept—integrating walkable green corridors and mixed-use civic hubs that restore neighbourhood cohesion.',
  },
];

export const READING_DRILLS: ReadingPassageDrill[] = [
  {
    id: 'r-microclimates',
    title: 'The Architecture of Urban Microclimates',
    topic: 'Urban Planning & Ecology',
    difficulty: 'Band 6.5–7.5',
    timeLimitSeconds: 480,
    paragraphs: [
      {
        label: 'A',
        text: 'For over a century, metropolitan skylines were engineered primarily for structural efficiency and maximum floor-area yield, largely treating ambient weather as an external nuisance to be overcome by mechanical air conditioning. In recent decades, however, escalating summer heatwaves have exposed the severe thermal vulnerability of dense concrete districts—a phenomenon known as the Urban Heat Island (UHI) effect, whereby city centres register temperatures up to 5°C higher than surrounding rural landscapes.',
      },
      {
        label: 'B',
        text: 'To counter this thermal trap without exponentially increasing electricity demand, a new generation of bioclimatic architects is redesigning street canyons to manipulate wind corridors and solar shading. In Stuttgart, Germany, municipal planners have legally protected wooded hillside channels that funnel cool nocturnal mountain air straight into the dense commercial core. Building heights along these corridors are strictly capped so that concrete towers never obstruct natural ventilation.',
      },
      {
        label: 'C',
        text: 'Material science plays an equally decisive role. Conventional dark asphalt absorbs nearly 90% of incident solar radiation, radiating stored heat well into the night. By contrast, high-albedo "cool pavements" coated with titanium-dioxide pigments reflect a substantial fraction of sunlight, lowering surface temperatures by as much as 12°C. Critics initially worried that bright pavements might cause uncomfortable glare for pedestrians, yet newer matte mineral formulations have largely eliminated this drawback.',
      },
      {
        label: 'D',
        text: 'Nevertheless, urban climatologists caution against treating reflective materials or tree planting as universal panaceas. In arid cities where water scarcity restricts irrigation, expansive lawns can prove ecologically unsustainable, whereas shaded narrow alleyways inspired by vernacular Middle Eastern architecture offer superior cooling without consuming potable water. Consequently, climate-resilient urbanism depends on hyper-local adaptation rather than imported aesthetic templates.',
      },
    ],
    questions: [
      {
        id: 'rq-1',
        type: 'tfng',
        prompt: 'Traditional 20th-century skyscrapers were designed mainly to work in harmony with natural wind currents.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctAnswer: 'FALSE',
        evidenceParagraph: 'A',
        explanation:
          'В параграфе A сказано, что небоскребы проектировались ради структурной эффективности и площади, а погоду воспринимали как помеху, которую преодолевали кондиционерами — это прямое противоречие (FALSE).',
      },
      {
        id: 'rq-2',
        type: 'tfng',
        prompt: 'Stuttgart restricts the height of buildings in specific zones to preserve natural airflow.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctAnswer: 'TRUE',
        evidenceParagraph: 'B',
        explanation:
          'Параграф B подтверждает: "Building heights along these corridors are strictly capped so that concrete towers never obstruct natural ventilation" (TRUE).',
      },
      {
        id: 'rq-3',
        type: 'tfng',
        prompt: 'Stuttgart was the first European city to introduce bioclimatic zoning laws.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctAnswer: 'NOT GIVEN',
        evidenceParagraph: 'B',
        explanation:
          'Штутгарт приводится как пример города с такими правилами, но в тексте нигде не указано, был ли он первым в Европе (NOT GIVEN).',
      },
      {
        id: 'rq-4',
        type: 'mcq',
        prompt: 'How have engineers addressed early criticism of high-albedo cool pavements?',
        options: [
          'By painting them darker shades of grey',
          'By developing matte mineral coatings that reduce glare',
          'By installing underground water cooling pipes',
          'By restricting their use to nighttime highways',
        ],
        correctAnswer: 'By developing matte mineral coatings that reduce glare',
        evidenceParagraph: 'C',
        explanation:
          'В конце параграфа C: "newer matte mineral formulations have largely eliminated this drawback" (устранили проблему бликов/glare).',
      },
      {
        id: 'rq-5',
        type: 'gap',
        prompt: 'In dry regions with limited water, planners can achieve better cooling by using shaded narrow ______ modeled on traditional Middle Eastern design. (ONE WORD)',
        correctAnswer: 'alleyways',
        evidenceParagraph: 'D',
        explanation:
          'Точное слово из параграфа D: "shaded narrow alleyways inspired by vernacular Middle Eastern architecture".',
      },
    ],
  },
  {
    id: 'r-cognitive-ai',
    title: 'Cognitive Load and Algorithmic Learning',
    topic: 'Psychology & Education',
    difficulty: 'Band 7.5–8.5',
    timeLimitSeconds: 540,
    paragraphs: [
      {
        label: 'A',
        text: 'Adaptive educational software promises to tailor instruction to each student’s exact pace, dynamically adjusting problem difficulty based on real-time error rates. Drawing on John Sweller’s Cognitive Load Theory, proponents argue that eliminating material that is either trivially easy or overwhelmingly complex preserves working memory for genuine schema construction—the mental frameworks through which learners store transferable knowledge.',
      },
      {
        label: 'B',
        text: 'Yet longitudinal classroom trials conducted across three Nordic universities reveal a subtler paradox. Students assigned to hyper-efficient adaptive platforms initially outperformed peers using conventional textbooks on weekly quizzes. Six months later, however, when tested on unfamiliar synthesis problems requiring cross-disciplinary reasoning, the adaptive cohort scored slightly lower.',
      },
      {
        label: 'C',
        text: 'Educational psychologists attribute this reversal to what Robert Bjork terms "desirable difficulties." When learners struggle momentarily to retrieve a concept from an unguided text or organize messy notes themselves, that productive friction strengthens long-term neural encoding. Overly smooth algorithmic scaffolding can inadvertently rob students of the struggle that makes knowledge durable.',
      },
      {
        label: 'D',
        text: 'The solution, researchers conclude, is not to abandon adaptive algorithms but to recalibrate their objective function. Rather than optimizing purely for immediate quiz accuracy and frictionless progression, next-generation tutors must deliberately reintroduce spaced retrieval delays and open-ended transfer prompts.',
      },
    ],
    questions: [
      {
        id: 'rq-21',
        type: 'tfng',
        prompt: 'Cognitive Load Theory suggests that working memory has a limited capacity that should not be wasted on poorly matched tasks.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctAnswer: 'TRUE',
        evidenceParagraph: 'A',
        explanation:
          'Параграф A подтверждает, что исключение слишком легких или чрезмерно сложных задач "preserves working memory for genuine schema construction".',
      },
      {
        id: 'rq-22',
        type: 'tfng',
        prompt: 'In the Nordic university trials, students using adaptive software maintained their lead on every type of final assessment.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctAnswer: 'FALSE',
        evidenceParagraph: 'B',
        explanation:
          'В параграфе B указано, что через 6 месяцев на непривычных задачах на синтез адаптивная группа показала результат немного ниже (scored slightly lower).',
      },
      {
        id: 'rq-23',
        type: 'tfng',
        prompt: 'The Nordic researchers spent over five years designing the software used in their study.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctAnswer: 'NOT GIVEN',
        evidenceParagraph: 'B',
        explanation:
          'Упоминаются три скандинавских университета и шестимесячная проверка, но длительность разработки ПО не указана.',
      },
      {
        id: 'rq-24',
        type: 'mcq',
        prompt: 'What does the term "desirable difficulties" refer to in Paragraph C?',
        options: [
          'Technical bugs that force students to reboot learning apps',
          'Productive mental effort that deepens long-term memory retention',
          'Exam questions designed to fail unprepared candidates',
          'Administrative barriers in university curricula',
        ],
        correctAnswer: 'Productive mental effort that deepens long-term memory retention',
        evidenceParagraph: 'C',
        explanation:
          'Параграф C прямо объясняет, что "productive friction strengthens long-term neural encoding".',
      },
      {
        id: 'rq-25',
        type: 'gap',
        prompt: 'Researchers recommend adjusting algorithms to include spaced retrieval ______ and open-ended transfer tasks. (ONE WORD)',
        correctAnswer: 'delays',
        evidenceParagraph: 'D',
        explanation:
          'Из параграфа D: "deliberately reintroduce spaced retrieval delays and open-ended transfer prompts".',
      },
    ],
  },
  {
    id: 'r-bioacoustics',
    title: 'Deep-Sea Bioacoustics and Marine Conservation',
    topic: 'Marine Biology & Engineering',
    difficulty: 'Band 7.5–8.5',
    timeLimitSeconds: 540,
    paragraphs: [
      {
        label: 'A',
        text: 'Light penetrates barely two hundred metres into the open ocean, rendering optical cameras largely ineffective for monitoring deep-water ecosystems. Sound, by contrast, travels nearly five times faster in seawater than in air and propagates across entire ocean basins. Consequently, passive acoustic monitoring—deploying autonomous hydrophone arrays—has become marine biologists’ primary window into cetacean migration and reef health.',
      },
      {
        label: 'B',
        text: 'Crucially, acoustic surveys have uncovered an overlooked crisis: industrial shipping noise has doubled every decade since the 1960s along major transoceanic corridors. Low-frequency propeller cavitation overlaps directly with the vocalisation frequencies used by blue and fin whales to locate mates, effectively shrinking their communication radius by up to 80% in congested straits.',
      },
      {
        label: 'C',
        text: 'Encouragingly, engineering remedies do not require halting maritime trade. Modifying hull geometry and reducing vessel cruising speeds by just 10% can cut acoustic energy output by roughly 40% while simultaneously lowering fuel consumption. Several port authorities, including Vancouver, now offer substantial harbour fee rebates to shipping companies that adopt certified "quiet-ship" retrofits.',
      },
    ],
    questions: [
      {
        id: 'rq-31',
        type: 'tfng',
        prompt: 'Acoustic waves move significantly faster underwater than they do in the atmosphere.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctAnswer: 'TRUE',
        evidenceParagraph: 'A',
        explanation:
          'Параграф A: "Sound, by contrast, travels nearly five times faster in seawater than in air".',
      },
      {
        id: 'rq-32',
        type: 'tfng',
        prompt: 'Blue whales have adapted to shipping noise by singing at much higher frequencies.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctAnswer: 'NOT GIVEN',
        evidenceParagraph: 'B',
        explanation:
          'Сказано, что шум судов перекрывает их частоты и сокращает радиус связи, но не говорится, что киты изменили высоту звука.',
      },
      {
        id: 'rq-33',
        type: 'mcq',
        prompt: 'What dual benefit is achieved by slowing cargo vessels by 10%?',
        options: [
          'Better sonar accuracy and faster loading times',
          'Roughly 40% less noise energy and reduced fuel use',
          'Elimination of all harbour fees worldwide',
          'Complete silence across transoceanic corridors',
        ],
        correctAnswer: 'Roughly 40% less noise energy and reduced fuel use',
        evidenceParagraph: 'C',
        explanation:
          'Параграф C: "reducing vessel cruising speeds by just 10% can cut acoustic energy output by roughly 40% while simultaneously lowering fuel consumption."',
      },
      {
        id: 'rq-34',
        type: 'gap',
        prompt: 'Ports such as Vancouver incentivize quieter vessels by granting reduced ______ fees. (ONE WORD)',
        correctAnswer: 'harbour',
        evidenceParagraph: 'C',
        explanation:
          'Точное слово из параграфа C: "substantial harbour fee rebates" (допускается также "harbor").',
      },
    ],
  },
];

export const LISTENING_DRILLS: ListeningDrill[] = [
  {
    id: 'l-sec1-campus',
    section: 'Section 1 · Campus Life Dialogue',
    title: 'Регистрация в университетском общежитии и выбор Meal Plan',
    topic: 'University Accommodation',
    timeLimitSeconds: 240,
    isMultiSpeaker: true,
    speakers: [
      { name: 'Officer', role: 'Accommodation Coordinator' },
      { name: 'Liam', role: 'Incoming Postgraduate Student' },
    ],
    scriptLines: [
      {
        speaker: 'Officer',
        text: 'Good morning, University Housing Office. How can I assist you today?',
      },
      {
        speaker: 'Liam',
        text: 'Hi! My name is Liam Patel. I am starting my Master’s in Robotics this September and wanted to finalise my room allocation.',
      },
      {
        speaker: 'Officer',
        text: 'Certainly, Liam. Let me pull up your file. You initially selected Westgate Hall, which costs 185 pounds per week, though we actually have a quieter postgraduate wing in Elmwood Court for 170 pounds.',
      },
      {
        speaker: 'Liam',
        text: 'Elmwood Court sounds much better, especially since I will be studying late. Does that include a meal plan?',
      },
      {
        speaker: 'Officer',
        text: 'No, Elmwood rooms are self-catered, with a shared kitchen for every four residents. However, you can add our Flexi-10 dining pass, which gives you ten campus lunches a week for an extra 45 pounds. Just keep in mind the refundable security deposit of 300 pounds must be paid before August 14th.',
      },
      {
        speaker: 'Liam',
        text: 'Got it—August 14th, 300 pounds deposit, and let’s go with Elmwood Court plus the Flexi-10 pass.',
      },
    ],
    questions: [
      {
        id: 'lq-1',
        type: 'gap',
        prompt: 'Name of the quieter postgraduate hall Liam chooses: ______ Court (ONE WORD)',
        correctAnswer: 'Elmwood',
        explanation: 'Координатор предлагает "Elmwood Court" для аспирантов, и Лиам соглашается.',
      },
      {
        id: 'lq-2',
        type: 'gap',
        prompt: 'Weekly rent for the chosen residence: £______ (NUMBER)',
        correctAnswer: '170',
        explanation: '185 фунтов — это дистрактор (Westgate Hall), а Elmwood Court стоит 170 фунтов в неделю.',
      },
      {
        id: 'lq-3',
        type: 'mcq',
        prompt: 'How many students share a kitchen in Elmwood Court?',
        options: ['Two residents', 'Four residents', 'Six residents', 'Eight residents'],
        correctAnswer: 'Four residents',
        explanation: 'В диалоге четко звучит: "a shared kitchen for every four residents".',
      },
      {
        id: 'lq-4',
        type: 'gap',
        prompt: 'Deadline for paying the £300 security deposit: August ______ (NUMBER + suffix or NUMBER, e.g. 14th)',
        correctAnswer: '14th',
        explanation: 'Дедлайн оплаты возвратного депозита — "before August 14th".',
      },
    ],
  },
  {
    id: 'l-sec3-tutorial',
    section: 'Section 3 · Academic Tutorial',
    title: 'Обсуждение исследования по автономным микросетям (Microgrids)',
    topic: 'Renewable Engineering Tutorial',
    timeLimitSeconds: 300,
    isMultiSpeaker: true,
    speakers: [
      { name: 'Dr. Carter', role: 'Research Supervisor' },
      { name: 'Maya', role: 'Undergraduate Researcher' },
    ],
    scriptLines: [
      {
        speaker: 'Dr. Carter',
        text: 'Maya, I have reviewed the draft methodology for your dissertation on island microgrids. Your literature review on battery degradation is thorough, though your sample of twelve villages seems slightly ambitious for a ten-week fieldwork window.',
      },
      {
        speaker: 'Maya',
        text: 'That is fair. Originally I wanted to compare coastal and mountain communities, yet transport delays between sites could eat up three weeks. Perhaps narrowing down to five coastal villages would give me deeper sensor telemetry.',
      },
      {
        speaker: 'Dr. Carter',
        text: 'A wise adjustment. Also, look closely at your survey questions. Asking residents whether they feel "satisfied" is too vague for quantitative analysis. Replace it with concrete metrics like daily outage minutes and appliance repair frequency.',
      },
      {
        speaker: 'Maya',
        text: 'Right, measurable reliability indicators instead of subjective impressions. Should I still submit the ethics clearance form this Friday?',
      },
      {
        speaker: 'Dr. Carter',
        text: 'Yes, Friday noon is the absolute cut-off, otherwise your field deployment slips to next semester.',
      },
    ],
    questions: [
      {
        id: 'lq-21',
        type: 'mcq',
        prompt: 'Why does Maya decide to reduce her fieldwork sample from 12 villages to 5?',
        options: [
          'Her supervisor rejected coastal villages',
          'Travel delays between sites would consume too much time',
          'Solar sensors were too expensive for 12 sites',
        ],
        correctAnswer: 'Travel delays between sites would consume too much time',
        explanation: 'Майя отмечает, что переезды отнимут до трех недель, поэтому фокус на 5 прибрежных деревнях даст более глубокие данные.',
      },
      {
        id: 'lq-22',
        type: 'mcq',
        prompt: 'What flaw did Dr. Carter identify in Maya’s resident survey?',
        options: [
          'It was too long for elderly villagers',
          'It relied on vague subjective feelings instead of measurable metrics',
          'It omitted questions about battery cost',
        ],
        correctAnswer: 'It relied on vague subjective feelings instead of measurable metrics',
        explanation: 'Dr. Carter критикует вопрос про "satisfied" как слишком размытый и советует считать минуты отключений.',
      },
      {
        id: 'lq-23',
        type: 'gap',
        prompt: 'Deadline for submitting the ethics clearance form: ______ noon (DAY OF WEEK)',
        correctAnswer: 'Friday',
        explanation: 'Dr. Carter подчеркивает: "Friday noon is the absolute cut-off".',
      },
    ],
  },
  {
    id: 'l-sec4-lecture',
    section: 'Section 4 · University Lecture',
    title: 'Лекция по нейробиологии: Циркадные ритмы и память',
    topic: 'Neuroscience Lecture',
    timeLimitSeconds: 300,
    isMultiSpeaker: false,
    speakers: [{ name: 'Prof. Hayes', role: 'Cognitive Neuroscientist' }],
    scriptLines: [
      {
        speaker: 'Prof. Hayes',
        text: 'Today we examine how circadian timing governs memory consolidation. Contrary to popular belief, sleep is not a passive shutdown; rather, the brain cycles through distinct electrical stages every ninety minutes. During slow-wave sleep, the hippocampus replays newly encoded facts and transfers them to the neocortex for durable storage. Crucially, exposure to short-wavelength blue light after 10 p.m. suppresses melatonin secretion by up to fifty percent, delaying slow-wave onset and fragmenting recall the next morning. Interestingly, brief twenty-minute afternoon naps can partially restore alertness, yet they rarely contain enough deep slow-wave activity to substitute for nocturnal consolidation.',
      },
    ],
    questions: [
      {
        id: 'lq-31',
        type: 'gap',
        prompt: 'Length of each human sleep cycle mentioned by the lecturer: ______ minutes (NUMBER)',
        correctAnswer: '90',
        explanation: 'Лектор говорит "every ninety minutes" (в IELTS Listening принимается как 90, так и ninety).',
      },
      {
        id: 'lq-32',
        type: 'gap',
        prompt: 'During deep slow-wave sleep, memories are transferred from the hippocampus to the ______ (ONE WORD)',
        correctAnswer: 'neocortex',
        explanation: 'Точный термин из лекции: "transfers them to the neocortex".',
      },
      {
        id: 'lq-33',
        type: 'mcq',
        prompt: 'What does Prof. Hayes say about 20-minute afternoon naps?',
        options: [
          'They completely replace lost nighttime sleep',
          'They boost alertness but lack sufficient slow-wave memory consolidation',
          'They suppress melatonin production later at night',
        ],
        correctAnswer: 'They boost alertness but lack sufficient slow-wave memory consolidation',
        explanation: 'В конце лекции указано: дневной сон частично возвращает бодрость, но в нем недостаточно глубокой медленноволновой фазы.',
      },
    ],
  },
];

export const VOCABULARY_CLUSTERS: VocabularyCluster[] = [
  {
    id: 'voc-edu',
    theme: 'Education & Research',
    themeRu: 'Образование и наука',
    bandLevel: 'Band 8.0–9.0',
    items: [
      {
        phrase: 'tertiary education',
        partOfSpeech: 'noun phrase',
        meaningRu: 'высшее образование (университеты и колледжи)',
        upgradeFrom: 'university / higher school',
        example: 'Subsidising tertiary education accelerates upward social mobility.',
      },
      {
        phrase: 'pedagogical paradigm',
        partOfSpeech: 'noun phrase',
        meaningRu: 'образовательная парадигма / подход к обучению',
        upgradeFrom: 'way of teaching',
        example: 'Digital labs have reshaped the traditional pedagogical paradigm.',
      },
      {
        phrase: 'rote memorisation',
        partOfSpeech: 'noun phrase',
        meaningRu: 'механическое зазубривание без понимания',
        upgradeFrom: 'learning by heart',
        example: 'Modern assessments prioritise critical synthesis over rote memorisation.',
      },
      {
        phrase: 'empirical inquiry',
        partOfSpeech: 'noun phrase',
        meaningRu: 'эмпирическое научное исследование',
        upgradeFrom: 'science experiment',
        example: 'Rigorous empirical inquiry underpins every credible climate forecast.',
      },
      {
        phrase: 'foster intellectual curiosity',
        partOfSpeech: 'verb collocation',
        meaningRu: 'развивать интеллектуальную любознательность',
        upgradeFrom: 'make students interested',
        example: 'Seminar discussions foster intellectual curiosity far better than passive lectures.',
      },
      {
        phrase: 'dissemination of knowledge',
        partOfSpeech: 'noun phrase',
        meaningRu: 'распространение знаний',
        upgradeFrom: 'sharing information',
        example: 'Open-access journals accelerate the global dissemination of knowledge.',
      },
    ],
  },
  {
    id: 'voc-tech',
    theme: 'Technology & AI',
    themeRu: 'Технологии и ИИ',
    bandLevel: 'Band 8.0–9.0',
    items: [
      {
        phrase: 'cognitive augmentation',
        partOfSpeech: 'noun phrase',
        meaningRu: 'усиление интеллектуальных возможностей человека',
        upgradeFrom: 'helping people think',
        example: 'AI serves best as cognitive augmentation rather than a replacement for human judgement.',
      },
      {
        phrase: 'ubiquitous connectivity',
        partOfSpeech: 'noun phrase',
        meaningRu: 'повсеместный доступ к сети',
        upgradeFrom: 'internet everywhere',
        example: 'Ubiquitous connectivity enables cross-border remote collaboration.',
      },
      {
        phrase: 'ethical predicament',
        partOfSpeech: 'noun phrase',
        meaningRu: 'сложная этическая дилемма',
        upgradeFrom: 'moral problem',
        example: 'Autonomous vehicles present legislators with an unprecedented ethical predicament.',
      },
      {
        phrase: 'disruptive innovation',
        partOfSpeech: 'noun phrase',
        meaningRu: 'прорывная / меняющая рынок инновация',
        upgradeFrom: 'new big invention',
        example: 'Generative models represent a disruptive innovation across software engineering.',
      },
      {
        phrase: 'render skills obsolete',
        partOfSpeech: 'verb collocation',
        meaningRu: 'делать навыки устаревшими',
        upgradeFrom: 'make skills useless',
        example: 'Rapid automation may render repetitive clerical skills obsolete within a decade.',
      },
      {
        phrase: 'algorithmic bias',
        partOfSpeech: 'noun phrase',
        meaningRu: 'предвзятость алгоритмов',
        upgradeFrom: 'unfair computer program',
        example: 'Auditing training datasets is vital to mitigate algorithmic bias in hiring.',
      },
    ],
  },
  {
    id: 'voc-env',
    theme: 'Environment & Climate',
    themeRu: 'Экология и климат',
    bandLevel: 'Band 8.0–9.0',
    items: [
      {
        phrase: 'irreversible ecological degradation',
        partOfSpeech: 'noun phrase',
        meaningRu: 'необратимая деградация экосистем',
        upgradeFrom: 'bad damage to nature',
        example: 'Unchecked deforestation risks triggering irreversible ecological degradation.',
      },
      {
        phrase: 'mitigate carbon emissions',
        partOfSpeech: 'verb collocation',
        meaningRu: 'смягчать / снижать выбросы углерода',
        upgradeFrom: 'stop pollution',
        example: 'High-speed rail networks help mitigate carbon emissions from short-haul flights.',
      },
      {
        phrase: 'depletion of finite resources',
        partOfSpeech: 'noun phrase',
        meaningRu: 'истощение невозобновляемых ресурсов',
        upgradeFrom: 'running out of materials',
        example: 'Circular manufacturing slows the depletion of finite mineral resources.',
      },
      {
        phrase: 'viable sustainable alternative',
        partOfSpeech: 'noun phrase',
        meaningRu: 'жизнеспособная экологичная альтернатива',
        upgradeFrom: 'good green option',
        example: 'Green hydrogen is emerging as a viable sustainable alternative for heavy industry.',
      },
      {
        phrase: 'exacerbate climate volatility',
        partOfSpeech: 'verb collocation',
        meaningRu: 'усугублять климатическую нестабильность',
        upgradeFrom: 'make weather worse',
        example: 'Rising ocean temperatures exacerbate extreme weather volatility.',
      },
    ],
  },
  {
    id: 'voc-society',
    theme: 'Urbanisation & Society',
    themeRu: 'Урбанизация и общество',
    bandLevel: 'Band 8.0–9.0',
    items: [
      {
        phrase: 'socio-economic disparity',
        partOfSpeech: 'noun phrase',
        meaningRu: 'социально-экономическое неравенство',
        upgradeFrom: 'gap between rich and poor',
        example: 'Unequal access to broadband widens socio-economic disparity.',
      },
      {
        phrase: 'upward social mobility',
        partOfSpeech: 'noun phrase',
        meaningRu: 'восходящая социальная мобильность',
        upgradeFrom: 'getting a better life',
        example: 'Merit-based scholarships remain the surest engine of upward social mobility.',
      },
      {
        phrase: 'metropolitan congestion',
        partOfSpeech: 'noun phrase',
        meaningRu: 'перегруженность мегаполисов и пробки',
        upgradeFrom: 'city traffic jams',
        example: 'Congestion pricing has measurably reduced metropolitan traffic in Stockholm.',
      },
      {
        phrase: 'civic cohesion',
        partOfSpeech: 'noun phrase',
        meaningRu: 'сплоченность городского сообщества',
        upgradeFrom: 'friendly neighbours',
        example: 'Accessible public libraries anchor civic cohesion in diverse neighbourhoods.',
      },
      {
        phrase: 'demographic shift',
        partOfSpeech: 'noun phrase',
        meaningRu: 'демографический сдвиг',
        upgradeFrom: 'population change',
        example: 'Ageing populations represent a profound demographic shift across East Asia.',
      },
    ],
  },
  {
    id: 'voc-task1',
    theme: 'Task 1 · Data & Trends',
    themeRu: 'Task 1 · Графики и динамика',
    bandLevel: 'Band 8.5+',
    items: [
      {
        phrase: 'surge exponentially',
        partOfSpeech: 'verb + adverb',
        meaningRu: 'стремительно расти по экспоненте',
        upgradeFrom: 'go up very fast',
        example: 'Solar electricity output surged exponentially between 2016 and 2024.',
      },
      {
        phrase: 'plummet precipitously',
        partOfSpeech: 'verb + adverb',
        meaningRu: 'резко обрушиться / упасть',
        upgradeFrom: 'drop fast',
        example: 'Coal consumption plummeted precipitously after the 2020 policy reform.',
      },
      {
        phrase: 'plateau at roughly',
        partOfSpeech: 'verb phrase',
        meaningRu: 'выйти на плато / стабилизироваться на уровне',
        upgradeFrom: 'stay the same at',
        example: 'Enrolment figures plateaued at roughly 32% for the remainder of the decade.',
      },
      {
        phrase: 'eclipse / outstrip',
        partOfSpeech: 'verb',
        meaningRu: 'превзойти / обогнать по показателям',
        upgradeFrom: 'be bigger than',
        example: 'By 2022, wind power capacity outstripped hydroelectric generation.',
      },
      {
        phrase: 'a negligible fraction',
        partOfSpeech: 'noun phrase',
        meaningRu: 'незначительная доля',
        upgradeFrom: 'a tiny bit',
        example: 'Geothermal energy accounted for a negligible fraction (under 2%) of total supply.',
      },
    ],
  },
  {
    id: 'voc-health',
    theme: 'Health & Wellbeing',
    themeRu: 'Здоровье и медицина',
    bandLevel: 'Band 8.0–9.0',
    items: [
      {
        phrase: 'sedentary lifestyle',
        partOfSpeech: 'noun phrase',
        meaningRu: 'малоподвижный образ жизни',
        upgradeFrom: 'sitting all day',
        example: 'Remote desk jobs have unintentionally reinforced a sedentary lifestyle.',
      },
      {
        phrase: 'preventive healthcare',
        partOfSpeech: 'noun phrase',
        meaningRu: 'профилактическая медицина',
        upgradeFrom: 'stopping illness early',
        example: 'Investing in preventive healthcare eases the burden on emergency wards.',
      },
      {
        phrase: 'chronic sleep deprivation',
        partOfSpeech: 'noun phrase',
        meaningRu: 'хронический недосып',
        upgradeFrom: 'not sleeping enough',
        example: 'Chronic sleep deprivation impairs executive decision-making and memory.',
      },
      {
        phrase: 'psychological resilience',
        partOfSpeech: 'noun phrase',
        meaningRu: 'психологическая устойчивость',
        upgradeFrom: 'strong mind',
        example: 'Extracurricular teamwork cultivates psychological resilience in adolescents.',
      },
    ],
  },
];

export const GRAMMAR_BLUEPRINTS: GrammarBlueprintItem[] = [
  {
    id: 'gr-neg-inv',
    title: 'Negative Inversion (Отрицательная инверсия)',
    bandImpact: 'Grammar Range · Band 8.0–9.0',
    pattern: 'Not only + aux/modal + S + V, but ... also ...',
    weakExample: 'Free universities help poor students and also boost the economy.',
    strongExample: 'Not only do tuition-free universities empower underprivileged scholars, but they also accelerate national innovation.',
    explanationRu:
      'Вынесение "Not only", "Rarely", "Seldom" или "Under no circumstances" в начало предложения требует инверсии (вспомогательный глагол перед подлежащим). Одна точная инверсия в эссе сразу сигнализирует экзаменатору о грамматическом диапазоне уровня C1/C2.',
  },
  {
    id: 'gr-cond-inv',
    title: 'Inverted Conditionals (Условные без "If")',
    bandImpact: 'Grammar Range · Band 8.5+',
    pattern: 'Had + S + V3, S + would have + V3 / Were + S + to V...',
    weakExample: 'If governments invested earlier, pollution would be lower now.',
    strongExample: 'Had governments invested in transit infrastructure earlier, urban emissions would have fallen dramatically.',
    explanationRu:
      'Опускание союза "if" и вынос "Had" или "Were" в начало превращает обычное условное предложение в высокоакадемическую конструкцию.',
  },
  {
    id: 'gr-participle',
    title: 'Participle Clauses (Причастные обороты)',
    bandImpact: 'Coherence & Grammar · Band 7.5–8.5',
    pattern: 'Having + V3, S + V... / Faced with..., S + V...',
    weakExample: 'Because they face high rent, many graduates leave the capital.',
    strongExample: 'Faced with exorbitant living costs, many young graduates relocate to regional innovation hubs.',
    explanationRu:
      'Сокращают громоздкие придаточные с "because / when", делая синтаксис плотным, элегантным и естественным для академического письма.',
  },
  {
    id: 'gr-concession',
    title: 'Sophisticated Concession (Уступка с "Granted" / "While")',
    bandImpact: 'Task Response & Cohesion · Band 8.0+',
    pattern: 'Granted, [counter-argument]; nevertheless, [main stance].',
    weakExample: 'Some people say AI is dangerous, but I think it is very useful.',
    strongExample: 'Granted, unchecked automation poses transitional labour risks; nevertheless, its capacity to elevate productivity remains unrivalled.',
    explanationRu:
      'Позволяет признать сильный аргумент оппонента, не теряя собственной четкой позиции — критично для критерия Task Response в эссе Opinion и Discussion.',
  },
  {
    id: 'gr-cleft',
    title: 'Cleft Sentences (Эмфатические конструкции)',
    bandImpact: 'Focus & Emphasis · Band 8.0+',
    pattern: 'It is [X] rather than [Y] that + V...',
    weakExample: 'Consistent practice makes your speaking score higher, not memorizing.',
    strongExample: 'It is deliberate spoken practice, rather than passive vocabulary memorisation, that drives rapid fluency gains.',
    explanationRu:
      'Конструкция "It is ... that ..." фокусирует внимание читателя или экзаменатора на ключевой причине — отлично работает как в Writing, так и в Speaking Part 3.',
  },
  {
    id: 'gr-nominal',
    title: 'Academic Nominalisation (Номинализация)',
    bandImpact: 'Lexical & Academic Tone · Band 8.5+',
    pattern: 'Verb/Adjective clause → Abstract Noun Phrase',
    weakExample: 'When cities grow quickly, people cannot find cheap houses.',
    strongExample: 'Rapid urban expansion frequently precipitates acute housing unaffordability.',
    explanationRu:
      'Замена цепочки простых глаголов на точные существительные ("rapid urban expansion", "housing unaffordability") повышает плотность академического стиля.',
  },
];

export const BLITZ_CHALLENGES: BlitzChallengeItem[] = [
  {
    id: 'bl-1',
    mode: 'paraphrase',
    bandTag: 'Band 5.5 → Band 8.5',
    prompt: 'Выберите самый точный академический парафраз для Task 2:',
    baseSentence: 'Many people think cars cause a lot of air pollution in big cities.',
    options: [
      'A lot of humans believe autos make dirty air in huge towns.',
      'It is widely contended that vehicular emissions substantially degrade metropolitan air quality.',
      'Cars are super bad for city air according to many citizens.',
      'Many people say that driving cars is always polluting everywhere.',
    ],
    correctIndex: 1,
    explanationRu:
      '"It is widely contended that..." + "vehicular emissions substantially degrade metropolitan air quality" заменяет бытовую лексику точными академическими коллокациями без потери смысла.',
  },
  {
    id: 'bl-2',
    mode: 'collocation',
    bandTag: 'Task 1 · Trends',
    prompt: 'Какая коллокация точнее описывает резкое падение показателя на графике?',
    baseSentence: 'Between 2018 and 2020, coal usage ______ from 45% to 12%.',
    options: [
      'dropped down very strongly',
      'plummeted precipitously',
      'went below fast',
      'declined slightly',
    ],
    correctIndex: 1,
    explanationRu:
      '"plummeted precipitously" — образцовая связка глагола и наречия для резкого падения; "dropped down" избыточно разговорно, а "slightly" неверно по величине (с 45% до 12%).',
  },
  {
    id: 'bl-3',
    mode: 'error_spot',
    bandTag: 'Grammar Accuracy',
    prompt: 'Выберите грамматически безупречный вариант с инверсией:',
    baseSentence: 'Not only ______ funding for labs, but they also expanded scholarships.',
    options: [
      'the university increased',
      'did the university increase',
      'increased the university',
      'the university did increase',
    ],
    correctIndex: 1,
    explanationRu:
      'После отрицательного наречия "Not only" в начале предложения обязателен порядок вопросительного типа: вспомогательный глагол "did" + подлежащее + инфинитив "increase".',
  },
  {
    id: 'bl-4',
    mode: 'paraphrase',
    bandTag: 'Speaking Part 3',
    prompt: 'Выберите естественный идиоматичный ответ уровня Band 8.5 для Speaking:',
    baseSentence: 'I completely agree with my professor about this topic.',
    options: [
      'I am 100 percent same opinion with my professor.',
      'I see eye to eye with my professor on this matter.',
      'My professor and me have identical brain thoughts.',
      'I totally accept every word like a robot.',
    ],
    correctIndex: 1,
    explanationRu:
      '"See eye to eye with someone on..." — естественная идиома C1, которая звучит органично в устной речи и не выглядит заученным клише.',
  },
  {
    id: 'bl-5',
    mode: 'collocation',
    bandTag: 'Lexical Resource',
    prompt: 'Заполните пропуск устойчивым академическим сочетанием:',
    baseSentence: 'Access to free higher education acts as a ______ for social mobility.',
    options: [
      'catalyst',
      'pushing machine',
      'helper thing',
      'opener',
    ],
    correctIndex: 0,
    explanationRu:
      '"Act as a catalyst for..." — классическая академическая метафора/коллокация, означающая мощный ускоритель позитивных изменений.',
  },
  {
    id: 'bl-6',
    mode: 'error_spot',
    bandTag: 'Grammar · Subject-Verb',
    prompt: 'Найдите предложение БЕЗ грамматической ошибки (Band 8+):',
    baseSentence: 'Согласование подлежащего и сказуемого:',
    options: [
      'The number of international applicants have risen sharply since 2020.',
      'A large amount of students prefer hybrid learning.',
      'The proportion of graduates pursuing research has risen steadily.',
      'Despite of the high tuition fees, demand remains strong.',
    ],
    correctIndex: 2,
    explanationRu:
      '"The proportion ... has risen" — верно (единственное число). Ошибки в остальных: "The number ... has" (не have), "number of students" (не amount), "Despite" без "of".',
  },
  {
    id: 'bl-7',
    mode: 'paraphrase',
    bandTag: 'Writing · Hedging',
    prompt: 'Как смягчить категоричное утверждение (Academic Hedging) на уровень Band 8.5?',
    baseSentence: 'Remote work makes all employees lazy and ruins companies.',
    options: [
      'Remote work always destroys every single business on Earth.',
      'Unregulated remote arrangements can inadvertently erode team cohesion in certain sectors.',
      'Working at home is definitely 100% worse than office work.',
      'Nobody works hard outside the office building.',
    ],
    correctIndex: 1,
    explanationRu:
      'В академическом стиле (Band 8+) избегают абсолютов ("all", "always", "never"), используя модальные модификаторы ("can inadvertently", "in certain sectors").',
  },
  {
    id: 'bl-8',
    mode: 'collocation',
    bandTag: 'Writing Task 2 · Health',
    prompt: 'Выберите точный академический эквивалент для "sitting all day is bad for health":',
    baseSentence: 'A ______ lifestyle significantly elevates the risk of cardiovascular disease.',
    options: [
      'sleepy',
      'sedentary',
      'motionless',
      'boring',
    ],
    correctIndex: 1,
    explanationRu:
      '"Sedentary lifestyle" — точный медицинский и академический термин для малоподвижного образа жизни.',
  },
  {
    id: 'bl-9',
    mode: 'error_spot',
    bandTag: 'Task 1 · Prepositions',
    prompt: 'Выберите грамматически точное описание числа на графике:',
    baseSentence: 'В 2020 году уровень безработицы достиг пика в 9%.',
    options: [
      'In 2020, unemployment peaked to 9%.',
      'In 2020, unemployment peaked at 9%.',
      'In 2020, unemployment reached a peak on 9%.',
      'In 2020, unemployment climbed at 9% peak.',
    ],
    correctIndex: 1,
    explanationRu:
      'С глаголом "peak" и существительным "a peak" в IELTS Task 1 всегда используется предлог "at" (peaked at 9% / reached a peak of 9%).',
  },
  {
    id: 'bl-10',
    mode: 'paraphrase',
    bandTag: 'Band 6.0 → Band 8.5',
    prompt: 'Замените фразу "a big problem that is hard to solve" одним точным термином:',
    baseSentence: 'Urban housing affordability has become a ______ for city planners.',
    options: [
      'multi-faceted predicament',
      'heavy trouble',
      'giant confusion',
      'difficult sadness',
    ],
    correctIndex: 0,
    explanationRu:
      '"A multi-faceted predicament" — точное сочетание C2 для сложной, многоаспектной проблемы.',
  },
];
