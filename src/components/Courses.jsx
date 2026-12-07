import { useState } from 'react';
import { 
  Laptop, 
  Layers, 
  Code, 
  Database, 
  Palette, 
  Film, 
  Camera, 
  Globe, 
  Award, 
  PlusCircle,
  Clock,
  ArrowUpRight
} from 'lucide-react';

export default function Courses({ language, onSelectCourse, translations }) {
  const [activeTab, setActiveTab] = useState('all');
  const [showAll, setShowAll] = useState(false);
  
  const t = translations[language].courses;

  const coursesData = [
    {
      id: 'comp_lit',
      category: 'basic',
      icon: <Laptop className="w-6 h-6 text-current" />,
      image: '/images/courses/computer-literacy.webp',
      titleUz: 'Kompyuter Savodxonligi',
      titleRu: 'Компьютерная грамотность',
      durationUz: '2 oy',
      durationRu: '2 месяца',
      intensityUz: 'Haftada 3 marta, 2 soatdan',
      intensityRu: '3 раза в неделю по 2 часа',
      descUz: 'Kompyuter va Windows OT bilan ishlash, MS Office (Word, Excel, PowerPoint) va internet xavfsizligi asoslari.',
      descRu: 'Работа с ПК и ОС Windows, пакет программ MS Office (Word, Excel, PowerPoint) и основы интернет-безопасности.',
      stack: ['Windows OS', 'MS Word', 'MS Excel', 'MS PowerPoint', 'Browsers & Email'],
      programs: ['windows', 'word', 'excel', 'powerpoint'],
      audienceUz: 'Noldan boshlovchilar, ofis xodimlari va o\'quvchilar.',
      audienceRu: 'Новички, офисные сотрудники и школьники.',
      syllabusUz: [
        'Kompyuterning tuzilishi va operatsion tizim',
        'MS Word yordamida matnlar bilan ishlash',
        'MS Excel dasturida jadvallar va hisob-kitoblar',
        'MS PowerPoint dasturida prezentatsiyalar yaratish',
        'Internet tarmog\'i, brauzerlar va elektron pochta'
      ],
      syllabusRu: [
        'Устройство компьютера и операционная система',
        'Работа с текстом в MS Word',
        'Таблицы и вычисления в MS Excel',
        'Создание презентаций в MS PowerPoint',
        'Сеть Интернет, браузеры и электронная почта'
      ]
    },
    {
      id: 'foundation',
      category: 'dev',
      icon: <Layers className="w-6 h-6 text-current" />,
      image: '/images/courses/foundation.webp',
      titleUz: 'Foundation',
      titleRu: 'Foundation',
      durationUz: '2 oy',
      durationRu: '2 месяца',
      intensityUz: 'Haftada 3 marta, 2 soatdan',
      intensityRu: '3 раза в неделю по 2 часа',
      descUz: 'Algoritmlash asoslari, C++ va Python tillarida mantiqiy fikrlash hamda muammolarni hal qilish ko\'nikmalari.',
      descRu: 'Основы алгоритмов, логическое мышление и решение задач на языках программирования C++ и Python.',
      stack: ['C++', 'Python Basics', 'Algorithms', 'Data Structures', 'Git basics'],
      programs: ['cpp', 'python', 'git'],
      audienceUz: 'Dasturlashga endigina kirib kelayotgan va mustahkam poydevor qurmoqchi bo\'lganlar.',
      audienceRu: 'Все, кто начинает свой путь в IT и хочет построить прочный фундамент.',
      syllabusUz: [
        'Algoritmlash va mantiqiy fikrlash asoslari',
        'C++ dasturlash tili sintaksisi va o\'zgaruvchilar',
        'Sikllar, shartlar va massivlar bilan ishlash',
        'Python tiliga kirish va asosiy operatorlar',
        'Git versiyalar nazorati tizimi bilan ishlash'
      ],
      syllabusRu: [
        'Основы алгоритмов и логического мышления',
        'Синтаксис языка программирования C++ и переменные',
        'Работа с циклами, условиями и массивами',
        'Введение в язык Python и базовые операторы',
        'Работа с системой контроля версий Git'
      ]
    },
    {
      id: 'frontend',
      category: 'dev',
      icon: <Code className="w-6 h-6 text-current" />,
      image: '/images/courses/frontend-development.webp',
      titleUz: 'Frontend dasturlash',
      titleRu: 'Frontend разработка',
      durationUz: '6 oy',
      durationRu: '6 месяцев',
      intensityUz: 'Haftada 3 marta, 2 soatdan + amaliyot',
      intensityRu: '3 раза в неделю по 2 часа + практика',
      descUz: 'Zamonaviy va moslashuvchan veb-saytlar va web-ilovalarni yaratish. HTML, CSS, JavaScript va React.',
      descRu: 'Создание современных, адаптивных веб-сайтов и веб-приложений. HTML, CSS, JavaScript и React.',
      stack: ['HTML5 & CSS3', 'JavaScript (ES6+)', 'ReactJS', 'Tailwind CSS', 'Git & GitHub', 'REST API'],
      programs: ['html', 'css', 'js', 'react', 'tailwind'],
      audienceUz: 'Veb-saytlarning ko\'rinishi va foydalanuvchi interfeysini yaratishga qiziquvchilar.',
      audienceRu: 'Те, кто хочет создавать визуальную часть и интерфейс веб-сайтов.',
      syllabusUz: [
        'HTML5 & CSS3 yordamida veb-sahifalar yaratish',
        'Responsive Web Design (Flexbox, Grid, Media Queries)',
        'JavaScript (ES6+) asoslari va DOM manipulyatsiyasi',
        'ReactJS freymvorkiga kirish, komponentlar va holatlar (States)',
        'API bilan ishlash va real loyihani joylashtirish (Hosting)'
      ],
      syllabusRu: [
        'Создание веб-страниц с помощью HTML5 и CSS3',
        'Адаптивный дизайн (Flexbox, Grid, Media Queries)',
        'Основы JavaScript (ES6+) и манипуляции с DOM',
        'Введение во фреймворк ReactJS, компоненты и состояния',
        'Работа с API и деплой реального проекта на хостинг'
      ]
    },
    {
      id: 'backend',
      category: 'dev',
      icon: <Database className="w-6 h-6 text-current" />,
      image: '/images/courses/backend-development.webp',
      titleUz: 'Backend dasturlash',
      titleRu: 'Backend разработка',
      durationUz: '6 oy',
      durationRu: '6 месяцев',
      intensityUz: 'Haftada 3 marta, 2 soatdan + amaliyot',
      intensityRu: '3 раза в неделю по 2 часа + практика',
      descUz: 'Veb-ilovalarning server qismi, ma\'lumotlar bazasi va xavfsizlik arxitekturasini loyihalash. Python, Django, PostgreSQL.',
      descRu: 'Проектирование серверной части веб-приложений, баз данных и архитектуры безопасности. Python, Django, PostgreSQL.',
      stack: ['Python', 'Django', 'FastAPI', 'PostgreSQL', 'Docker', 'Git', 'RESTful API'],
      programs: ['python', 'django', 'postgres', 'docker'],
      audienceUz: 'Ma\'lumotlar bilan ishlash, algoritmlar va tizim arxitekturasiga qiziquvchilar.',
      audienceRu: 'Те, кто интересуется работой с данными, алгоритмами и архитектурой систем.',
      syllabusUz: [
        'Python dasturlash tili va OOP (Obyektga yo\'naltirilgan dasturlash)',
        'Ma\'lumotlar bazasi bilan ishlash (PostgreSQL va SQL)',
        'Django Web Framework va MVC arxitekturasi',
        'Django REST Framework yordamida xavfsiz API yaratish',
        'Docker konteynerlashtirish va loyihani serverga yuklash (Deploy)'
      ],
      syllabusRu: [
        'Язык программирования Python и ООП',
        'Работа с базами данных (PostgreSQL и SQL)',
        'Django Web Framework и архитектура MVC',
        'Создание безопасных API с помощью Django REST Framework',
        'Контейнеризация в Docker и развертывание проекта на сервере'
      ]
    },
    {
      id: 'video_edit',
      category: 'media',
      icon: <Film className="w-6 h-6 text-current" />,
      image: '/images/courses/video-editing.webp',
      titleUz: 'Video montaj',
      titleRu: 'Видеомонтаж',
      durationUz: '3 oy',
      durationRu: '3 месяца',
      intensityUz: 'Haftada 3 marta, 2 soatdan',
      intensityRu: '3 раза в неделю по 2 часа',
      descUz: 'Kliplar, ijtimoiy tarmoqlar va YouTube uchun professional darajada video tahrirlash va rang berish.',
      descRu: 'Профессиональное редактирование, цветокоррекция и монтаж видео для клипов, соцсетей и YouTube.',
      stack: ['Adobe Premiere Pro', 'Adobe After Effects', 'Color Grading', 'Sound Design', 'Storytelling'],
      programs: ['premiere', 'aftereffects'],
      audienceUz: 'Video blogerlik, kinematografiya va reklama roliklari yaratishga qiziquvchilar.',
      audienceRu: 'Желающие создавать видеоблоги, рекламу и заниматься кинопроизводством.',
      syllabusUz: [
        'Adobe Premiere Pro dasturining interfeysi va asosiy asboblari',
        'Kadrlar ketma-ketligi, dinamik montaj va xronometraj',
        'Rang berish (Color Grading) va vizual effektlar bilan ishlash',
        'Ovoz bilan ishlash (Sound Design) va effektlar',
        'Adobe After Effects: oddiy animatsiyalar va titrlar'
      ],
      syllabusRu: [
        'Интерфейс и основные инструменты Adobe Premiere Pro',
        'Последовательность кадров, динамичный монтаж и тайминг',
        'Цветокоррекция (Color Grading) и визуальные эффекты',
        'Работа со звуком (Sound Design) и эффекты',
        'Adobe After Effects: простые анимации и титры'
      ]
    },
    {
      id: 'mobilography',
      category: 'media',
      icon: <Camera className="w-6 h-6 text-current" />,
      image: '/images/courses/mobilography.webp',
      titleUz: 'Mobilografiya',
      titleRu: 'Мобилография',
      durationUz: '2 oy',
      durationRu: '2 месяца',
      intensityUz: 'Haftada 3 marta, 2 soatdan',
      intensityRu: '3 раза в неделю по 2 часа',
      descUz: 'Faqatgina smartfon yordamida yuqori sifatli va trenddagi videolar, Reels va rasmlarni suratga olish va montaj qilish.',
      descRu: 'Съемка и монтаж качественных и трендовых видео, Reels и фотографий с помощью обычного смартфона.',
      stack: ['CapCut', 'Lightroom Mobile', 'Storytelling', 'Lighting composition', 'Reels algorithms'],
      programs: ['capcut', 'lightroom'],
      audienceUz: 'SMM mutaxassislari, tadbirkorlar va ijtimoiy tarmoqda faol bo\'lganlar.',
      audienceRu: 'SMM-специалисты, предприниматели и активные пользователи соцсетей.',
      syllabusUz: [
        'Kamera sozlamalari, kompozitsiya va yorug\'lik qoidalari',
        'Smartfonda suratga olish va fokuslash sirlari',
        'CapCut mobil ilovasida professional montaj qilish',
        'Musiqa tanlash, o\'tishlar (transitions) va trenddagi effektlar',
        'SMM asoslari: Videolarni joylashtirish va auditoriya yig\'ish'
      ],
      syllabusRu: [
        'Настройки камеры, композиция и правила освещения',
        'Секреты качественной съемки и фокуса на смартфоне',
        'Профессиональный монтаж в мобильном приложении CapCut',
        'Подбор музыки, переходы и трендовые эффекты',
        'Основы SMM: Публикация видео и привлечение аудитории'
      ]
    },
    {
      id: 'design',
      category: 'media',
      icon: <Palette className="w-6 h-6 text-current" />,
      image: '/images/courses/graphic-design.webp',
      titleUz: 'Grafik dizayn',
      titleRu: 'Графический дизайн',
      durationUz: '3 oy',
      durationRu: '3 месяца',
      intensityUz: 'Haftada 3 marta, 2 soatdan',
      intensityRu: '3 раза в неделю по 2 часа',
      descUz: 'Brending, bannerlar, reklama materiallari va ijtimoiy tarmoqlar uchun professional vizual dizayn yaratish.',
      descRu: 'Создание профессионального визуального дизайна для брендинга, баннеров, рекламы и соцсетей.',
      stack: ['Adobe Photoshop', 'Adobe Illustrator', 'Figma', 'Typography', 'Color Theory', 'Branding'],
      programs: ['photoshop', 'illustrator', 'figma'],
      audienceUz: 'Kreativ fikrlaydigan, chizish va brend uslubini yaratishga qiziquvchilar.',
      audienceRu: 'Креативные люди, желающие создавать фирменные стили и дизайн.',
      syllabusUz: [
        'Adobe Photoshop: Rastrli grafika bilan ishlash',
        'Adobe Illustrator: Vektorli grafika va logotiplar yaratish',
        'Figma: UI/UX dizayn va interfeys elementlari',
        'Brending: Firma uslubini yaratish qoidalari',
        'Taqdimot tayyorlash va buyurtmachilar bilan ishlash'
      ],
      syllabusRu: [
        'Adobe Photoshop: Работа с растровой графикой',
        'Adobe Illustrator: Создание векторной графики и логотипов',
        'Figma: UI/UX дизайн и элементы интерфейса',
        'Брендинг: Правила создания фирменного стиля',
        'Подготовка презентаций и работа с заказчиками'
      ]
    },
    {
      id: 'it_math',
      category: 'languages',
      icon: <PlusCircle className="w-6 h-6 text-current" />,
      image: '/images/courses/it-mathematics.webp',
      titleUz: 'IT Matematika',
      titleRu: 'IT Математика',
      durationUz: '6 oy',
      durationRu: '6 месяцев',
      intensityUz: 'Haftada 3 marta, 2 soatdan',
      intensityRu: '3 раза в неделю по 2 часа',
      descUz: 'Dasturlash uchun zarur bo\'lgan diskret matematika, mantiqiy fikrlash, tenglamalar va algoritmlar asoslari.',
      descRu: 'Дискретная математика, основы логики, уравнения и алгоритмы, необходимые для программирования.',
      stack: ['Discrete Math', 'Logic', 'Algebra', 'Geometry', 'Algorithms'],
      programs: ['algebra', 'geometry'],
      audienceUz: 'Bo\'lajak dasturchilar, maktab bitiruvchilari va mantiqiy fikrlashini kuchaytirmoqchi bo\'lganlar.',
      audienceRu: 'Будущие программисты, выпускники школ и те, кто хочет развить логическое мышление.',
      syllabusUz: [
        'Mantiqiy ifodalar va sanoq tizimlari',
        'Algebraik tenglamalar va funksiyalar',
        'Diskret matematika va to\'plamlar nazorati',
        'Geometrik kompozitsiyalar va vektorlar',
        'Algoritmlashda matematikaning o\'rni'
      ],
      syllabusRu: [
        'Логические выражения и системы счисления',
        'Алгебраические уравнения и функции',
        'Дискретная математика и теория множеств',
        'Геометрические композиции и векторы',
        'Роль математики в алгоритмизации'
      ]
    },
    {
      id: 'it_english_ielts',
      category: 'languages',
      icon: <Globe className="w-6 h-6 text-current" />,
      image: '/images/courses/english-language.webp',
      titleUz: 'IT English + IELTS',
      titleRu: 'IT English + IELTS',
      durationUz: '6 oy',
      durationRu: '6 месяцев',
      intensityUz: 'Haftada 3 marta, 1.5 soatdan',
      intensityRu: '3 раза в неделю по 1.5 часа',
      descUz: 'Ingliz tilida gapirish, eshitish va yozish ko\'nikmalarini oshirish hamda IELTS xalqaro sertifikatiga tayyorgarlik.',
      descRu: 'Развитие разговорных навыков английского языка, аудирования и письма, а также подготовка к IELTS.',
      stack: ['IT Vocabulary', 'Speaking & Listening', 'IELTS Writing', 'Mock Tests'],
      programs: ['ielts', 'grammar', 'speaking'],
      audienceUz: 'Chet tili darajasini oshirib, IT sohasida global ishlashni xohlovchilar.',
      audienceRu: 'Те, кто хочет повысить уровень языка для работы в глобальной IT сфере.',
      syllabusUz: [
        'IT sohasiga oid ingliz tili terminologiyasi',
        'IELTS imtihoni formati va Speaking strategiyalari',
        'Writing Task 1 va 2 yozish qoidalari',
        'Eshitish (Listening) va o\'qish (Reading) mashqlari',
        'Haftalik Mock Tests (imtihon simulyatsiyasi)'
      ],
      syllabusRu: [
        'Английская терминология в сфере IT',
        'Формат экзамена IELTS и стратегии Speaking',
        'Правила написания Writing Task 1 и 2',
        'Упражнения на аудирование и чтение',
        'Еженедельные Mock Tests'
      ]
    },
    {
      id: 'it_english_kids',
      category: 'languages',
      icon: <Globe className="w-6 h-6 text-current" />,
      image: '/images/courses/english-kids.webp',
      titleUz: 'IT English (kids)',
      titleRu: 'IT English (kids)',
      durationUz: '6 oy',
      durationRu: '6 месяцев',
      intensityUz: 'Haftada 3 marta, 1.5 soatdan',
      intensityRu: '3 раза в неделю по 1.5 часа',
      descUz: 'Bolalar uchun interaktiv va qiziqarli o\'yinlar orqali ingliz tilini o\'rganish va IT terminlari bilan tanishish.',
      descRu: 'Изучение английского языка для детей через интерактивные игры и знакомство с IT-терминами.',
      stack: ['Basic English', 'Conversational English', 'Interactive Games', 'IT Terms for kids'],
      programs: ['grammar', 'speaking'],
      audienceUz: 'Dasturlashga qiziquvchi maktab yoshidagi bolalar.',
      audienceRu: 'Дети школьного возраста, интересующиеся технологиями.',
      syllabusUz: [
        'Alifbo, raqamlar va asosiy so\'zlar',
        'Interaktiv o\'yinlar orqali gapirish mashqlari',
        'Kompyuterga oid sodda inglizcha terminlar',
        'Multfilmlar ko\'rish va muhokama qilish',
        'Bolalar uchun maxsus darslik va qo\'shiqlar'
      ],
      syllabusRu: [
        'Алфавит, цифры и базовые слова',
        'Разговорная практика через интерактивные игры',
        'Простые английские термины на тему компьютера',
        'Просмотр и обсуждение мультфильмов',
        'Специальные детские учебники и песни'
      ]
    },
    {
      id: 'comp_lit_kids',
      category: 'basic',
      icon: <Laptop className="w-6 h-6 text-current" />,
      image: '/images/courses/computer-literacy-kids.webp',
      titleUz: 'Kompyuter savodxonligi (kids)',
      titleRu: 'Компьютерная грамотность (kids)',
      durationUz: '2 oy',
      durationRu: '2 месяца',
      intensityUz: 'Haftada 3 marta, 1.5 soatdan',
      intensityRu: '3 раза в неделю по 1.5 часа',
      descUz: 'Bolalar uchun kompyuterdan to\'g\'ri foydalanish, Paint, yozish mashqlari va Scratch vizual dasturlash asoslari.',
      descRu: 'Обучение детей правильному использованию ПК, Paint, клавиатурным тренажерам и визуальному программированию Scratch.',
      stack: ['Computer Basics', 'Keyboard Typing', 'Paint Drawing', 'Scratch programming'],
      programs: ['windows', 'scratch', 'paint'],
      audienceUz: 'Kompyuter bilan tanishishni va mantiqiy fikrlashni boshlayotgan bolalar.',
      audienceRu: 'Дети, начинающие знакомство с компьютером и логическим мышлением.',
      syllabusUz: [
        'Kompyuterning asosiy qurilmalari va xavfsizlik',
        'Tezkor yozish va klaviatura mashqlari',
        'Paint va MS Office dasturlarida ishlash',
        'Scratch dasturida sodda o\'yinlar yaratish',
        'Mantiqiy jumboqlar va kompyuter savodxonligi'
      ],
      syllabusRu: [
        'Основные устройства компьютера и техника безопасности',
        'Быстрый набор текста и клавиатурные тренажеры',
        'Работа в MS Office и графическом редакторе Paint',
        'Создание простых игр в среде Scratch',
        'Логические задачи и компьютерная грамотность'
      ]
    },
    {
      id: 'robototexnika',
      category: 'dev',
      icon: <Award className="w-6 h-6 text-current" />,
      image: '/images/courses/robotics.webp',
      titleUz: 'Robototexnika',
      titleRu: 'Робототехника',
      durationUz: '3 oy',
      durationRu: '3 месяца',
      intensityUz: 'Haftada 3 marta, 2 soatdan',
      intensityRu: '3 раза в неделю по 2 часа',
      descUz: 'Arduino platformasi asosida elektronika, datchiklar va robotlarni loyihalash hamda dasturlash.',
      descRu: 'Проектирование и программирование роботов, электроники и датчиков на платформе Arduino.',
      stack: ['Arduino Uno', 'Sensors', 'Electronics basics', 'C++ coding', 'Robotics design'],
      programs: ['arduino', 'cpp'],
      audienceUz: 'Elektronika va o\'z qo\'llari bilan robotlar yasashga qiziquvchi yoshlar.',
      audienceRu: 'Молодежь, интересующаяся электроникой и сборкой роботов своими руками.',
      syllabusUz: [
        'Elektronika asoslari, sxemalar va tok kuchi',
        'Arduino platasi va datchiklar (sensorlar) bilan ishlash',
        'C++ tilida mikrocontrollerlarni dasturlash',
        'Aqlli uy tizimlari va avtomatlashtirish',
        'Mustaqil loyiha: Mobil robot yasash va ishga tushirish'
      ],
      syllabusRu: [
        'Основы электроники, схемы и сила тока',
        'Работа с платой Arduino и датчиками (сенсорами)',
        'Программирование микроконтроллеров на языке C++',
        'Системы "Умный дом" и автоматизация',
        'Самостоятельный проект: Создание и запуск мобильного робота'
      ]
    },
    {
      id: '3d',
      category: 'media',
      icon: <Palette className="w-6 h-6 text-current" />,
      image: '/images/courses/3d-modeling.webp',
      titleUz: '3D modelash',
      titleRu: '3D моделирование',
      durationUz: '3 oy',
      durationRu: '3 месяца',
      intensityUz: 'Haftada 3 marta, 2 soatdan',
      intensityRu: '3 раза в неделю по 2 часа',
      descUz: 'Blender dasturi yordamida 3D modellar, xarakterlar yaratish, tekstura berish va animatsiya qilish sirlari.',
      descRu: 'Секреты создания 3D моделей, персонажей, текстурирования и анимации с использованием программы Blender.',
      stack: ['Blender 3D', '3D Modeling', 'Sculpting', 'Texturing', 'Lighting & Render'],
      programs: ['blender'],
      audienceUz: 'O\'yin yaratish, interyer dizayn va 3D grafika sohasiga qiziquvchilar.',
      audienceRu: 'Интересующиеся созданием игр, дизайном интерьера и 3D-графикой.',
      syllabusUz: [
        'Blender dasturi interfeysi va asosiy asboblari',
        'Poligonal modelash va shakllar bilan ishlash',
        'Skulpting (haykaltaroshlik) va xarakterlar loyihalash',
        'Tekstura berish, materiallar va yorug\'lik sozlamalari',
        '3D animatsiya va sifatli vizualizatsiya (Render)'
      ],
      syllabusRu: [
        'Интерфейс программы Blender и основные инструменты',
        'Полигональное моделирование и работа с формами',
        'Скульптинг и проектирование персонажей',
        'Текстурирование, настройка материалов и освещения',
        '3D-анимация и качественная визуализация (Рендер)'
      ]
    },
    {
      id: 'foreign_languages',
      category: 'languages',
      icon: <Globe className="w-6 h-6 text-current" />,
      image: '/images/courses/foreign-languages.webp',
      titleUz: 'Chet tillari',
      titleRu: 'Иностранные языки',
      durationUz: '3 oy',
      durationRu: '3 месяца',
      intensityUz: 'Haftada 3 marta, 1.5 soatdan',
      intensityRu: '3 раза в неделю по 1.5 часа',
      descUz: 'Nemis, Rus va boshqa chet tillarini gapirish va muloqot qilish ko\'nikmalarini noldan boshlab o\'rganish.',
      descRu: 'Изучение немецкого, русского и других иностранных языков с нуля для общения и разговорной практики.',
      stack: ['Grammar', 'Vocabulary', 'Speaking', 'Listening'],
      programs: ['grammar', 'speaking'],
      audienceUz: 'Chet ellik mijozlar bilan ishlash yoki chet elda o\'qish/ishlash niyatida bo\'lganlar.',
      audienceRu: 'Желающие учиться или работать за рубежом, либо общаться с иностранными клиентами.',
      syllabusUz: [
        'Tanlangan chet tili alifbosi va o\'qish qoidalari',
        'Kundalik muloqot uchun zarur bo\'lgan asosiy mavzular',
        'Grammatik qoidalar va gap tuzish mashqlari',
        'Eshitish (Listening) va tushunish mashqlari',
        'Erkin so\'zlashuv mashg\'ulotlari (Speaking sessions)'
      ],
      syllabusRu: [
        'Алфавит и правила чтения выбранного языка',
        'Основные разговорные темы для повседневного общения',
        'Грамматические правила и построение предложений',
        'Упражнения на аудирование и понимание речи',
        'Разговорные сессии для свободного общения'
      ]
    },
    {
      id: 'smm',
      category: 'media',
      icon: <Layers className="w-6 h-6 text-current" />,
      image: '/images/courses/smm-targeting.webp',
      titleUz: 'SMM va Targetologiya',
      titleRu: 'SMM и Таргетинг',
      durationUz: '3 oy',
      durationRu: '3 месяца',
      intensityUz: 'Haftada 3 marta, 2 soatdan',
      intensityRu: '3 раза в неделю по 2 часа',
      descUz: 'Ijtimoiy tarmoqlarda brendlarni targ\'ib qilish, reklama kampaniyalarini sozlash va SMM strategiyasini yaratish.',
      descRu: 'Продвижение брендов в социальных сетях, настройка таргетированной рекламы и создание SMM-стратегий.',
      stack: ['Targeting', 'Content Plan', 'Copywriting', 'Budgeting', 'Analytics'],
      programs: ['figma', 'smm', 'targeting'],
      audienceUz: 'Brend egalari, ijtimoiy tarmoq adminlari va targetolog bo\'lishni xohlovchilar.',
      audienceRu: 'Владельцы бизнеса, администраторы соцсетей и желающие стать таргетологами.',
      syllabusUz: [
        'SMM asoslari va ijtimoiy tarmoqlar algoritmlari',
        'Kopirayting va kontent-reja (Content Plan) tuzish',
        'Figma yordamida postlar uchun vizual dizayn yaratish',
        'Facebook Ads Manager va targetlangan reklama sozlamalari',
        'Reklama tahlili (Analytics) va natijalarni optimallashtirish'
      ],
      syllabusRu: [
        'Основы SMM и алгоритмы социальных сетей',
        'Копирайтинг и составление контент-плана',
        'Создание визуального дизайна для постов в Figma',
        'Facebook Ads Manager и настройки таргетированной рекламы',
        'Анализ рекламы (Analytics) и оптимизация результатов'
      ]
    }
  ];

  const filterTabs = [
    { id: 'all', labelUz: 'Barchasi', labelRu: 'Все курсы' },
    { id: 'dev', labelUz: 'Dasturlash', labelRu: 'Программирование' },
    { id: 'media', labelUz: 'Dizayn & Media', labelRu: 'Дизайн и медиа' },
    { id: 'languages', labelUz: 'Tillar & Fanlar', labelRu: 'Языки и науки' }
  ];

  const techIconMeta = {
    windows: { label: 'Windows OS', src: '/images/tech/windows.webp' },
    word: { label: 'Microsoft Word', src: '/images/tech/word.webp' },
    excel: { label: 'Microsoft Excel', src: '/images/tech/excel.webp' },
    powerpoint: { label: 'Microsoft PowerPoint', src: '/images/tech/powerpoint.webp' },
    c: { label: 'C Language', src: '/images/tech/c.webp' },
    cpp: { label: 'C++', src: '/images/tech/cpp.webp' },
    python: { label: 'Python', src: '/images/tech/python.webp' },
    git: { label: 'Git', src: '/images/tech/git.webp' },
    html: { label: 'HTML5', src: '/images/tech/html.webp' },
    css: { label: 'CSS3', src: '/images/tech/css.webp' },
    js: { label: 'JavaScript', src: '/images/tech/js.webp' },
    react: { label: 'ReactJS', src: '/images/tech/react.webp' },
    tailwind: { label: 'Tailwind CSS', src: '/images/tech/tailwind.webp' },
    django: { label: 'Django', src: '/images/tech/django.webp' },
    postgres: { label: 'PostgreSQL', src: '/images/tech/postgres.webp' },
    docker: { label: 'Docker', src: '/images/tech/docker.webp' },
    premiere: { label: 'Adobe Premiere Pro', src: '/images/tech/premiere.webp' },
    aftereffects: { label: 'Adobe After Effects', src: '/images/tech/aftereffects.webp' },
    capcut: { label: 'CapCut', src: '/images/tech/capcut.webp' },
    lightroom: { label: 'Adobe Lightroom', src: '/images/tech/lightroom.webp' },
    photoshop: { label: 'Adobe Photoshop', src: '/images/tech/photoshop.webp' },
    illustrator: { label: 'Adobe Illustrator', src: '/images/tech/illustrator.webp' },
    figma: { label: 'Figma', src: '/images/tech/figma.webp' },
    algebra: { label: 'Algebra', src: '/images/tech/algebra.webp' },
    geometry: { label: 'Geometry', src: '/images/tech/geometry.webp' },
    ielts: { label: 'IELTS', src: '/images/tech/ielts.webp' },
    grammar: { label: 'Grammar', src: '/images/tech/grammar.webp' },
    speaking: { label: 'Speaking Practice', src: '/images/tech/speaking.webp' },
    scratch: { label: 'Scratch', src: '/images/tech/scratch.webp' },
    paint: { label: 'Paint / Drawing', src: '/images/tech/paint.webp' },
    arduino: { label: 'Arduino', src: '/images/tech/arduino.webp' },
    blender: { label: 'Blender 3D', src: '/images/tech/blender.webp' },
    smm: { label: 'SMM', src: '/images/tech/smm.webp' },
    targeting: { label: 'Facebook Ads / Targeting', src: '/images/tech/targeting.webp' },
  };

  const getProgramIcon = (name) => {
    const tech = techIconMeta[name];
    if (!tech) return null;

    return (
      <span
        key={name}
        title={tech.label}
        className="w-9 h-9 inline-flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 hover:scale-110"
      >
        <img
          src={tech.src}
          alt={tech.label}
          width={96}
          height={96}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain drop-shadow-xs"
        />
      </span>
    );
  };

  const getCategoryStyles = (category) => {
    switch (category) {
      case 'basic':
        return 'border-t-blue-500 hover:border-t-blue-600 bg-gradient-to-br from-[#F0F2F5] to-blue-50/50 hover:to-blue-100/60 shadow-blue-550/5';
      case 'dev':
        return 'border-t-itpark hover:border-t-itpark-dark bg-gradient-to-br from-[#F0F2F5] to-[#7dba28]/6 hover:to-[#7dba28]/10 shadow-itpark/5';
      case 'media':
        return 'border-t-purple-500 hover:border-t-purple-600 bg-gradient-to-br from-[#F0F2F5] to-purple-50/50 hover:to-purple-100/60 shadow-purple-550/5';
      case 'languages':
        return 'border-t-amber-500 hover:border-t-amber-600 bg-gradient-to-br from-[#F0F2F5] to-amber-50/50 hover:to-amber-100/60 shadow-amber-550/5';
      default:
        return 'border-t-slate-300 bg-[#F0F2F5]';
    }
  };

  const filteredCourses = activeTab === 'all' 
    ? coursesData 
    : coursesData.filter(c => c.category === activeTab || (activeTab === 'languages' && c.category === 'basic'));

  const visibleCourses = showAll ? filteredCourses : filteredCourses.slice(0, 6);

  return (
    <section id="courses" className="py-20 bg-slate-50 relative border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            {t.sectionTitle} <span className="text-itpark-dark">{t.sectionTitleColor}</span>
          </h2>
          <p className="text-slate-600 mt-4 leading-relaxed">
            {t.sectionSub}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setShowAll(false); }}
              className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                activeTab === tab.id
                  ? 'bg-itpark border-itpark text-white shadow-md shadow-itpark/10'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-350'
              }`}
            >
              {language === 'uz' ? tab.labelUz : tab.labelRu}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleCourses.map((course) => (
            <div
              key={course.id}
              className={`glass-card rounded-2xl p-6 flex flex-col justify-between border-t-4 transition-all duration-300 hover:shadow-lg group ${getCategoryStyles(course.category)}`}
            >
              <div>
                {course.image ? (
                  // Inline split layout for cards with a 3D illustration
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex-1 pr-2">
                        {/* Header of card (Duration) */}
                        <div className="flex items-center mb-4">
                          <div className="flex items-center space-x-1.5 text-xs text-slate-700 font-semibold bg-white border border-slate-200/80 px-3 py-1 rounded-full shadow-xs">
                            <Clock className="w-3.5 h-3.5 text-itpark-dark" />
                            <span>{language === 'uz' ? course.durationUz : course.durationRu}</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 hover:text-itpark-dark transition-colors leading-tight">
                          {language === 'uz' ? course.titleUz : course.titleRu}
                        </h3>
                      </div>

                      {/* 3D Transparent Illustration */}
                      <div className="w-32 aspect-[4/3] sm:w-36 shrink-0 ml-3 transition-transform duration-500 group-hover:scale-108 group-hover:rotate-2">
                        <img
                          src={course.image}
                          alt={
                            language === 'uz'
                              ? `${course.titleUz} kursi uchun 3D illustratsiya`
                              : `3D иллюстрация для курса ${course.titleRu}`
                          }
                          width={600}
                          height={450}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain filter drop-shadow-sm"
                        />
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-slate-600 text-base leading-relaxed mb-5 mt-3">
                      {language === 'uz' ? course.descUz : course.descRu}
                    </p>
                  </div>
                ) : (
                  // Normal Layout for other courses
                  <div>
                    {/* Header of card */}
                    <div className="flex items-center mb-5">
                      <div className="flex items-center space-x-1.5 text-sm text-slate-700 font-semibold bg-white border border-slate-200/80 px-3 py-1.5 rounded-full shadow-xs">
                        <Clock className="w-3.5 h-3.5 text-itpark-dark" />
                        <span>{language === 'uz' ? course.durationUz : course.durationRu}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 hover:text-itpark-dark transition-colors">
                      {language === 'uz' ? course.titleUz : course.titleRu}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-slate-600 text-base leading-relaxed mb-5">
                      {language === 'uz' ? course.descUz : course.descRu}
                    </p>
                  </div>
                )}

                {/* Programs taught */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {course.programs.map((prog) => getProgramIcon(prog))}
                </div>
              </div>

              {/* Action */}
              <div className="border-t border-slate-200 pt-5 flex items-center justify-between mt-auto">
                <button
                  onClick={() => onSelectCourse(course)}
                  className="text-base font-bold text-itpark-dark hover:text-itpark transition-colors flex items-center space-x-1"
                >
                  <span>{t.btnDetails}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href="#contact"
                  className="bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 text-sm font-bold px-4 py-2.5 rounded-lg transition-all"
                >
                  {t.btnRegister}
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Show All Button */}
        {filteredCourses.length > 6 && !showAll && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setShowAll(true)}
              className="bg-itpark hover:bg-itpark-dark text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-itpark/10 hover:shadow-itpark/30 transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              {language === 'uz' ? "Barcha kurslarni ko'rish" : 'Показать все курсы'}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
