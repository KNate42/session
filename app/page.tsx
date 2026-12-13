"use client"; /* Тут useState и useEffect, без него никуда */

import { useEffect, useState } from "react";
import { Lang, Theme } from "@/lib/types";
import { translations } from "@/lib/translations";

/* Импортируем родные компоненты. Выучил :) */
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [lang, setLang] = useState<Lang>("ru");
  const [theme, setTheme] = useState<Theme>("light");

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // А сами кнопки в Header
  function toggleLang() {
    setLang(lang === "ru" ? "en" : "ru");
  }

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <>
      <Header
        t={t}
        lang={lang}
        theme={theme}
        onToggleLang={toggleLang}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero t={t} />
        <About t={t} />
        <Skills t={t} lang={lang} />
        <Projects t={t} lang={lang} />
        <Contact t={t} />
      </main>

      <Footer t={t} />
    </>
  );
}

