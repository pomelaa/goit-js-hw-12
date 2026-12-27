# Frame · Пошук зображень

Домашнє завдання №12. Пошук горизонтальних фотографій через Pixabay API з
пагінацією та переглядом у GLightbox.

## Запуск у VS Code

1. Увійди до свого облікового запису Pixabay. Відкрий
   [документацію API](https://pixabay.com/api/docs/) і знайди свій ключ у
   розділі **Search Images**.
2. У файлі `src/js/pixabay-api.js` на третьому рядку встав окремий навчальний
   ключ між лапками в `const API_KEY = '';`. Збережи файл.
3. Відкрий термінал PowerShell у кореневій папці проєкту й виконай команди
   нижче.

```powershell
npm.cmd ci
npm.cmd run dev
```

Перейди за адресою, яку виведе Vite. Для перевірки збірки зупини сервер
комбінацією Ctrl + C та виконай `npm.cmd run build`.

**Видимість ключа.** Після публікації ключ можна побачити у відкритому
репозиторії, історії Git і в запитах браузера. Для цього навчального проєкту
використовуй окремий ключ. Конфіденційні ключі зберігай на сервері.

## Пошук і пагінація

- Введи запит, наприклад `ocean`, і натисни **Search**. Застосунок запитує по 15
  зображень.
- Відкрий фотографію, перемикай зображення стрілками й натисни Esc для виходу.
- Натисни **Load more**. Після додавання нових карток сторінка плавно
  прокрутиться на дві висоти картки.
- Коли доступні зображення закінчаться, кнопка зникне та з’явиться сповіщення.
- Новий пошук очищає галерею. Якщо додаткова сторінка не завантажилася, натисни
  **Load more** ще раз, щоб повторити запит.

## Модулі

- `src/js/pixabay-api.js` виконує запити Axios через async/await. Кеш відповідей
  у пам’яті враховує запит і номер сторінки та діє до 24 годин або до
  перезавантаження вкладки.
- `src/js/render-functions.js` додає картки, оновлює GLightbox і керує видимістю
  кнопки та індикатора.
- `src/main.js` обробляє пошук, пагінацію, сповіщення iziToast і прокручування.

## Публікація

У **Settings → Pages → Source** вибери **GitHub Actions**. Після пушу в `main`
процес із `.github/workflows/deploy.yml` збере проєкт і опублікує сайт. Перевір
стан у вкладці **Actions**.

## Оформлення

Стартові фотографії з [Pixabay](https://pixabay.com/) використано в попередніх
завданнях. Для індикатора адаптовано Circle 01 із
[CSS Loaders](https://github.com/vineethtrv/css-loader).

## CSS Loaders license

```text
MIT License

Copyright (c) 2021 CSS Loaders

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
