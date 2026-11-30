import type { Copy } from './en';

export const uk: Copy = {
  meta: {
    title: 'RemOut — розкладка для кожного застосунку на macOS',
    description:
      'RemOut — утиліта для рядка меню macOS: запам’ятовує розкладку клавіатури для кожного застосунку й відновлює її під час перемикання. Безкоштовно та з відкритим кодом.',
    ogAlt: 'RemOut — перемикайтеся між застосунками, а не розкладками',
  },
  brand: 'RemOut',
  iconLabel: 'Іконка RemOut',
  nav: {
    features: 'Можливості',
    install: 'Встановлення',
    github: 'GitHub',
    download: 'Завантажити',
    themeToggle: 'Перемкнути тему',
    label: 'Головна навігація',
    language: 'Мова',
  },
  hero: {
    badge: 'Утиліта для рядка меню macOS',
    titleStart: 'Перемикайтеся між застосунками,',
    titleAccent: 'а\u00A0не розкладками',
    text: 'RemOut запам’ятовує розкладку клавіатури для кожного застосунку й відновлює її, щойно ви до нього повертаєтеся. Будь-які розкладки macOS і будь-які їх поєднання.',
    download: 'Завантажити .dmg',
    github: 'Дивитися на GitHub',
    metaTail: ['macOS 26+', 'Apple Silicon', 'MPL 2.0'],
    chips: [
      { app: 'Telegram', code: 'RU' },
      { app: 'Xcode', code: 'EN' },
      { app: 'Slack', code: 'PL' },
    ],
    restored: 'Відновлено ✓',
  },
  features: {
    title: 'Усе, що потрібно. Нічого зайвого.',
    memory: {
      title: 'Пам’ять для застосунків',
      text: 'Один раз обрали розкладку в застосунку — далі RemOut повертає її сам щоразу, коли ви до нього перемикаєтеся.',
      timeline: [
        { time: '09:12', app: 'Telegram', code: 'RU' },
        { time: '09:15', app: 'Xcode', code: 'EN' },
        { time: '09:40', app: 'Slack', code: 'PL' },
        { time: '09:41', app: 'Telegram', code: 'RU' },
      ],
    },
    layouts: {
      title: 'Будь-які розкладки. Будь-які поєднання.',
      text: 'RemOut працює з усіма джерелами введення macOS: дві розкладки чи десять, латиниця, кирилиця, ієрогліфи, Dvorak або Colemak.',
      list: [
        'ABC — U.S.', 'Русская', 'Українська', 'Polski', 'Deutsch', 'Français', 'Español', 'Čeština',
        'Беларуская', 'Қазақша', 'ქართული', 'Ελληνικά', 'עברית', 'العربية', '日本語 — かな', '한국어',
        'Dvorak', 'Colemak',
      ],
      more: 'та будь-які інші',
    },
    menubar: {
      title: 'Лише рядок меню',
      text: 'Без іконки в Dock. Поточна розкладка завжди на виду.',
      code: 'UK',
      time: '23:24',
    },
    defaultLayout: {
      title: 'Розкладка за замовчуванням',
      text: 'Для застосунків, яких RemOut ще не бачив.',
      value: 'ABC — U.S.',
    },
    appearance: {
      title: 'Власний вигляд',
      text: 'Іконки на вибір, світла й темна тема.',
      gradients: [
        'linear-gradient(180deg,#3fd0c9,#2b6be0)',
        'linear-gradient(180deg,#9b6bff,#e0508f)',
        'linear-gradient(180deg,#5b6cff,#a855f7)',
        'linear-gradient(180deg,#7dd3fc,#2563eb)',
        'linear-gradient(180deg,#4b5563,#111827)',
      ],
    },
    updates: {
      title: 'Автооновлення',
      text: 'Нові версії встановлюються прямо із застосунку.',
      options: ['День', 'Тиждень', 'Місяць'],
      active: 1,
    },
    privacy: {
      title: 'Приватно за замовчуванням',
      text: 'Пам’ять лише в RAM і очищується під час виходу. Єдиний запит у мережу — перевірка оновлень, без даних про вас.',
      big: '0 трекерів',
    },
    languages: {
      title: 'Інтерфейс трьома мовами',
      text: 'Меню й налаштування перекладено англійською, українською та російською.',
      list: ['EN', 'UK', 'RU'],
    },
    forget: {
      title: 'Забути застосунок',
      text: 'Скидання запам’ятованої розкладки в один клік.',
      app: 'Telegram',
      button: 'Забути',
    },
  },
  install: {
    title: 'Встановлення',
    steps: [
      { n: '1', title: 'Завантажте .dmg', text: 'Відкрийте образ і перетягніть RemOut до «Програм».' },
      { n: '2', title: 'Дозвольте запуск', text: 'Конфіденційність і безпека → «Все одно відкрити». Потрібно лише один раз.' },
      { n: '3', title: 'Вимкніть системну опцію', text: '«Автоматично перемикати на джерело введення документа» конфліктує з RemOut.' },
    ],
  },
  cta: {
    title: 'Припиніть набирати «Ghbdsn»',
    text: 'Безкоштовно та з відкритим кодом.',
    button: 'Завантажити RemOut',
  },
  footer: {
    copyright: '© 2026 PesTospertnyj · Mozilla Public License 2.0',
    github: 'GitHub',
    releases: 'Релізи',
  },
};
