/** Весь копирайт страницы. Для английской версии достаточно добавить en.ts с тем же типом `Copy`. */
export const ru = {
  lang: 'ru',
  meta: {
    title: 'RemOut — раскладка для каждого приложения на macOS',
    description:
      'RemOut — утилита для строки меню macOS: запоминает раскладку клавиатуры для каждого приложения и восстанавливает её при переключении. Бесплатно и с открытым кодом.',
    ogAlt: 'RemOut — переключайтесь между приложениями, а не раскладками',
  },
  brand: 'RemOut',
  iconLabel: 'Иконка RemOut',
  nav: {
    features: 'Возможности',
    install: 'Установка',
    github: 'GitHub',
    download: 'Скачать',
    themeToggle: 'Переключить тему',
    label: 'Основная навигация',
  },
  hero: {
    badge: 'Утилита для строки меню macOS',
    titleStart: 'Переключайтесь между приложениями,',
    titleAccent: 'а не раскладками',
    text: 'RemOut запоминает раскладку клавиатуры для каждого приложения и восстанавливает её, как только вы к нему возвращаетесь. Любые раскладки macOS и любые их сочетания.',
    download: 'Скачать .dmg',
    github: 'Смотреть на GitHub',
    metaTail: ['macOS 26+', 'Apple Silicon', 'MPL 2.0'],
    chips: [
      { app: 'Telegram', code: 'RU' },
      { app: 'Xcode', code: 'EN' },
      { app: 'Slack', code: 'PL' },
    ],
    restored: 'Восстановлено ✓',
  },
  features: {
    title: 'Всё, что нужно. Ничего лишнего.',
    memory: {
      title: 'Память по приложениям',
      text: 'Один раз выбрали раскладку в приложении — дальше RemOut возвращает её сам при каждой активации.',
      timeline: [
        { time: '09:12', app: 'Telegram', code: 'RU' },
        { time: '09:15', app: 'Xcode', code: 'EN' },
        { time: '09:40', app: 'Slack', code: 'PL' },
        { time: '09:41', app: 'Telegram', code: 'RU' },
      ],
    },
    layouts: {
      title: 'Любые раскладки. Любые сочетания.',
      text: 'RemOut работает со всеми источниками ввода macOS: две раскладки или десять, латиница, кириллица, иероглифы, Dvorak или Colemak.',
      list: [
        'ABC — U.S.', 'Русская', 'Українська', 'Polski', 'Deutsch', 'Français', 'Español', 'Čeština',
        'Беларуская', 'Қазақша', 'ქართული', 'Ελληνικά', 'עברית', 'العربية', '日本語 — かな', '한국어',
        'Dvorak', 'Colemak',
      ],
      more: 'и любые другие',
    },
    menubar: {
      title: 'Только строка меню',
      text: 'Без иконки в Dock. Текущая раскладка всегда на виду.',
      code: 'RU',
      time: '23:24',
    },
    defaultLayout: {
      title: 'Раскладка по умолчанию',
      text: 'Для приложений, которые RemOut ещё не видел.',
      value: 'ABC — U.S.',
    },
    appearance: {
      title: 'Свой внешний вид',
      text: 'Иконки на выбор, светлая и тёмная тема.',
      gradients: [
        'linear-gradient(180deg,#3fd0c9,#2b6be0)',
        'linear-gradient(180deg,#9b6bff,#e0508f)',
        'linear-gradient(180deg,#5b6cff,#a855f7)',
        'linear-gradient(180deg,#7dd3fc,#2563eb)',
        'linear-gradient(180deg,#4b5563,#111827)',
      ],
    },
    updates: {
      title: 'Автообновления',
      text: 'Новые версии ставятся прямо из приложения.',
      options: ['День', 'Неделя', 'Месяц'],
      active: 1,
    },
    privacy: {
      title: 'Приватно по умолчанию',
      text: 'Память только в RAM и очищается при выходе. Единственный запрос в сеть — проверка обновлений, без данных о вас.',
      big: '0 трекеров',
    },
    languages: {
      title: 'Интерфейс на трёх языках',
      text: 'Меню и настройки переведены на английский, украинский и русский.',
      list: ['EN', 'UK', 'RU'],
    },
    forget: {
      title: 'Забыть приложение',
      text: 'Сброс запомненной раскладки в один клик.',
      app: 'Telegram',
      button: 'Забыть',
    },
  },
  install: {
    title: 'Установка',
    steps: [
      { n: '1', title: 'Скачайте .dmg', text: 'Откройте образ и перетащите RemOut в «Программы».' },
      { n: '2', title: 'Разрешите запуск', text: 'Конфиденциальность и безопасность → «Всё равно открыть». Нужно только один раз.' },
      { n: '3', title: 'Отключите системную опцию', text: '«Автоматически переключаться на источник ввода документа» спорит с RemOut.' },
    ],
  },
  cta: {
    title: 'Перестаньте печатать «Ghbdtn»',
    text: 'Бесплатно и с открытым кодом.',
    button: 'Скачать RemOut',
  },
  footer: {
    copyright: '© 2026 PesTospertnyj · Mozilla Public License 2.0',
    github: 'GitHub',
    releases: 'Релизы',
  },
};

export type Copy = typeof ru;
