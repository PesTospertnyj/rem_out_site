/** Исходный (дефолтный) копирайт. Тип Copy берётся отсюда: uk.ts и ru.ts обязаны повторять его структуру. */
export const en = {
  meta: {
    title: 'RemOut — a keyboard layout for every app on macOS',
    description:
      'RemOut is a macOS menu bar utility that remembers the keyboard layout for each app and restores it when you switch back. Free and open source.',
    ogAlt: 'RemOut — switch between apps, not layouts',
  },
  brand: 'RemOut',
  iconLabel: 'RemOut icon',
  nav: {
    features: 'Features',
    install: 'Install',
    github: 'GitHub',
    download: 'Download',
    themeToggle: 'Toggle theme',
    label: 'Main navigation',
    language: 'Language',
  },
  hero: {
    badge: 'macOS menu bar utility',
    titleStart: 'Switch between apps,',
    titleAccent: 'not layouts',
    text: 'RemOut remembers the keyboard layout for each app and restores it the moment you come back to it. Any macOS layouts and any combination of them.',
    download: 'Download .dmg',
    github: 'View on GitHub',
    metaTail: ['macOS 26+', 'Apple Silicon', 'MPL 2.0'],
    chips: [
      { app: 'Telegram', code: 'RU' },
      { app: 'Xcode', code: 'EN' },
      { app: 'Slack', code: 'PL' },
    ],
    restored: 'Restored ✓',
  },
  features: {
    title: 'Everything you need. Nothing you don’t.',
    memory: {
      title: 'Per-app memory',
      text: 'Pick a layout in an app once — from then on RemOut brings it back every time you switch to it.',
      timeline: [
        { time: '09:12', app: 'Telegram', code: 'RU' },
        { time: '09:15', app: 'Xcode', code: 'EN' },
        { time: '09:40', app: 'Slack', code: 'PL' },
        { time: '09:41', app: 'Telegram', code: 'RU' },
      ],
    },
    layouts: {
      title: 'Any layouts. Any combinations.',
      text: 'RemOut works with every macOS input source: two layouts or ten, Latin, Cyrillic, CJK, Dvorak or Colemak.',
      list: [
        'ABC — U.S.', 'Русская', 'Українська', 'Polski', 'Deutsch', 'Français', 'Español', 'Čeština',
        'Беларуская', 'Қазақша', 'ქართული', 'Ελληνικά', 'עברית', 'العربية', '日本語 — かな', '한국어',
        'Dvorak', 'Colemak',
      ],
      more: 'and any others',
    },
    menubar: {
      title: 'Menu bar only',
      text: 'No Dock icon. The current layout is always in view.',
      code: 'EN',
      time: '23:24',
    },
    defaultLayout: {
      title: 'Default layout',
      text: 'For apps RemOut hasn’t seen yet.',
      value: 'ABC — U.S.',
    },
    appearance: {
      title: 'Make it yours',
      text: 'Choose an icon, light or dark theme.',
      gradients: [
        'linear-gradient(180deg,#3fd0c9,#2b6be0)',
        'linear-gradient(180deg,#9b6bff,#e0508f)',
        'linear-gradient(180deg,#5b6cff,#a855f7)',
        'linear-gradient(180deg,#7dd3fc,#2563eb)',
        'linear-gradient(180deg,#4b5563,#111827)',
      ],
    },
    updates: {
      title: 'Auto-updates',
      text: 'New versions install right from the app.',
      options: ['Day', 'Week', 'Month'],
      active: 1,
    },
    privacy: {
      title: 'Private by default',
      text: 'Memory lives in RAM only and is cleared on quit. The only network request is the update check, with no data about you.',
      big: '0 trackers',
    },
    languages: {
      title: 'Interface in three languages',
      text: 'Menus and settings are translated into English, Ukrainian and Russian.',
      list: ['EN', 'UK', 'RU'],
    },
    forget: {
      title: 'Forget an app',
      text: 'Reset a remembered layout in one click.',
      app: 'Telegram',
      button: 'Forget',
    },
  },
  install: {
    title: 'Install',
    steps: [
      { n: '1', title: 'Download the .dmg', text: 'Open the image and drag RemOut into Applications.' },
      { n: '2', title: 'Allow it to run', text: 'Privacy & Security → “Open Anyway”. You only need to do this once.' },
      { n: '3', title: 'Turn off a system option', text: '“Automatically switch to a document’s input source” conflicts with RemOut.' },
    ],
  },
  cta: {
    title: 'Never retype in the wrong layout again',
    text: 'Free and open source.',
    button: 'Download RemOut',
  },
  footer: {
    copyright: '© 2026 PesTospertnyj · Mozilla Public License 2.0',
    github: 'GitHub',
    releases: 'Releases',
  },
};

export type Copy = typeof en;
