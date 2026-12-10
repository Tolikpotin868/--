# Сайт-визитка юриста (Елисей Ласкин)

Статический сайт без конструктора и без CMS. Контент редактируется в одном файле.

## Структура

- `index.html` — главная
- `prices.html` — цены
- `contacts.html` — контакты
- `services/*.html` — страницы услуг (шаблон, данные из content.js)
- `thanks.html` — спасибо за заявку
- `404.html` — страница не найдена
- `privacy.html`, `consent.html` — юридические документы
- `data/content.js` — **ЕДИНЫЙ ФАЙЛ КОНТЕНТА** (имя, контакты, услуги, цены, FAQ, кейсы)
- `styles.css` — стили
- `script.js` — логика (меню, рендер контента, валидация формы)
- `img/` — изображения (фото, favicon, og-image)
- `fonts/` — локальные шрифты
- `robots.txt`, `sitemap.xml`

## Как править контент

Откройте `data/content.js` и меняйте тексты/цены/контакты. Вёрстку трогать не нужно.
Все места, которые нужно заполнить владельцем, помечены `TODO`.

## Форма заявок

По умолчанию в `data/content.js` задан placeholder Formspree (`https://formspree.io/f/XXXXXXXX`).
Чтобы форма реально отправляла заявки:
1. Создайте форму на https://formspree.io и вставьте свой endpoint в `contacts.formEndpoint`.
2. Или замените endpoint на свой сервер/Telegram-бот.
Если endpoint не настроен, сайт откроет mailto как запасной вариант.

## Запуск локально

Вариант 1 (Python):
```bash
cd lawyer-site
python -m http.server 8000
```
Откройте http://localhost:8000

Вариант 2 (Node):
```bash
npx serve .
```

## Деплой на Vercel

1. Установите CLI: `npm i -g vercel`
2. Войдите: `vercel login`
3. Из папки проекта: `vercel` (preview) или `vercel --prod` (production)

Или через GitHub: импортируйте репозиторий на https://vercel.com/new (Framework: Other, Build/Output пустые).

## Что заменить перед публикацией (TODO)

- Телефон, email, Telegram, WhatsApp, адрес
- Реквизиты и статус (юрист/самозанятый/ИП/адвокат)
- Цены (подтвердить)
- Кейсы (реальные обезличенные)
- Отзывы (реальные, с источником) или оставить пустым
- Домен в `content.js` (siteUrl), meta canonical/og, robots.txt, sitemap.xml
- Endpoint формы (Formspree/свой)
- Даты в политике/согласии
