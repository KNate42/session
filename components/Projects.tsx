"use client";

import { useState } from "react";
import { Lang, Project, ProjectCategory } from "@/lib/types";
import { Translation } from "@/lib/translations";
import { projects } from "@/data/projects";
import SectionTitle from "./SectionTitle";
import ProjectFilter from "./ProjectFilter";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

interface ProjectsProps {
  t: Translation;
  lang: Lang;
}

// Тут храню, что выбрал в фильтре
// Ну и какой проект открыл. Если null, то никакой
export default function Projects({ t, lang }: ProjectsProps) {
  const [category, setCategory] = useState<ProjectCategory | "all">("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    category === "all" ? projects : projects.filter((p) => p.category === category);

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-surface px-4 py-16 md:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle id="projects-title">{t.projects.title}</SectionTitle>

        <ProjectFilter t={t} active={category} onChange={setCategory} />

        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                lang={lang}
                t={t}
                onOpen={() => setSelected(project)}
              />
            ))}
          </div>
        ) : (
          // Сюда попаду, если в категории пока пусто
          <p className="text-muted">{t.projects.empty}</p>
        )}
      </div>

      {selected && (
        <ProjectModal
          project={selected}
          lang={lang}
          t={t}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
