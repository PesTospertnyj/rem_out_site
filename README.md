# RemOut — лендинг

Статический сайт на [Astro](https://astro.build) для macOS-утилиты [RemOut](https://github.com/PesTospertnyj/rem_out):
она запоминает раскладку клавиатуры для каждого приложения и восстанавливает её при переключении.

Без UI-фреймворков и Tailwind: обычный CSS с переменными, JS только для переключателя темы.

## Команды

| Команда           | Действие                                   |
| :---------------- | :----------------------------------------- |
| `npm install`     | Установить зависимости                     |
| `npm run dev`     | Dev-сервер на `localhost:4321`             |
| `npm run build`   | Собрать статику в `./dist/`                |
| `npm run preview` | Посмотреть собранный сайт локально         |

Нужен Node.js ≥ 22.23.4.

## Структура

```
src/content/           копирайт: en.ts (источник и тип Copy), uk.ts, ru.ts
src/i18n.ts            список локалей, getCopy(), localePath(), метаданные для hreflang/og:locale
src/components/        Landing, Header, LangSwitcher, Hero, Features (+ features/*), Install, Cta, Footer, AppIcon, ThemeToggle
src/layouts/Layout.astro   <head>, SEO, inline-скрипт темы
src/styles/global.css  токены светлой/тёмной темы и база
src/lib/               ссылки, версия из GitHub-релиза, геометрия иконки, рендер картинок
src/pages/             index.astro (en, /), [locale]/index.astro (/uk/, /ru/) и эндпоинты сборки:
                       og/[locale].png (1200×630), apple-touch-icon.png (180), favicon.svg, robots.txt
```

`og/{en,uk,ru}.png`, `apple-touch-icon.png` и `favicon.svg` рисуются при сборке из тех же параметров, что и компонент `AppIcon`
(`src/lib/icon.ts`): [satori](https://github.com/vercel/satori) строит SVG, [sharp](https://sharp.pixelplumbing.com) делает PNG.
Бинарные файлы в репозитории не хранятся.

## Языки

Три версии: английская (по умолчанию, `/`), украинская (`/uk/`) и русская (`/ru/`).
Автоматического редиректа по языку браузера нет: язык переключается списком в шапке.
В `<head>` каждой страницы стоят `canonical`, `hreflang` (en, uk, ru, x-default), `og:locale` и своя OG-картинка;
в sitemap — альтернативные ссылки.

Чтобы поменять текст, правьте `src/content/<язык>.ts`. Структура `uk.ts` и `ru.ts` обязана совпадать с `en.ts`
(проверяется TypeScript, `npx astro check`). Новый язык: добавьте файл копирайта, запись в `src/i18n.ts`
(`LOCALES`, `LOCALE_META`) и локаль в `astro.config.mjs` (`i18n` и опции sitemap).

## Версия приложения

В `Hero` строка меты показывает версию последнего релиза: при сборке запрашивается
`api.github.com/repos/PesTospertnyj/rem_out/releases/latest`. Если запрос не удался, подставляется `1.0.0`.
Чтобы не упереться в лимиты GitHub API на CI, можно задать переменную `GITHUB_TOKEN`.
В браузере посетителя внешних запросов нет.

Версия «замораживается» на момент сборки: после нового релиза приложения пересоберите сайт
(Vercel → Deployments → Redeploy или deploy hook).

## Деплой на Vercel

1. Vercel → **Add New… → Project → Import** этого репозитория.
2. **Framework Preset: Astro**. Остальное по умолчанию (Build: `npm run build`, Output: `dist`). Адаптер не нужен.
3. Deploy.

`vercel.json` только ставит `Cache-Control: immutable` на `/_astro/*`.

Адрес сайта для canonical, Open Graph и sitemap берётся из переменных окружения:
`SITE_URL` (например `https://remout.app`, если подключён свой домен), иначе `VERCEL_PROJECT_PRODUCTION_URL`
(Vercel задаёт её сам), иначе `http://localhost:4321`.
