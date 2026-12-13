import { Lang } from "@/lib/types";
import { Translation } from "@/lib/translations";
import { skills } from "@/data/skills";
import SectionTitle from "./SectionTitle";

interface SkillsProps {
  t: Translation;
  lang: Lang;
}

// Сами навыки вписываю в data/skills.ts
export default function Skills({ t, lang }: SkillsProps) {
  return (
    <section id="skills" aria-labelledby="skills-title" className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle id="skills-title">{t.skills.title}</SectionTitle>

        {/* На телефоне по два, дальше по три и по шесть */}
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {skills.map((skill) => (
            <li
              key={skill.name.en}
              className="rounded-[var(--radius)] border border-border p-4 text-center transition-colors hover:border-accent"
            >
              <p className="font-semibold">{skill.name[lang]}</p>
              <p className="text-sm text-muted">{skill.level[lang]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
