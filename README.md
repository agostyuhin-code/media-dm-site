# DM.MEDIA — сайт indoor-рекламы (Ижевск)

Статический сайт (HTML/CSS/JS, без сборки). Готов к публикации на GitHub Pages с доменом **media-dm.ru**.

## Структура
- `index.html` — главная страница
- `404.html` — страница «не найдено»
- `privacy.html`, `consent.html` — юридические страницы
- `css/`, `js/`, `assets/`, `uploads/` — стили, скрипты, логотипы, фото локаций
- `robots.txt`, `sitemap.xml` — для индексации
- `CNAME` — кастомный домен для GitHub Pages

---

## Деплой на GitHub Pages

### 1. Создать репозиторий и загрузить файлы
1. На github.com → **New repository** → имя, например `media-dm` → **Public** → Create.
2. Загрузить **всё содержимое этой папки** в корень репозитория:
   - либо через сайт: **Add file → Upload files**, перетащить все файлы и папки, **Commit**;
   - либо через git:
     ```
     git init
     git add .
     git commit -m "Сайт DM.MEDIA"
     git branch -M main
     git remote add origin https://github.com/ВАШ_ЛОГИН/media-dm.git
     git push -u origin main
     ```

### 2. Включить Pages
1. Репозиторий → **Settings → Pages**.
2. **Source**: `Deploy from a branch`.
3. **Branch**: `main`, папка `/ (root)` → **Save**.
4. Через 1–2 минуты сайт будет доступен по адресу `https://ВАШ_ЛОГИН.github.io/media-dm/`.

### 3. Подключить домен media-dm.ru
1. В **Settings → Pages → Custom domain** ввести `media-dm.ru` → **Save**.
   (Файл `CNAME` уже в репозитории, поэтому домен подхватится автоматически.)
2. У регистратора домена (где покупали media-dm.ru) в DNS добавить записи:

   **Для корневого домена (media-dm.ru)** — 4 A-записи на GitHub Pages:
   ```
   A   @   185.199.108.153
   A   @   185.199.109.153
   A   @   185.199.110.153
   A   @   185.199.111.153
   ```
   **Для www** — CNAME:
   ```
   CNAME   www   ВАШ_ЛОГИН.github.io
   ```
3. Вернуться в **Settings → Pages** и включить **Enforce HTTPS** (станет доступно после проверки DNS, обычно через 15 мин – 24 ч).

---

## После публикации
- Проверить сайт в [Яндекс.Вебмастер](https://webmaster.yandex.ru) и [Google Search Console](https://search.google.com/search-console): добавить сайт, подтвердить права, отправить `sitemap.xml`.
- Проверить структурированные данные: [validator.schema.org](https://validator.schema.org).
- Проверить превью при репостах: [opengraph.xyz](https://www.opengraph.xyz).

## Заявки
Формы (всплывающая + нижняя) отправляют заявку в Telegram-бот владельцу.
Отправка на e-mail `dm.media.izh@gmail.com` требует внешнего сервиса (например, EmailJS) —
сейчас не подключена. Если нужно — добавим.

## Замена контента
- Тексты и данные локаций/пакетов — в `js/data.js`.
- Фото локаций (карусели) — массив `locPhotos` в `js/app.js`; файлы лежат в `uploads/`.
- Слайдер на главной — блок `#locCarousel` в `index.html`.
