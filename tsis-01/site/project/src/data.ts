export type Language = 'kk' | 'ru' | 'en';

export const profile = {
  name: 'Zhanibek Batyrbekov',
  handle: 'Jonny440',
  location: 'Almaty, Kazakhstan',
  github: 'https://github.com/Jonny440',
  linkedin: 'https://www.linkedin.com/in/zhanibek-batyrbekov-37810a327/',
};

export type Job = {
  role: string;
  company: string;
  period: string;
  summary: string;
  points: string[];
};

export type Translation = {
  meta: { title: string; description: string };
  nav: { about: string; experience: string; skills: string; education: string; contact: string };
  hero: { availability: string; title: string; tagline: string; contact: string; github: string };
  highlights: string[];
  about: { kicker: string; title: string; paragraphs: string[]; facts: string[] };
  experience: { kicker: string; title: string; jobs: Job[] };
  skills: { kicker: string; title: string; groups: { label: string; skills: string[] }[] };
  education: { kicker: string; title: string; school: string; degree: string };
  contact: { kicker: string; title: string; text: string; linkedin: string };
  footer: string;
  privacy: string;
};

const iosSkills = ['Swift', 'Objective-C', 'SwiftUI', 'UIKit', 'Combine', 'RxSwift', 'Realm', 'CoreData', 'Alamofire', 'Moya', 'Async/Await', 'GCD', 'Structured Concurrency', 'MVVM', 'XCTest', 'AVFoundation', 'CoreGraphics', 'CoreML', 'Vision'];
const toolSkills = ['CocoaPods', 'SPM', 'SwiftLint', 'Git', 'CI/CD', 'Fastlane', 'Jira', 'Figma', 'English — C1'];

const englishJobs: Job[] = [
  { role: 'iOS Developer', company: 'Owlpeer', period: 'June 2025 — March 2026', summary: 'Learning platform that turns YouTube videos into an interactive experience.', points: ['Improved rendering of complex charts and visualizations, speeding up their display by about 5× (from 4–5 seconds to ~800 ms)', 'Implemented an analytics module using Swift Charts and Core Graphics for advanced data visualization', 'Designed and implemented an offline synchronization mechanism (Core Data + batch queue), reducing data exchange errors by nearly 40%', 'Contributed to improving the project architecture by optimizing data handling and simplifying application scalability and maintenance'] },
  { role: 'iOS Intern', company: 'RBK Bank', period: 'October 2024 — February 2025', summary: 'Passed an internship at one of the biggest banks in Kazakhstan.', points: ['Rewrote 4 controllers and 10 views during the UIKit to SwiftUI transition, which helped save time', 'Worked on offline mode, increasing the average user session duration by 16%', 'Maintained a hybrid SwiftUI and UIKit codebase, ensuring seamless interoperability and progressive migration to SwiftUI'] },
];

