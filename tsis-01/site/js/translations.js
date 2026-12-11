/* Все тексты сайта: kk, ru, en. Никаких текстов в HTML. */
const translations = {
  kk: {
    "meta": {
      "title": "Естай Али - жеке сайт",
      "description": "Естай Алидің жеке сайты - KBTU студенты: білім, өтілген пәндер, оқу жобалары, жетістіктер және байланыстар."
    },
    "header": { "name": "Yestay Ali" },
    "hero": {
      "subtitle": "KBTU-да 3-курс студенті · Компьютерлік технологиялар және бағдарламалық қамтамасыз ету"
    },
    "lang": { "kk": "KK", "ru": "RU", "en": "EN" },
    "aria": {
      "mainNav": "Негізгі навигация",
      "langSwitch": "Тіл таңдауы",
      "menuOpen": "Мәзірді ашу",
      "menuClose": "Мәзірді жабу",
      "technologies": "Технологиялар",
      "backToTop": "Жоғарыға қайту"
    },
    "nav": {
      "about": "Мен туралы",
      "education": "Білім",
      "subjects": "Өтілген пәндер",
      "projects": "Жобалар",
      "achievements": "Жетістіктер мен хобби",
      "plans": "Болашақ жоспарлар",
      "contacts": "Байланыстар"
    },
    "about": {
      "title": "Мен туралы",
      "text1": "Менің атым - Естай Али. Мен KBTU-да «Компьютерлік технологиялар және бағдарламалық қамтамасыз ету» бакалавриат бағдарламасының 3-курс студентімін.",
      "text2": "IT саласын таңдадым, себебі мектептегі айналамдағылардың бәрі бағдарламалауға қызығатын, ал мектептегі соңғы жылдарымда бұл сала қарқынды дамыды. Бұл мамандықты іштей сезіп таңдадым деуге болады.",
      "text3": "11-сыныпта бейіндік пәндерім информатика мен математика болды. Информатикадан әлдеқайда күштірек екенімді білгендіктен, жыл бойы математикаға көбірек дайындалдым.",
      "text4": "Бағдарламалаудың маған ұнайтыны - еркіндік: кодты дұрыс жазсаң, қалаған нәрсеңді жасай аласың. Сондай-ақ бәрі қалай жұмыс істейтінін түсіну маған қызық."
    },
    "education": {
      "title": "Білім",
      "university": "KBTU (Қазақ-Британ техникалық университеті)",
      "program": "«Компьютерлік технологиялар және бағдарламалық қамтамасыз ету» бакалавриаты",
      "year": "3-курс (5-семестр)",
      "schoolLabel": "Алдыңғы мектеп:",
      "school": "Secondary Technical Gymnasium"
    },
    "subjects": {
      "title": "Өтілген пәндер",
      "s1": { "name": "Programming Principles 1", "desc": "Бағдарламалау негіздері: айнымалылар, шарттар, циклдер және қарапайым бағдарламалар жазу." },
      "s2": { "name": "Programming Principles 2", "desc": "Бағдарламалауды тереңірек меңгеру: функциялар, негізгі деректер құрылымдары және ауқымды тапсырмалар." },
      "s3": { "name": "Calculus 1", "desc": "Шектер, туындылар және интегралдау негіздері." },
      "s4": { "name": "Calculus 2", "desc": "Жоғары деңгейдегі интегралдар, қатарлар және бірнеше айнымалы функциялар." },
      "s5": { "name": "Linear Algebra for Engineers", "desc": "Матрицалар, векторлар, сызықтық теңдеулер жүйелері және олардың инженерлік қолданылуы." },
      "s6": { "name": "Information and Communication Technology", "desc": "Компьютер негіздері, кеңселік құралдар, желілер және интернет-технологиялар." },
      "s7": { "name": "Discrete Structures", "desc": "Логика, жиындар, графтар және комбинаторика - информатиканың математикалық негізі." },
      "s8": { "name": "Statistics", "desc": "Деректерді жинау және талдау, ықтималдық және статистикалық әдістер." },
      "s9": { "name": "Databases", "desc": "Реляциялық деректер моделі, SQL тілі және деректер қорын жобалау." },
      "s10": { "name": "Algorithms and Data Structures", "desc": "Классикалық алгоритмдер, күрделілікті бағалау және негізгі деректер құрылымдары." },
      "s11": { "name": "Web Development", "desc": "HTML, CSS, JavaScript және веб-беттер мен қосымшалар жасау." },
      "s12": { "name": "Operating Systems and System Programming", "desc": "Операциялық жүйелердің жұмысы: процестер, жад және төменгі деңгейдегі бағдарламалау." },
      "s13": { "name": "Object-Oriented Programming and Design", "desc": "Кластар, объектілер және бағдарламаны оңай қолдауға арналған жобалау принциптері мен үлгілері." }
    },
    "projects": {
      "title": "Жобалар",
      "intro": "Оқу жобалары ИИ-көмекшісімен орындалды; мен кодты тексердім, тесттеп және түзеттім.",
      "p1": {
        "title": "Smart Campus: бөлме каталогы және сүзгі",
        "desc": "Бөлмелердің бос тұруын тексеру: 4+ бөлмеден тұратын каталог, сыйымдылық пен жабдық бойынша сүзгі; жоба модульдерге бөлінген, 10+ автоматты тест бар.",
        "tech": "React, TypeScript, Vite, Vitest"
      },
      "p2": {
        "title": "Smart Campus: тәуекелдерді шолу және рефакторинг",
        "desc": "Жобаның аудиты: тәуекелдерді табу, ИИ-шолушының ескертулерін тексеру, екі нақты мәселені түзету, AGENTS.md нұсқаулар файлы.",
        "tech": "React, TypeScript, Vitest"
      },
      "p3": {
        "title": "Smart Campus: «Бос тұруды түсіндіру»",
        "desc": "Тексерудің шешімін бір сөйлеммен түсіндіретін батырма: (мок) тіл моделіне адаптер арқылы, қосымша мәтінмен; ИИ-агенттің код шолуы.",
        "tech": "React, TypeScript, Vitest"
      },
      "p4": {
        "title": "Smart Campus: код және low-code",
        "desc": "Бір функция екі рет жасалды - кодта және Google Sheets-те, 8 ортақ тестпен тексерілді; еңбек шығыны мен қауіпсіздік бойынша салыстыру.",
        "tech": "React, TypeScript, Google Sheets"
      },
      "p5": {
        "title": "Кеш тапсыру калькуляторы",
        "desc": "Қорытынды бағаны кеш тапсыру штрафымен есептейтін калькулятор; кодта және Google Sheets-те жасалған, ИИ-шолу және екі түзетумен.",
        "tech": "HTML, JavaScript, Google Sheets"
      }
    },
    "achievements": {
      "title": "Жетістіктер мен хобби",
      "listTitle": "Жетістіктер",
      "a1": "Шахматтан бірінші разряд. Шахматқа бала кезімнен қызығамын: бұл әрі қарапайым, әрі күрделі ойындардың бірі.",
      "a2": "Жүзу - бала кезімнен, әуесқой деңгейде.",
      "a3": "Бастауыш сыныптарда ментальді арифметика - курсты аяқтағаны туралы сертификат.",
      "a4": "Жоғары сыныптарда алғашқы ақшамды таптым: танымал брендтердің киімдерін АҚШ-тан тапсырыс беріп, Қазақстанда қайта саттым.",
      "a5": "2-курста логист болып жұмыс істедім, бірақ жұмыс оқуыма кедергі болғандықтан, ұзақ істемедім.",
      "hobbiesTitle": "Хобби",
      "h1": "Атпен жүру - 11-сыныптың соңынан бастап, әуесқой деңгейде.",
      "h2": "Гольф - 1-курстың соңынан бастап: отбасымызбен көшкеннен кейін гольф-клубқа жақын тұрдық, достарыммен байқап көрдік, маған ұнады."
    },
    "plans": {
      "title": "Болашақ жоспарлар",
      "text": "Қазір басты мақсатым - 3-курсты бітіру. 4-курста жездемның IT-компаниясында жұмыс істеуді жоспарлап отырмын. Содан кейін Германияда «бағдарламалық қамтамасыз етуді әзірлеу және инженерия» бағыты бойынша магистратураға түскім келеді, себебі онда IT саласы мықты. Елге оралған соң өз ісімді ашып, қатар жездемның компаниясында жұмыс істегім келеді."
    },
    "contacts": {
      "title": "Байланыстар",
      "github": "GitHub:",
      "githubLink": "github.com/YestayyAli",
      "email": "Университеттік пошта:",
      "emailLink": "a_yestay@kbtu.kz"
    },
    "footer": {
      "privacy": "Сайт жеке деректерді жинамайды және cookies, аналитика немесе жарнаманы қолданбайды; браузердің localStorage-інде тек таңдалған тіл сақталады; телефон нөмірі, үй мекенжайы және студенттік билет нөмірі жарияланбайды."
    },
    "notFound": {
      "title": "Бет табылмады — Естай Алидің жеке сайты",
      "description": "Сіз іздеген бет табылмады. Ол жоқ немесе басқа мекенжайға көшірілген.",
      "heading": "Бет табылмады",
      "message": "Бұл бет жоқ немесе оның мекенжайы өзгертілген.",
      "home": "Басты бет",
      "backHome": "Басты бетке оралу"
    }
  },

  ru: {
    "meta": {
      "title": "Естай Али - персональный сайт",
      "description": "Персональный сайт Естая Али - студента KBTU: образование, предметы, учебные проекты, достижения и контакты."
    },
    "header": { "name": "Yestay Ali" },
    "hero": {
      "subtitle": "Студент 3-го курса KBTU · Компьютерные технологии и программное обеспечение"
    },
    "lang": { "kk": "KK", "ru": "RU", "en": "EN" },
    "aria": {
      "mainNav": "Основная навигация",
      "langSwitch": "Выбор языка",
      "menuOpen": "Открыть меню",
      "menuClose": "Закрыть меню",
      "technologies": "Технологии",
      "backToTop": "Вернуться наверх"
    },
    "nav": {
      "about": "Обо мне",
      "education": "Образование",
      "subjects": "Пройденные предметы",
      "projects": "Проекты",
      "achievements": "Достижения и хобби",
      "plans": "Планы на будущее",
      "contacts": "Контакты"
    },
    "about": {
      "title": "Обо мне",
      "text1": "Меня зовут Естай Али. Я студент 3 курса KBTU по программе бакалавриата «Компьютерные технологии и программное обеспечение».",
      "text2": "IT я выбрал, потому что всё моё школьное окружение интересовалось программированием, а в мои последние школьные годы эта сфера стремительно росла. Можно сказать, что я выбрал эту специальность на подсознательном уровне.",
      "text3": "В 11 классе профильными предметами у меня были информатика и математика. Весь год я больше готовился к математике, понимая, что информатика у меня намного сильнее.",
      "text4": "В программировании мне нравится свобода действий: можно создать что угодно, главное - правильно написать код. А ещё мне увлекательно разбираться, как всё устроено."
    },
    "education": {
      "title": "Образование",
      "university": "KBTU (Казахско-Британский технический университет)",
      "program": "Бакалавриат «Компьютерные технологии и программное обеспечение»",
      "year": "3-й курс (5-й семестр)",
      "schoolLabel": "Предыдущая школа:",
      "school": "Secondary Technical Gymnasium"
    },
    "subjects": {
      "title": "Пройденные предметы",
      "s1": { "name": "Programming Principles 1", "desc": "Основы программирования: переменные, условия, циклы и написание простых программ." },
      "s2": { "name": "Programming Principles 2", "desc": "Углублённая практика программирования: функции, базовые структуры данных и более крупные задания." },
      "s3": { "name": "Calculus 1", "desc": "Пределы, производные и основы интегрального исчисления." },
      "s4": { "name": "Calculus 2", "desc": "Интегралы более высокого уровня, ряды и функции нескольких переменных." },
      "s5": { "name": "Linear Algebra for Engineers", "desc": "Матрицы, векторы и системы линейных уравнений с инженерными приложениями." },
      "s6": { "name": "Information and Communication Technology", "desc": "Основы устройства компьютеров, офисные инструменты, сети и интернет-технологии." },
      "s7": { "name": "Discrete Structures", "desc": "Логика, множества, графы и комбинаторика - математическая основа информатики." },
      "s8": { "name": "Statistics", "desc": "Сбор и анализ данных, вероятность и статистические методы." },
      "s9": { "name": "Databases", "desc": "Реляционные модели данных, язык SQL и проектирование баз данных." },
      "s10": { "name": "Algorithms and Data Structures", "desc": "Классические алгоритмы, оценка сложности и основные структуры данных." },
      "s11": { "name": "Web Development", "desc": "HTML, CSS, JavaScript и создание веб-страниц и приложений." },
      "s12": { "name": "Operating Systems and System Programming", "desc": "Устройство операционных систем: процессы, память и низкоуровневое программирование." },
      "s13": { "name": "Object-Oriented Programming and Design", "desc": "Классы, объекты, принципы и шаблоны проектирования для удобного сопровождения кода." }
    },
    "projects": {
      "title": "Проекты",
      "intro": "Учебные проекты, выполненные с помощью ИИ-ассистента; я проверял, тестировал и исправлял код.",
      "p1": {
        "title": "Smart Campus: каталог комнат и фильтр",
        "desc": "Проверка доступности комнат с каталогом из 4+ комнат, фильтрацией по вместимости и оборудованию; проект разделён на модули, есть 10+ автоматических тестов.",
        "tech": "React, TypeScript, Vite, Vitest"
      },
      "p2": {
        "title": "Smart Campus: обзор рисков и рефакторинг",
        "desc": "Аудит проекта: поиск рисков, проверка замечаний ИИ-ревьюера, исправление двух реальных проблем, файл инструкций AGENTS.md.",
        "tech": "React, TypeScript, Vitest"
      },
      "p3": {
        "title": "Smart Campus: «Объяснить доступность»",
        "desc": "Кнопка, которая одним предложением объясняет решение проверялки через адаптер к (моковой) языковой модели с резервным текстом; ревью кода ИИ-агентом.",
        "tech": "React, TypeScript, Vitest"
      },
      "p4": {
        "title": "Smart Campus: код против low-code",
        "desc": "Одна и та же функция, реализованная дважды - в коде и в Google Sheets, проверенная 8 общими тестами; сравнение по трудозатратам и безопасности.",
        "tech": "React, TypeScript, Google Sheets"
      },
      "p5": {
        "title": "Калькулятор поздней сдачи",
        "desc": "Калькулятор итоговой оценки со штрафом за позднюю сдачу, реализованный в коде и в Google Sheets, с ИИ-ревью и двумя исправлениями.",
        "tech": "HTML, JavaScript, Google Sheets"
      }
    },
    "achievements": {
      "title": "Достижения и хобби",
      "listTitle": "Достижения",
      "a1": "Первый разряд по шахматам. Шахматами увлекаюсь с детства: это одна из немногих игр, которая одновременно простая и сложная.",
      "a2": "Плавание - с детства, на любительском уровне.",
      "a3": "Ментальная арифметика в младших классах - сертификат об окончании курса.",
      "a4": "В старших классах заработал первые деньги: заказывал одежду известных брендов из США и перепродавал её в Казахстане.",
      "a5": "На 2 курсе работал логистом, но недолго, так как работа мешала учёбе.",
      "hobbiesTitle": "Хобби",
      "h1": "Верховая езда - с конца 11 класса, на любительском уровне.",
      "h2": "Гольф - с конца 1 курса: после переезда мы с семьёй жили недалеко от гольф-клуба, решили попробовать с друзьями, и мне понравилось."
    },
    "plans": {
      "title": "Планы на будущее",
      "text": "Сейчас моя главная цель - окончить 3 курс. На 4 курсе я планирую работать в IT-компании моего дяди. Затем хочу поступить в магистратуру в Германии по направлению «разработка и инженерия программного обеспечения», потому что там сильное IT-направление. Вернувшись, хочу открыть своё дело и параллельно работать в компании дяди."
    },
    "contacts": {
      "title": "Контакты",
      "github": "GitHub:",
      "githubLink": "github.com/YestayyAli",
      "email": "Университетская почта:",
      "emailLink": "a_yestay@kbtu.kz"
    },
    "footer": {
      "privacy": "Сайт не собирает персональные данные и не использует cookies, аналитику или рекламу; в localStorage браузера сохраняется только выбранный язык; телефон, домашний адрес и номер студенческого билета не публикуются."
    },
    "notFound": {
      "title": "Страница не найдена — персональный сайт Естая Али",
      "description": "Запрошенная страница не найдена. Возможно, она не существует или была перемещена.",
      "heading": "Страница не найдена",
      "message": "Такой страницы не существует или она была перемещена.",
      "home": "Главная",
      "backHome": "Вернуться на главную"
    }
  },

  en: {
    "meta": {
      "title": "Yestay Ali - personal website",
      "description": "Personal website of Yestay Ali, a KBTU student: education, completed subjects, course projects, achievements and contacts."
    },
    "header": { "name": "Yestay Ali" },
    "hero": {
      "subtitle": "3rd-year student at KBTU · Computer technologies and software"
    },
    "lang": { "kk": "KK", "ru": "RU", "en": "EN" },
    "aria": {
      "mainNav": "Main navigation",
      "langSwitch": "Language selection",
      "menuOpen": "Open menu",
      "menuClose": "Close menu",
      "technologies": "Technologies",
      "backToTop": "Back to top"
    },
    "nav": {
      "about": "About me",
      "education": "Education",
      "subjects": "Completed subjects",
      "projects": "Projects",
      "achievements": "Achievements and hobbies",
      "plans": "Future plans",
      "contacts": "Contacts"
    },
    "about": {
      "title": "About me",
      "text1": "My name is Yestay Ali. I am a 3rd-year student at KBTU, in the bachelor program “Computer technologies and software”.",
      "text2": "I chose IT because everyone around me at school was interested in programming, and in my last school years the field was growing fast. You could say I chose this major subconsciously.",
      "text3": "In 11th grade my specialised subjects were informatics and mathematics. I spent the whole year preparing for mathematics, knowing that I was much stronger in informatics.",
      "text4": "What I like about programming is the freedom: you can create anything you want, as long as you write the code correctly. I also find it exciting to figure out how things work."
    },
    "education": {
      "title": "Education",
      "university": "KBTU (Kazakh-British Technical University)",
      "program": "Bachelor program “Computer technologies and software”",
      "year": "3rd year (5th semester)",
      "schoolLabel": "Previous school:",
      "school": "Secondary Technical Gymnasium"
    },
    "subjects": {
      "title": "Completed subjects",
      "s1": { "name": "Programming Principles 1", "desc": "Programming basics: variables, conditions, loops and writing simple programs." },
      "s2": { "name": "Programming Principles 2", "desc": "Deeper programming practice: functions, basic data structures and larger assignments." },
      "s3": { "name": "Calculus 1", "desc": "Limits, derivatives and the basics of integration." },
      "s4": { "name": "Calculus 2", "desc": "Advanced integration, series and functions of several variables." },
      "s5": { "name": "Linear Algebra for Engineers", "desc": "Matrices, vectors and systems of linear equations with engineering applications." },
      "s6": { "name": "Information and Communication Technology", "desc": "Computer basics, office tools, networks and internet technologies." },
      "s7": { "name": "Discrete Structures", "desc": "Logic, sets, graphs and combinatorics - the mathematical basis of computer science." },
      "s8": { "name": "Statistics", "desc": "Collecting and analysing data, probability and statistical methods." },
      "s9": { "name": "Databases", "desc": "Relational data models, SQL and database design." },
      "s10": { "name": "Algorithms and Data Structures", "desc": "Classic algorithms, complexity analysis and core data structures." },
      "s11": { "name": "Web Development", "desc": "HTML, CSS, JavaScript and building web pages and applications." },
      "s12": { "name": "Operating Systems and System Programming", "desc": "How operating systems work: processes, memory and low-level programming." },
      "s13": { "name": "Object-Oriented Programming and Design", "desc": "Classes, objects and design principles and patterns for maintainable software." }
    },
    "projects": {
      "title": "Projects",
      "intro": "Course projects made with an AI assistant; I reviewed, tested and fixed the code.",
      "p1": {
        "title": "Smart Campus: room catalog and filter",
        "desc": "A room availability checker with a catalog of 4+ rooms filtered by capacity and equipment, split into modules, with 10+ automated tests.",
        "tech": "React, TypeScript, Vite, Vitest"
      },
      "p2": {
        "title": "Smart Campus: risk review and refactor",
        "desc": "An audit of the project: finding risks, checking an AI reviewer's findings, fixing two real problems, an AGENTS.md instruction file.",
        "tech": "React, TypeScript, Vitest"
      },
      "p3": {
        "title": "Smart Campus: “Explain availability”",
        "desc": "A button that explains the checker's decision in one sentence through an adapter to a (mock) language model with a fallback text; an AI agent code review.",
        "tech": "React, TypeScript, Vitest"
      },
      "p4": {
        "title": "Smart Campus: code vs low-code",
        "desc": "The same feature built twice, in code and in Google Sheets, checked with 8 shared tests, compared by effort and security.",
        "tech": "React, TypeScript, Google Sheets"
      },
      "p5": {
        "title": "Late Submission Calculator",
        "desc": "A calculator of the final score with a late-submission penalty, built in code and in Google Sheets, with an AI review and two fixes.",
        "tech": "HTML, JavaScript, Google Sheets"
      }
    },
    "achievements": {
      "title": "Achievements and hobbies",
      "listTitle": "Achievements",
      "a1": "First category in chess. I have played chess since childhood: it is one of the few games that is simple and complex at the same time.",
      "a2": "Swimming - since childhood, at an amateur level.",
      "a3": "Mental arithmetic in primary school - a certificate of course completion.",
      "a4": "In high school I earned my first money: I ordered clothes of well-known brands from the USA and resold them in Kazakhstan.",
      "a5": "In my 2nd year I worked as a logistics specialist, but not for long, because the job got in the way of my studies.",
      "hobbiesTitle": "Hobbies",
      "h1": "Horse riding - since the end of 11th grade, at an amateur level.",
      "h2": "Golf - since the end of my 1st year: after my family moved, we lived near a golf club; my friends and I decided to try it, and I liked it."
    },
    "plans": {
      "title": "Future plans",
      "text": "Right now my main goal is to finish my 3rd year. In my 4th year I plan to work at my uncle's IT company. After that I want to apply for a master's degree in Germany in software development and engineering, because IT is strong there. When I come back, I want to start my own business and keep working at my uncle's company at the same time."
    },
    "contacts": {
      "title": "Contacts",
      "github": "GitHub:",
      "githubLink": "github.com/YestayyAli",
      "email": "University e-mail:",
      "emailLink": "a_yestay@kbtu.kz"
    },
    "footer": {
      "privacy": "This site collects no personal data and uses no cookies, analytics or advertising; only the chosen language is saved in the browser's localStorage; no phone number, home address or student ID is published."
    },
    "notFound": {
      "title": "Page not found — Yestay Ali personal website",
      "description": "The page you requested could not be found. It may not exist or may have been moved.",
      "heading": "Page not found",
      "message": "This page does not exist or may have been moved.",
      "home": "Home",
      "backHome": "Back to the home page"
    }
  }
};
