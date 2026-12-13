import { Project } from "@/lib/types";

// Добавляю проект сюда, а карточку уже map отрисует
// В image кидаю прямую ссылку на скрин

export const projects: Project[] = [
  {
    id: 1,
    title: "Personal Website",
    image: "https://i.ibb.co.com/fdgkSn7z/image.png",
    category: "website",
    shortDescription: {
      ru: "Мой первый сайт-портфолио на GitHub Pages.",
      en: "My first portfolio website on GitHub Pages.",
    },
    fullDescription: {
      ru: "Статичный сайт-визитка: кто я, мои проекты, навыки и контакты. Хостинг на GitHub Pages, картинки в формате WebP, настроены Open Graph теги для красивого превью ссылки.",
      en: "A static personal site: who I am, my projects, skills and contacts. Hosted on GitHub Pages, images in WebP format, Open Graph tags for a nice link preview.",
    },
    tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    liveUrl: "https://knate42.github.io/",
    repoUrl: "https://github.com/KNate42/knate42.github.io",
  },
  {
    id: 2,
    title: "Lesson Planner",
    image: "https://i.ibb.co.com/Rpwxg3M8/image.png",
    category: "tool",
    shortDescription: {
      ru: "Планнер уроков: расписание на неделю с экспортом в PNG.",
      en: "Weekly class timetable builder with PNG export.",
    },
    fullDescription: {
      ru: "Веб-инструмент для составления расписания уроков на неделю. Можно добавить урок по дню, времени и названию, отредактировать его кликом по ячейке таблицы и скачать готовое расписание картинкой PNG.",
      en: "A web tool for building a weekly class schedule. You add a lesson by day, time and name, edit it by clicking a table cell and download the finished schedule as a PNG image.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://knate42.github.io/schedule/",
    repoUrl: "https://github.com/KNate42/schedule",
  },
  {
    id: 3,
    title: "Concert Program",
    image: "https://i.ibb.co.com/VK72QMg/image.png",
    category: "tool",
    shortDescription: {
      ru: "Конструктор программы концерта с экспортом в Word и PDF.",
      en: "Concert program builder with Word and PDF export.",
    },
    fullDescription: {
      ru: "Общий онлайн-редактор программы концерта: вводишь исполнителей и названия номеров, сразу видишь превью. Есть режимы для детского и взрослого концерта, автосохранение, выгрузка в Word и печать в PDF. Редактировать может любой, у кого есть ссылка.",
      en: "A shared online editor for a concert program: enter performers and song titles and see a live preview. It has children's and adult modes, autosave, Word export and printing to PDF. Anyone with the link can edit.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://concert.anfinogentov.site/",
  },
  {
    id: 4,
    title: "TaylerShop",
    image: "https://i.ibb.co.com/6Rj0XN74/image.png",
    category: "website",
    shortDescription: {
      ru: "Интернет-магазин одежды в Петропавловске.",
      en: "Online clothing store in Petropavlovsk.",
    },
    fullDescription: {
      ru: "Сайт магазина одежды: каталог, корзина, избранное, FAQ и пошив на заказ. Заказы оформляются через Telegram, оплата через Kaspi, доставка по СНГ.",
      en: "A clothing store website: catalogue, cart, favorites, FAQ and made-to-order service. Orders go through Telegram, payment via Kaspi, delivery across the CIS.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://taylershop.store/",
  },
  {
    id: 5,
    title: "ModernSI",
    image: "https://i.ibb.co.com/hRpgLdMw/image.png",
    category: "website",
    shortDescription: {
      ru: "Студенческая сеть: идеи, голосование и события.",
      en: "Student network: ideas, voting and events.",
    },
    fullDescription: {
      ru: "Дизайн-превью платформы для студентов девяти микрокампусов. Студенты предлагают идеи, голосуют за них и превращают в настоящие мероприятия. Есть тёмная тема. Цифры и имена на сайте пока демонстрационные.",
      en: "A design preview of a platform for students of nine micro-campuses. Students pitch ideas, vote for them and turn them into real events. Has a dark theme. Numbers and names are sample data for now.",
    },
    tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    liveUrl: "https://knate42.github.io/ModernSI/",
    repoUrl: "https://github.com/KNate42/ModernSI",
  },
  {
    id: 6,
    title: "Hush Browser",
    category: "app",
    shortDescription: {
      ru: "Браузер на базе Firefox, который ест меньше памяти.",
      en: "A Firefox-based browser that uses less memory.",
    },
    fullDescription: {
      ru: "Модифицированный Firefox ESR для Windows. Выгружает из памяти вкладки, которые не трогали 5 минут, скрывает от сайтов переключение вкладок и вставку текста, сразу включает защиту от трекинга и uBlock Origin. Сборка и тесты написаны на Python.",
      en: "A modified Firefox ESR for Windows. It unloads tabs idle for 5 minutes, hides tab switching and pasting from websites, and ships with strict tracking protection and uBlock Origin. Build scripts and tests are written in Python.",
    },
    tech: ["Python", "Firefox ESR", "Selenium"],
    repoUrl: "https://github.com/KNate42/hush-browser",
  },
];