export const translations: Record<Language, Translation> = {
  en: {
    meta: { title: 'Zhanibek Batyrbekov — iOS Developer', description: 'Portfolio of Zhanibek Batyrbekov, an iOS developer with 4+ years of experience in Swift and SwiftUI.' },
    nav: { about: 'About', experience: 'Experience', skills: 'Skills', education: 'Education', contact: 'Contact' },
    hero: { availability: 'Available for new opportunities', title: 'iOS Developer', tagline: 'iOS developer with 4+ years of experience, working in teams ranging from 3 to 20 members, both remotely and on-site. Thorough understanding of the iOS app development process — from design to launch and ongoing support — with high test coverage, detailed documentation and CI/CD.', contact: 'Get in touch', github: 'GitHub' },
    highlights: ['Years of iOS experience', 'Max team size worked with', 'Faster chart rendering', 'Session duration growth'],
    about: { kicker: 'About Me', title: 'A quick introduction', paragraphs: ["I'm Zhanibek, an iOS developer based in Almaty, Kazakhstan with more than four years of experience building and shipping native iOS applications. I've worked in teams from 3 to 20 people, remotely and on-site, and I'm comfortable owning a feature from the first design conversation to the App Store release.", 'I care about the parts of engineering that keep an app healthy long after launch: high test coverage, detailed documentation, and CI/CD pipelines that let the team move fast with confidence.'], facts: ['Almaty, Kazakhstan', 'iOS Developer', 'Swift · SwiftUI · UIKit'] },
    experience: { kicker: 'Work Experience', title: 'Where I have worked', jobs: englishJobs },
    skills: { kicker: 'Skills', title: 'Technologies I work with', groups: [{ label: 'iOS', skills: iosSkills }, { label: 'Tools and Other', skills: toolSkills }] },
    education: { kicker: 'Education', title: 'My academic background', school: 'Kazakh-British Technical University', degree: 'Information Systems' },
    contact: { kicker: 'Contact', title: 'Let us work together', text: "I'm open to new iOS opportunities and interesting projects. The best way to reach me is on LinkedIn or GitHub.", linkedin: 'LinkedIn' },
    footer: 'Built with care in Almaty',
    privacy: 'No cookies, no analytics, no data collected. Contact is by GitHub or LinkedIn only.',
  },
  ru: {
    meta: { title: 'Жанибек Батырбеков — iOS-разработчик', description: 'Портфолио Жанибека Батырбекова, iOS-разработчика с опытом более 4 лет в Swift и SwiftUI.' },
    nav: { about: 'Обо мне', experience: 'Опыт', skills: 'Навыки', education: 'Образование', contact: 'Контакты' },
    hero: { availability: 'Открыт к новым возможностям', title: 'iOS-разработчик', tagline: 'iOS-разработчик с опытом более 4 лет. Работал в командах от 3 до 20 человек, удалённо и в офисе. Полностью понимаю процесс разработки iOS-приложений — от дизайна до релиза и дальнейшей поддержки — с высоким покрытием тестами, подробной документацией и CI/CD.', contact: 'Связаться со мной', github: 'GitHub' },
    highlights: ['Лет в iOS-разработке', 'Максимальный размер команды', 'Ускорение отрисовки графиков', 'Рост длительности сессии'],
    about: { kicker: 'Обо мне', title: 'Коротко обо мне', paragraphs: ['Я Жанибек, iOS-разработчик из Алматы с более чем четырьмя годами опыта создания и выпуска нативных iOS-приложений. Работал в командах от 3 до 20 человек, удалённо и в офисе, и умею вести функциональность от первого обсуждения дизайна до релиза в App Store.', 'Мне важны инженерные практики, которые сохраняют приложение надёжным после релиза: высокое покрытие тестами, подробная документация и CI/CD-процессы, позволяющие команде уверенно двигаться быстро.'], facts: ['Алматы, Казахстан', 'iOS-разработчик', 'Swift · SwiftUI · UIKit'] },
    experience: { kicker: 'Опыт работы', title: 'Где я работал', jobs: [
      { role: 'iOS-разработчик', company: 'Owlpeer', period: 'Июнь 2025 — Март 2026', summary: 'Образовательная платформа, превращающая видео с YouTube в интерактивный опыт.', points: ['Ускорил отображение сложных графиков и визуализаций примерно в 5 раз: с 4–5 секунд до ~800 мс', 'Реализовал модуль аналитики на Swift Charts и Core Graphics для продвинутой визуализации данных', 'Спроектировал офлайн-синхронизацию (Core Data + пакетная очередь), сократив ошибки обмена данными почти на 40%', 'Участвовал в улучшении архитектуры проекта: оптимизировал работу с данными и упростил масштабирование и поддержку приложения'] },
      { role: 'iOS-стажёр', company: 'RBK Bank', period: 'Октябрь 2024 — Февраль 2025', summary: 'Прошёл стажировку в одном из крупнейших банков Казахстана.', points: ['Переписал 4 контроллера и 10 представлений при переходе с UIKit на SwiftUI, что помогло сэкономить время', 'Работал над офлайн-режимом, увеличив среднюю длительность пользовательской сессии на 16%', 'Поддерживал гибридную кодовую базу SwiftUI и UIKit, обеспечивая совместимость и постепенный переход на SwiftUI'] },
    ] },
    skills: { kicker: 'Навыки', title: 'Технологии, с которыми я работаю', groups: [{ label: 'iOS', skills: iosSkills }, { label: 'Инструменты и другое', skills: ['CocoaPods', 'SPM', 'SwiftLint', 'Git', 'CI/CD', 'Fastlane', 'Jira', 'Figma', 'Английский — C1'] }] },
    education: { kicker: 'Образование', title: 'Моё образование', school: 'Казахстанско-Британский технический университет', degree: 'Информационные системы' },
    contact: { kicker: 'Контакты', title: 'Давайте работать вместе', text: 'Я открыт к новым возможностям в iOS-разработке и интересным проектам. Быстрее всего связаться со мной в LinkedIn или через GitHub.', linkedin: 'LinkedIn' },
    footer: 'Сделано с вниманием к деталям в Алматы',
    privacy: 'Сайт не использует cookie и аналитику и не собирает данные. Связаться можно только через GitHub или LinkedIn.',
  },
  kk: {
    meta: { title: 'Жәнібек Батырбеков — iOS әзірлеуші', description: 'Жәнібек Батырбековтың портфолиосы: Swift және SwiftUI бойынша 4 жылдан астам тәжірибесі бар iOS әзірлеуші.' },
    nav: { about: 'Мен туралы', experience: 'Жұмыс тәжірибесі', skills: 'Дағдылар', education: 'Білім', contact: 'Байланыс' },
    hero: { availability: 'Жаңа мүмкіндіктерге ашықпын', title: 'iOS әзірлеуші', tagline: '3-тен 20 адамға дейінгі командаларда қашықтан және кеңседе жұмыс істеген, 4 жылдан астам тәжірибесі бар iOS әзірлеуші. iOS қосымшасын дизайннан бастап іске қосу мен қолдауға дейін әзірлеу процесін жақсы түсінемін: жоғары тест қамтуы, толық құжаттама және CI/CD.', contact: 'Байланысу', github: 'GitHub' },
    highlights: ['iOS әзірлеу тәжірибесі', 'Ең үлкен команда көлемі', 'Графиктерді көрсету жылдамдығы', 'Сессия ұзақтығының өсуі'],
    about: { kicker: 'Мен туралы', title: 'Қысқаша таныстыру', paragraphs: ['Менің атым Жәнібек. Алматыда тұратын iOS әзірлеушімін және нативті iOS қосымшаларын жасау мен іске қосуда 4 жылдан астам тәжірибем бар. 3-тен 20 адамға дейінгі командаларда қашықтан да, кеңседе де жұмыс істедім. Функцияны дизайн талқылауынан App Store релизіне дейін толық жүргізе аламын.', 'Қосымшаның релизден кейін де тұрақты жұмыс істеуіне көмектесетін инженерлік тәжірибелерді бағалаймын: жоғары тест қамтуы, толық құжаттама және командаға сенімді әрі жылдам жұмыс істеуге мүмкіндік беретін CI/CD процестері.'], facts: ['Алматы, Қазақстан', 'iOS әзірлеуші', 'Swift · SwiftUI · UIKit'] },
    experience: { kicker: 'Жұмыс тәжірибесі', title: 'Мен жұмыс істеген жерлер', jobs: [
      { role: 'iOS әзірлеуші', company: 'Owlpeer', period: 'Маусым 2025 — Наурыз 2026', summary: 'YouTube бейнелерін интерактивті тәжірибеге айналдыратын оқу платформасы.', points: ['Күрделі графиктер мен визуализацияларды көрсету уақытын шамамен 5 есе қысқарттым: 4–5 секундтан ~800 мс-қа дейін', 'Кеңейтілген деректер визуализациясы үшін Swift Charts және Core Graphics негізінде аналитика модулін іске асырдым', 'Офлайн синхрондау механизмін (Core Data + пакет кезегі) жасап, деректер алмасу қателерін шамамен 40%-ға азайттым', 'Деректерді өңдеуді оңтайландырып, қосымшаны масштабтау мен қолдауды жеңілдету арқылы архитектураны жақсартуға үлес қостым'] },
      { role: 'iOS тағылымгері', company: 'RBK Bank', period: 'Қазан 2024 — Ақпан 2025', summary: 'Қазақстандағы ірі банктердің бірінде тағылымдамадан өттім.', points: ['UIKit-тен SwiftUI-ге көшу кезінде 4 контроллер мен 10 көріністі қайта жазып, уақытты үнемдеуге көмектестім', 'Офлайн режимімен жұмыс істеп, пайдаланушы сессиясының орташа ұзақтығын 16%-ға арттырдым', 'SwiftUI және UIKit аралас код базасын қолдап, олардың үйлесімділігі мен SwiftUI-ге біртіндеп көшуді қамтамасыз еттім'] },
    ] },
    skills: { kicker: 'Дағдылар', title: 'Мен жұмыс істейтін технологиялар', groups: [{ label: 'iOS', skills: iosSkills }, { label: 'Құралдар және басқалары', skills: ['CocoaPods', 'SPM', 'SwiftLint', 'Git', 'CI/CD', 'Fastlane', 'Jira', 'Figma', 'Ағылшын тілі — C1'] }] },
    education: { kicker: 'Білім', title: 'Академиялық білімім', school: 'Қазақстан-Британ техникалық университеті', degree: 'Ақпараттық жүйелер' },
    contact: { kicker: 'Байланыс', title: 'Бірге жұмыс істейік', text: 'Мен iOS әзірлеудегі жаңа мүмкіндіктер мен қызықты жобаларға ашықпын. Маған LinkedIn немесе GitHub арқылы хабарласуға болады.', linkedin: 'LinkedIn' },
    footer: 'Алматыда ұқыптылықпен жасалды',
    privacy: 'Сайт cookie және аналитиканы қолданбайды, деректер жинамайды. Байланысу тек GitHub немесе LinkedIn арқылы.',
  },
};
