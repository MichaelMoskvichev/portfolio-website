(function () {
  const KEY = "site-lang";
  const EN = {
    "Михаил Москвичев — CTO, архитектор и продакт-менеджер": "Mikhail Moskvichev — CTO, Architect and Product Manager",
    "Веду цифровой продукт от идеи и архитектуры до продакшена. 7 лет в iOS-разработке.": "I take a digital product from idea and architecture to production. 7 years in iOS development.",
    "Все проекты — Михаил Москвичев": "All projects — Mikhail Moskvichev",
    "Cider Radar, Cirqle, Select Match, ReelUp и 9 iOS-приложений.": "Cider Radar, Cirqle, Select Match, ReelUp and 9 iOS apps.",
    "Основная навигация": "Primary navigation",
    "Михаил Москвичев": "Mikhail Moskvichev",
    "Открыть меню": "Open menu",
    "Обо мне": "About",
    "Проекты": "Projects",
    "Навыки": "Skills",
    "Контакты": "Contact",
    "Язык сайта": "Site language",
    "Русский": "Russian",
    "IOS · CTO · Архитектор · Продакт-менеджер": "iOS · CTO · Architect · Product Manager",
    "Михаил Москвичев.": "Mikhail Moskvichev.",
    "CTO, архитектор": "CTO, architect",
    "и продакт-менеджер цифровых продуктов": "and product manager of digital products",
    "Создаю и запускаю IT-продукты с нуля как CTO и архитектор: беру на себя продуктовое ТЗ, архитектуру, разработку и релиз — с системностью студии, но напрямую с практиком-фаундером, без менеджерской прослойки и слива бюджета.": "I create and launch IT products from scratch as a CTO and architect: I take on the product brief, architecture, development and release — with the discipline of a studio, working directly with a hands-on founder, without a management layer or wasted budget.",
    "Больше не доступны в App Store": "No longer available on the App Store",
    "Смотреть проекты": "View projects",
    "Написать в Telegram": "Message on Telegram",
    "Михаил Москвичев за столом в кафе": "Mikhail Moskvichev at a cafe table",
    "Веду цифровой продукт целиком: от идеи и до запуска": "I lead a digital product end to end: from idea to launch",
    "Меня зовут Михаил. Я CTO, архитектор проектов и продакт-менеджер. Начинал с iOS: 7 лет пишу на Swift, выпустил больше десяти приложений в App Store, от PDF-редакторов до трекеров и пультов для Smart TV.": "My name is Mikhail. I am a CTO, project architect and product manager. I started with iOS: 7 years writing Swift, more than ten apps shipped to the App Store, from PDF editors to trackers and Smart TV remotes.",
    "Сейчас я веду продукты целиком. Формулирую, какую задачу решает продукт и для кого, проектирую архитектуру данных и сервисов, самые сложные части пишу сам и собираю команду, в том числе из ИИ-агентов для разработки, дизайна, аналитики и контента. После запуска отвечаю за эксплуатацию: деплой, мониторинг, расходы на инфраструктуру и ИИ.": "Now I lead products end to end. I define the problem and the audience, design data and service architecture, write the hardest parts myself and assemble a team, including AI agents for development, design, analytics and content. After launch I own operations: deploy, monitoring, infrastructure and AI costs.",
    "Лучше всего у меня получается систематизировать и оптимизировать. Я раскладываю хаос на понятные модули, считаю, сколько стоит каждый запрос к базе или модели, и закладываю запасной сценарий на случай сбоя внешнего сервиса.": "I am strongest at turning chaos into a system. I split work into clear modules, count the cost of every database or model call, and plan a fallback if an external service fails.",
    "Программированию учился сам, сначала по курсам, потом на реальных задачах. Коллеги говорят, что я спокойный и держу слово. Вне работы: спорт, прогулки, видеоигры и сборка моделей кораблей и машин, хобби на терпение и точность.": "I learned programming on my own, first from courses, then on real tasks. Colleagues say I stay calm and keep my word. Outside work: sport, walks, video games, and building model ships and cars — a hobby of patience and precision.",
    "лет в iOS-разработке": "years in iOS development",
    "собственных продукта в продакшене и MVP": "own products in production and MVP",
    "приложений в App Store": "apps on the App Store",
    "стран, где пользуются продуктами": "countries where the products are used",
    "Выбираю стек, отвечаю за безопасность, релизы и стоимость инфраструктуры. Решаю, что строим сами, а что берём готовым.": "I choose the stack and own security, releases and infrastructure cost. I decide what we build and what we buy.",
    "Архитектор": "Architect",
    "Проектирую данные, сервисы и синхронизацию между платформами. Закладываю офлайн-режим, кэширование и защиту от сбоев внешних API и ИИ-моделей.": "I design data, services and cross-platform sync. I plan offline mode, caching and protection against failures of external APIs and AI models.",
    "Продакт-менеджер": "Product manager",
    "Формулирую ценность продукта, пользовательские сценарии и продуктовую лестницу, пишу PRD и разбиваю работу на эпики и задачи.": "I define product value, user scenarios and the product ladder, write the PRD and split work into epics and tasks.",
    "iOS-разработчик": "iOS developer",
    "Swift, UIKit, SwiftUI, Firebase, StoreKit, MapKit, PDFKit, VisionKit. От первой строки кода до публикации в App Store.": "Swift, UIKit, SwiftUI, Firebase, StoreKit, MapKit, PDFKit, VisionKit. From the first line of code to App Store release.",
    "Мои проекты": "My projects",
    "Продукты, которые я веду сейчас": "Products I lead now",
    "Флагманский продукт": "Flagship product",
    "Логотип Cider Radar": "Cider Radar logo",
    "Основатель, CTO, архитектор экосистемы, ведущий iOS-разработчик, продакт-менеджер": "Founder, CTO, ecosystem architect, lead iOS developer, product manager",
    "Международная платформа о сидре · iOS, Android, веб": "International cider platform · iOS, Android, web",
    "Cider Radar соединяет любителей сидра с производителями. На одной карте собраны сидроварни, бары, магазины, фестивали и эксперты-гиды. Пользователь сканирует этикетку, ставит оценку, пишет отзыв и заказывает напитки напрямую у производителя. Платформа запущена в ноябре 2024 года, компания зарегистрирована в Словении, пользователи из 50+ стран.": "Cider Radar connects cider lovers with producers. One map holds cideries, bars, shops, festivals and expert guides. People scan a label, rate a drink, write a review and order directly from the producer. The platform launched in November 2024, the company is registered in Slovenia, and users come from 50+ countries.",
    "напитков в каталоге Drink Cellar": "drinks in the Drink Cellar catalog",
    "профилей производителей": "producer profiles",
    "точек на карте": "places on the map",
    "экспертных статей в Cider Radar Answers": "expert articles in Cider Radar Answers",
    "стран, где пользуются платформой": "countries using the platform",
    "приложение на Swift": "Swift app",
    "приложение на Kotlin": "Kotlin app",
    "Веб-приложение": "Web app",
    "Сайт и каталог": "Site and catalog",
    "Спроектировал общую архитектуру данных и синхронизацию между iOS, Android и вебом на Firebase.": "Designed shared data architecture and sync across iOS, Android and web on Firebase.",
    "Сделал интерактивную карту, AI-сканирование этикеток и маршруты Trips с карточками для шаринга.": "Built the interactive map, AI label scanning and Trips routes with shareable cards.",
    "Запустил онлайн-магазин с прямым заказом у производителей: оплата через Stripe, проверка возраста 18+.": "Launched a store with direct producer orders: Stripe payments and 18+ age checks.",
    "Заложил offline-first: локальный кэш и меньше обращений к Firestore и Cloud Functions по мере роста базы.": "Built offline-first: local cache and fewer Firestore and Cloud Functions calls as the database grows.",
    "Настроил Universal Links и согласие на cookies по GDPR (Consent Mode v2).": "Set up Universal Links and GDPR cookie consent (Consent Mode v2).",
    "Сайт": "Website",
    "Логотип Cirqle": "Cirqle logo",
    "Основатель, CTO, архитектор, продакт-менеджер": "Founder, CTO, architect, product manager",
    "AI-сервис в Telegram · бот, Mini App, сайт": "AI service in Telegram · bot, Mini App, website",
    "Cirqle помогает специалистам, предпринимателям и студентам понять, какие задачи дают им энергию, а какие ведут к выгоранию. Пользователь проходит текстовое или голосовое AI-интервью по авторской методике (4 роли × 12 архетипов) и получает персональный PDF-отчёт. Дальше работает с цифровым коучем по целям и смотрит граф своих контактов из Telegram.": "Cirqle helps specialists, founders and students see which tasks give them energy and which lead to burnout. The user takes a text or voice AI interview based on an original method (4 roles × 12 archetypes) and gets a personal PDF report. Then they work with a digital coach on goals and view a graph of Telegram contacts.",
    "Спроектировал продуктовую лестницу: бесплатное интервью, платный отчёт, коуч из 8 шагов по циклу PDCA, граф контактов. Отдельная ветка для студентов.": "Designed the product ladder: free interview, paid report, 8-step PDCA coach, contact graph. A separate track for students.",
    "Построил AI-слой с контролем качества вопросов и выводов и с управлением расходами на модели.": "Built the AI layer with quality checks on questions and conclusions, and with model-cost control.",
    "Заложил приватность по 152-ФЗ: голос распознаётся локально (faster-whisper) и не уходит во внешние API, чувствительные поля в базе зашифрованы, сервер в РФ.": "Built privacy for 152-FZ: voice is transcribed locally (faster-whisper) and never sent to external APIs, sensitive fields are encrypted, the server is in Russia.",
    "Настроил reverse-proxy для Telegram API, автодеплой через GitHub Actions, биллинг и реферальные ссылки.": "Set up a reverse proxy for the Telegram API, GitHub Actions deploys, billing and referral links.",
    "Бот в Telegram": "Telegram bot",
    "Select Match, временный знак": "Select Match, temporary mark",
    "временный знак": "temporary mark",
    "CTO, архитектор, руководитель продукта": "CTO, architect, product lead",
    "Telegram Mini App и бот для делового нетворкинга": "Telegram Mini App and bot for professional networking",
    "Select Match знакомит фаундеров и инвесторов в закрытом сообществе. Пользователь заполняет профиль и пишет, что ему сейчас нужно. ИИ структурирует анкету, подбирает собеседников, объясняет, чем они полезны друг другу, и присылает персональные дайджесты в Telegram. Контакт открывается только при взаимном интересе, поэтому сервис ведёт к разговорам и встречам, а не к пролистыванию карточек.": "Select Match introduces founders and investors in a closed community. The user fills a profile and writes what they need now. AI structures the form, matches people, explains why they can help each other, and sends personal digests in Telegram. Contact opens only on mutual interest, so the service leads to conversations, not card swiping.",
    "Сделал ИИ-матчинг под контролем: ответы модели проверяются схемой (Zod), при сбое подставляется шаблон, дайджест стоит около $0.001 за сообщение.": "Built controlled AI matching: model answers are checked with a Zod schema, a template is used on failure, a digest costs about $0.001 per message.",
    "Защитил онбординг от сбоев внешнего ИИ: профиль сохраняется всегда, а модерация уходит в фоновую очередь повторов.": "Protected onboarding from external AI failures: the profile always saves, moderation goes to a background retry queue.",
    "Подключил автопроверку ссылок через Google Web Risk и подписки Basic, Pro и Premium с оплатой через Robokassa.": "Added automatic link checks via Google Web Risk and Basic, Pro and Premium subscriptions paid through Robokassa.",
    "Вынес тексты и флаги в Firebase Remote Config, чтобы менять их без выкладки кода.": "Moved copy and flags to Firebase Remote Config so they can change without a code release.",
    "Логотип ReelUp": "ReelUp logo",
    "CTO, архитектор, продакт-менеджер": "CTO, architect, product manager",
    "AI-монтаж вертикальных видео · Telegram-бот и Mini App": "AI editing of vertical video · Telegram bot and Mini App",
    "ReelUp монтирует разговорные ролики для Reels, Shorts и TikTok (1080×1920). Пользователь загружает от 1 до 20 исходников и перебивки. Сервис расшифровывает речь с пословными таймкодами, вырезает паузы, предлагает 3 варианта хука и собирает монтаж с зумами на склейках. Субтитры и заголовки настраиваются в Mini App, готовый ролик приходит в чат.": "ReelUp edits talking videos for Reels, Shorts and TikTok (1080×1920). The user uploads 1 to 20 clips and B-roll. The service transcribes speech with word-level timestamps, cuts pauses, offers 3 hook options and builds the edit with zooms on cuts. Captions and titles are set in the Mini App, and the finished video arrives in chat.",
    "Разложил продукт на PRD и эпики и вывел его в рабочий production-MVP за неделю.": "Split the product into a PRD and epics and shipped a working production MVP in a week.",
    "Спроектировал модульный AI-слой: модели и провайдеры меняются в конфиге, пайплайн переписывать не нужно.": "Designed a modular AI layer: models and providers change in config, the pipeline stays intact.",
    "Обошёл лимит Telegram в 50 МБ через Local Telegram Bot API Server, сделал чанковую загрузку и асинхронную очередь рендера.": "Bypassed Telegram's 50 MB limit with a Local Telegram Bot API Server, chunked upload and an async render queue.",
    "Добавил автоматическую проверку каждого ролика: разрешение, звук, синхронизация, отсутствие чёрных кадров.": "Added automatic checks for every video: resolution, audio, sync and no black frames.",
    "Закрытый тест, ссылка позже": "Closed test, link later",
    "Смотреть все проекты →": "See all projects →",
    "Технические навыки": "Technical skills",
    "Стек: от Swift до бэкенда и ИИ": "Stack: from Swift to backend and AI",
    "Разработка": "Development",
    "Инструменты и технологии": "Tools and technologies",
    "CTO, бэкенд и ИИ": "CTO, backend and AI",
    "Как я работаю с людьми": "How I work with people",
    "Коммуникация": "Communication",
    "Ответственность": "Responsibility",
    "Самоорганизация": "Self-organization",
    "Решение задач": "Problem solving",
    "Стрессоустойчивость": "Stress tolerance",
    "Лидерство": "Leadership",
    "Критическое мышление": "Critical thinking",
    "Гибкость": "Adaptability",
    "Презентации и переговоры": "Presentations and negotiation",
    "Связаться": "Contact",
    "Обсудим ваш продукт": "Let's talk about your product",
    "Пишите, если нужно запустить продукт с нуля, привести в порядок архитектуру или посчитать проект.": "Write if you need to launch a product from scratch, fix the architecture or estimate a project.",
    "Имя": "Name",
    "Почта": "Email",
    "Сообщение": "Message",
    "Отправить": "Send",
    "Телефон": "Phone",
    "Где работаю": "Where I work",
    "По всему миру, удалённо": "Worldwide, remote",
    "Оценить свой проект в MM Lab": "Review your project in MM Lab",
    "Сообщение отправлено": "Message sent",
    "Спасибо, что написали. Отвечу в ближайшее время.": "Thank you for writing. I will reply soon.",
    "Закрыть": "Close",
    "← На главную": "← Back to home",
    "Все проекты": "All projects",
    "Четыре своих продукта и девять iOS-приложений. С 2019 года пишу iOS-приложения на Swift: документы, здоровье, финансы, утилиты. Каждое прошёл сам, от архитектуры до публикации и встроенных покупок.": "Four own products and nine iOS apps. Since 2019 I have been writing iOS apps in Swift: documents, health, finance, utilities. I took each one from architecture to release and in-app purchases.",
    "Категория": "Category",
    "Все": "All",
    "Флагманские продукты": "Flagship products",
    "iOS-приложения": "iOS apps",
    "Технологии": "Technologies",
    "Сортировка": "Sort",
    "Сначала флагманы": "Flagships first",
    "По названию, А–Я": "By name, A–Z",
    "Фильтр по технологиям": "Filter by technology",
    "Сбросить": "Reset",
    "Применить": "Apply",
    "iOS · Документы": "iOS · Documents",
    "Редактор и читалка PDF для iPhone и iPad: заметки, подпись, распознавание текста (OCR).": "PDF editor and reader for iPhone and iPad: notes, signature, text recognition (OCR).",
    "iOS · Здоровье": "iOS · Health",
    "Помощник на время беременности: как растёт малыш по неделям, статьи, видео и советы.": "Pregnancy companion: weekly baby growth, articles, videos and tips.",
    "iOS · Продуктивность": "iOS · Productivity",
    "Создание, сканирование и обмен цифровыми визитками на iPhone и iPad, без печати.": "Create, scan and share digital business cards on iPhone and iPad, without printing.",
    "iOS · Финансы": "iOS · Finance",
    "Учёт пробега и расходов для компенсаций и налоговых вычетов.": "Mileage and expense tracking for reimbursements and tax deductions.",
    "iOS · Утилита": "iOS · Utility",
    "Поиск потерянного Apple Pencil, наушников и часов по Bluetooth.": "Find a lost Apple Pencil, headphones and watch over Bluetooth.",
    "Универсальный пульт для Smart TV и ТВ-приставок с управлением каналами.": "Universal remote for Smart TVs and set-top boxes with channel control.",
    "Помогает бросить курить, вейпить и пить: трекинг прогресса, состояние здоровья, награды.": "Helps quit smoking, vaping and drinking: progress tracking, health status, rewards.",
    "Учёт расходов и доходов, повторяющиеся платежи и свои категории.": "Expense and income tracking, recurring payments and custom categories.",
    "Конвертация PDF в другие форматы и сканирование документов, чеков и фото в PDF с обрезкой, поворотом, подписью и фильтрами.": "Convert PDF to other formats and scan documents, receipts and photos into PDF with crop, rotate, signature and filters.",
    "По этим фильтрам проектов нет.": "No projects match these filters.",
    "Сбросить фильтры": "Reset filters",
    "© 2026 Михаил Москвичев": "© 2026 Mikhail Moskvichev",
    "Firebase Cloud Functions 2nd gen (13 функций)": "Firebase Cloud Functions 2nd gen (13 functions)",
    "Vitest (1 000+ автотестов)": "Vitest (1,000+ autotests)",
    "PDF Converter и PDF Scanner": "PDF Converter and PDF Scanner"
  };

  const originals = new WeakMap();
  let lang = readLang();

  function readLang() {
    try {
      return localStorage.getItem(KEY) === "en" ? "en" : "ru";
    } catch (e) {
      return "ru";
    }
  }

  function saveLang(next) {
    try { localStorage.setItem(KEY, next); } catch (e) {}
  }

  function norm(text) {
    return String(text || "").replace(/\s+/g, " ").trim();
  }

  function translateValue(text, next) {
    const key = norm(text);
    if (!key) return text;
    if (next === "ru") return text;
    return EN[key] || text;
  }

  function remember(node, value) {
    if (!originals.has(node)) originals.set(node, value);
    return originals.get(node);
  }

  function applyText(next) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return NodeFilter.FILTER_REJECT;
        if (parent.closest("[data-i18n-skip]")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      const original = remember(node, node.nodeValue);
      if (next === "ru") {
        node.nodeValue = original;
        return;
      }
      const key = norm(original);
      if (!key || !EN[key]) return;
      const leading = original.match(/^\s*/)[0];
      const trailing = original.match(/\s*$/)[0];
      node.nodeValue = leading + EN[key] + trailing;
    });
  }

  function applyAttr(el, attr, next) {
    if (!el.hasAttribute(attr)) return;
    const storeKey = "data-orig-" + attr;
    if (!el.hasAttribute(storeKey)) el.setAttribute(storeKey, el.getAttribute(attr));
    const original = el.getAttribute(storeKey);
    el.setAttribute(attr, next === "ru" ? original : translateValue(original, next));
  }

  function applyAttrs(next) {
    document.querySelectorAll("[aria-label],[alt],[title]").forEach(function (el) {
      applyAttr(el, "aria-label", next);
      applyAttr(el, "alt", next);
      applyAttr(el, "title", next);
    });
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      if (!desc.dataset.origContent) desc.dataset.origContent = desc.getAttribute("content") || "";
      desc.setAttribute("content", next === "ru" ? desc.dataset.origContent : translateValue(desc.dataset.origContent, next));
    }
    if (!document.documentElement.dataset.origTitle) document.documentElement.dataset.origTitle = document.title;
    document.title = next === "ru" ? document.documentElement.dataset.origTitle : translateValue(document.documentElement.dataset.origTitle, next);
  }

  function syncButtons(next) {
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      const on = btn.getAttribute("data-set-lang") === next;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.classList.toggle("is-active", on);
    });
  }

  function apply(next) {
    lang = next === "en" ? "en" : "ru";
    document.documentElement.lang = lang;
    applyText(lang);
    applyAttrs(lang);
    syncButtons(lang);
    document.documentElement.classList.remove("i18n-wait");
    document.dispatchEvent(new CustomEvent("site:lang", { detail: { lang: lang } }));
  }

  function setLang(next) {
    saveLang(next);
    apply(next);
  }

  window.siteI18n = {
    lang: function () { return lang; },
    t: function (ru) { return lang === "en" ? (EN[ru] || ru) : ru; },
    shown: function (n, total) {
      return lang === "en" ? ("Showing " + n + " of " + total + " projects") : ("Показано проектов: " + n + " из " + total);
    },
    sendError: function (detail) {
      return lang === "en"
        ? ("Could not send the message. Please try again.\n" + detail)
        : ("Не удалось отправить сообщение. Попробуйте ещё раз.\n" + detail);
    },
    setLang: setLang
  };

  document.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-set-lang]");
    if (!btn) return;
    setLang(btn.getAttribute("data-set-lang"));
  });

  apply(lang);
})();
