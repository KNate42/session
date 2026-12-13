"use client";

import { useState } from "react";
import { Lang, Theme } from "@/lib/types";
import { Translation } from "@/lib/translations";

interface HeaderProps {
  t: Translation;
  lang: Lang;
  theme: Theme;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export default function Header({
  t,
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#skills", label: t.nav.skills },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ];

  // Вынес отдельно, а то три раза одно и то же
  const iconBtn =
    "flex h-10 w-10 items-center justify-center rounded-full border border-border text-sm font-semibold hover:border-accent hover:text-accent";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <a href="#home" className="text-lg font-bold">
          Nikita<span className="text-accent">.</span>
        </a>

        <nav className="hidden md:block" aria-label={t.header.mainNav}>
          <ul className="flex gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link text-muted hover:text-text">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Если сейчас русский, на кнопке EN. Ну и наоборот */}
          <button
            type="button"
            onClick={onToggleLang}
            className={iconBtn}
            aria-label={t.header.switchLang}
          >
            {lang === "ru" ? "EN" : "RU"}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className={iconBtn}
            aria-label={theme === "light" ? t.header.toDark : t.header.toLight}
          >
            {theme === "light" ? "☾" : "☀"}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`${iconBtn} md:hidden`}
            aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="border-t border-border md:hidden" aria-label={t.header.mobileNav}>
          <ul className="flex flex-col px-4 py-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)} // Перешли по ссылке, меню можно закрыть
                  className="block py-3 text-muted hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
