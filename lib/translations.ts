/* Вот с одной стороны так Bilim Class вщзломали, а с другой это оч удонбо.
Ну ладно, не прям так, но их ломанули через источник переводов текста */
import { Lang } from "./types";

// Тут оба языка, чтоб по компонентам тексты не искать

const ru = {
  nav: {
    home: "Главная",
    about: "Обо мне",
    skills: "Навыки",
    projects: "Проекты",
    contact: "Контакты",
  },
  header: {
    mainNav: "Основная навигация",
    mobileNav: "Мобильная навигация",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    toDark: "Включить тёмную тему",
    toLight: "Включить светлую тему",
    switchLang: "Switch to English",
  },
  hero: {
    greeting: "Привет, я",
    name: "Никита Анфиногентов",
    role: "Студент Data Science",
    text: "Я самый обычный студент. Учусь программировать и потихоньку берусь за коммерческие проекты. Ну, время от времени…",
    projectsBtn: "Смотреть проекты",
    contactBtn: "Связаться",
  },
  about: {
    title: "Обо мне",
    // Про себя потом допишу -- дописал
    initials: "НА",
    paragraph1: "Я учусь на факультете МК в университете имени Манаша Козыбаева. Это портфолио я сделал для учёбы, чтобы показать, что уже умею во фронтенде.",
    paragraph2: "Разрабатываю модели машинного обучения, делаю сайты и онлайн-платформы от интерфейса до серверной части. Ещё работаю над игровым сервером. Во всех этих направлениях я пока джуниор. А ещё дорабатываю приложения, например браузер Hush.",
    placeholder: "Пасхалка",
  },
  skills: {
    title: "Навыки",
  },
  projects: {
    title: "Проекты",
    all: "Все",
    website: "Сайты",
    tool: "Веб-инструменты",
    app: "Приложения",
    more: "Подробнее",
    screenshot: "Скриншот проекта",
    empty: "В этой категории пока нет проектов.",
    tech: "Технологии",
    live: "Открыть сайт",
    repo: "GitHub",
    close: "Закрыть",
  },
  contact: {
    title: "Контакты",
    text: "Пишите, если хотите обсудить проект или просто задать вопрос.",
  },
  footer: {
    author: "Анфиногентов Никита Сергеевич",
    made: "Сделано для курса «Introduction to Web Design»",
    source: "Исходный код",
  },
};

// Тип беру из ru, так что в en ничего не забуду :)
export type Translation = typeof ru;

const en: Translation = {
  nav: {
    home: "Home",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    contact: "Contact",
  },
  header: {
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
    switchLang: "Переключить на русский",
  },
  hero: {
    greeting: "Hi, I'm",
    name: "Nikita Anfinogentov",
    role: "Data Science student",
    text: "I’m just a regular student learning to code. I take on paid projects, too. Well, every now and then…",
    projectsBtn: "View projects",
    contactBtn: "Contact me",
  },
  about: {
    title: "About me",
    initials: "NA",
    paragraph1: "I study at the International Campus of Manash Kozybayev North Kazakhstan University. I built this portfolio for class to show what I’ve learned about front-end development so far.",
    paragraph2: "I build machine learning models and work on both the front end and back end of websites and online platforms. I’m also developing a game server. I’m still a junior developer in all three areas. I also customize existing apps, including Hush Browser.",
    placeholder: "Easter egg",
  },
  skills: {
    title: "Skills",
  },
  projects: {
    title: "Projects",
    all: "All",
    website: "Websites",
    tool: "Web tools",
    app: "Apps",
    more: "Details",
    screenshot: "Screenshot of",
    empty: "No projects in this category yet.",
    tech: "Technologies",
    live: "Open website",
    repo: "GitHub",
    close: "Close",
  },
  contact: {
    title: "Contact",
    text: "Want to talk about a project or ask a question? Get in touch.",
  },
  footer: {
    author: "Nikita Sergeevich Anfinogentov",
    made: "Built for the Introduction to Web Design course",
    source: "Source code",
  },
};

export const translations: Record<Lang, Translation> = { ru, en };
