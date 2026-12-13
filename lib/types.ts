
// Пока ток русский и английский
export type Lang = "ru" | "en";

export type Theme = "light" | "dark";

// Тут сразу оба перевода
export interface LocalizedText {
  ru: string;
  en: string;
}

export type ProjectCategory = "website" | "tool" | "app";

export interface Project {
  id: number;
  title: string;
  category: ProjectCategory;
  shortDescription: LocalizedText; // В карточке коротко
  fullDescription: LocalizedText;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  image?: string;
}

export interface Skill {
  name: LocalizedText;
  level: LocalizedText;
}
