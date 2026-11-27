# CV Portfolio

## Назначение проекта

Проект персонального CV-портфолио LeonID. Папка проекта: `E:\Codex\develop\cv-portfolio`.

Репозиторий содержит готовый базовый одностраничный CV-портфолио. Рабочая копия размещена в `E:\Codex\develop\cv-portfolio`.

## Текущий статус

- Проект создан в `E:\Codex\develop\cv-portfolio`.
- Локальный `AGENTS.md` добавлен на основе `E:\Codex\develop\AGENTS_project.md`.
- Исходный код приложения находится в ветке `develop`; ветка `main` пока содержит только стартовый README.
- Стек: React 19, TypeScript 5.9, Vite 7/Rolldown, Tailwind CSS 4, lucide-react, EmailJS Browser.
- Зависимости установлены через `npm ci`; `npm run lint` и `npm run build` проходят локально.
- GitHub repository подключён: `https://github.com/SpiriT-L/cv-portfolio`.
- Создан Issue: [#11 — Настроить рабочий процесс CV Portfolio](https://github.com/SpiriT-L/cv-portfolio/issues/11).
- Созданы связанные рабочие Issues: [#12 — синхронизировать production-ветку](https://github.com/SpiriT-L/cv-portfolio/issues/12), [#13 — настроить EmailJS variables](https://github.com/SpiriT-L/cv-portfolio/issues/13), [#14 — добавить тесты и accessibility smoke-check](https://github.com/SpiriT-L/cv-portfolio/issues/14).
- Vercel-проект `cv-portfolio` связан с GitHub. Ветка `develop` синхронизирована с `main`; production deployment от commit `4c28828` завершился со статусом `READY`.
- EmailJS variables `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` и `VITE_EMAILJS_PUBLIC_KEY` настроены в Vercel для `production`, `preview` и `development`; секретные значения не записываются в Git.
- GitHub Project `CV Portfolio` должен быть связан с Issues и использоваться для статусов `Todo`, `In progress`, `In review`, `Done`; автоматическая проверка/создание Project в этой сессии не завершена из-за недоступного безопасного браузерного URL.

## Требования, которые нужно определить до разработки

1. Назначение сайта и целевая аудитория.
2. Тип приложения: SPA, SSR, full-stack или другой вариант.
3. Фактический стек и package manager. Технологии выбирать после решения задачи и проверки конфигурации.
4. Основные страницы и блоки: например, обо мне, навыки, опыт, проекты, контакты и резюме.
5. Контент: имя, должность, опыт, навыки, ссылки, контакты, фотографии и проекты.
6. Визуальный стиль, цветовая палитра, шрифты и референсы.
7. Интерактивность: фильтрация проектов, анимации, формы, скачивание CV и другие функции.
8. Требования к адаптивности и доступности.
9. Способ локального запуска и публикации.
10. Environment variables и правила работы с персональными данными, если они понадобятся.

## Порядок дальнейшей работы

1. Для каждой самостоятельной задачи создать Issue и карточку в GitHub Project `CV Portfolio`.
2. Создать отдельную task-ветку от `develop`; не работать напрямую в `main`.
3. Перед изменениями изучить `AGENTS.md`, структуру, npm scripts, конфигурации, assets и связанные компоненты.
4. Установить зависимости командой `npm ci`.
5. После изменений выполнить `npm run lint`, `npm run build` и доступные ручные/smoke-проверки.
6. Подготовить Conventional Commit, code review и Pull Request в согласованную базовую ветку.
7. Перед production deploy убедиться, что Vercel использует ветку с приложением, а environment variables EmailJS настроены без публикации секретов.
8. После merge/deploy обновить Issue, Project и этот файл фактическими ссылками и результатами.

## Правила сохранения решений

- Не выдавать неподтверждённые требования за факты.
- Не добавлять зависимости без необходимости и объяснения.
- Не перезаписывать пользовательские изменения.
- Не хранить секреты и персональные данные в репозитории.
- После каждой заметной задачи фиксировать изменённые файлы, проверки, ограничения и статус публикации.

## Проверки перед завершением задачи

Минимальный набор проверок определяется фактическим стеком проекта. Обычно это lint, typecheck, тесты, build и ручная проверка адаптивности. Неприменимые проверки нужно явно отметить в итоговом отчёте.

## Внешние действия

До подтверждения LeonID не выполнять push, merge, создание GitHub Issue/PR, deployment, изменение environment variables или production infrastructure.
