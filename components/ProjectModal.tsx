"use client";

import { useEffect, useRef } from "react";
import { Lang, Project } from "@/lib/types";
import { Translation } from "@/lib/translations";
import LinkButton from "./LinkButton";

interface ProjectModalProps {
  project: Project;
  lang: Lang;
  t: Translation;
  onClose: () => void;
}

export default function ProjectModal({ project, lang, t, onClose }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Сразу на крестик, чтоб до него табом не идти
    closeBtnRef.current?.focus();

    // А то вместе с модалкой ещё и сайт листается
    document.body.style.overflow = "hidden";

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        // Без этого кликну по тексту и сам же закрою модалку
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[var(--radius)] bg-bg p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <h3 id="modal-title" className="text-2xl font-bold">
            {project.title}
          </h3>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.projects.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border hover:border-accent hover:text-accent"
          >
            ✕
          </button>
        </div>

        <p className="mt-4 text-muted">{project.fullDescription[lang]}</p>

        <h4 className="mt-6 font-semibold">{t.projects.tech}</h4>
        <ul className="mt-2 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <li key={item} className="rounded bg-surface px-2 py-1 text-sm">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.liveUrl && (
            <LinkButton href={project.liveUrl} external>
              {t.projects.live}
            </LinkButton>
          )}
          {project.repoUrl && (
            <LinkButton href={project.repoUrl} variant="outline" external>
              {t.projects.repo}
            </LinkButton>
          )}
        </div>
      </div>
    </div>
  );
}
