import Image from "next/image";
import { Lang, Project } from "@/lib/types";
import { Translation } from "@/lib/translations";

interface ProjectCardProps {
  project: Project;
  lang: Lang;
  t: Translation;
  onOpen: () => void;
}

export default function ProjectCard({ project, lang, t, onOpen }: ProjectCardProps) {
  return (
    // Текста у всех по-разному, а кнопки хочу на одном уровне
    <article className="group flex flex-col overflow-hidden rounded-[var(--radius)] border border-border bg-bg transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-video bg-accent/10">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${t.projects.screenshot} ${project.title}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          // Нет скрина, пишу название
          <div className="flex h-full items-center justify-center text-xl font-bold text-accent">
            {project.title}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold group-hover:text-accent">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted">{project.shortDescription[lang]}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.projects.tech}>
          {project.tech.map((item) => (
            <li key={item} className="rounded bg-surface px-2 py-1 text-xs text-muted">
              {item}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onOpen}
          className="mt-5 self-start font-medium text-accent hover:underline"
        >
          {t.projects.more} →
        </button>
      </div>
    </article>
  );
}
