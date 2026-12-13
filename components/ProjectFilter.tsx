import { ProjectCategory } from "@/lib/types";
import { Translation } from "@/lib/translations";

interface ProjectFilterProps {
  t: Translation;
  active: ProjectCategory | "all";
  onChange: (category: ProjectCategory | "all") => void;
}

export default function ProjectFilter({ t, active, onChange }: ProjectFilterProps) {
  // Категории те же, меняю ток подписи
  const options: { value: ProjectCategory | "all"; label: string }[] = [
    { value: "all", label: t.projects.all },
    { value: "website", label: t.projects.website },
    { value: "tool", label: t.projects.tool },
    { value: "app", label: t.projects.app },
  ];

  return (
    <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={t.projects.title}>
      {options.map((option) => {
        const isActive = option.value === active;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            // Чтоб и скринридер знал, что я выбрал
            aria-pressed={isActive}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "border-accent bg-accent text-accent-text"
                : "border-border bg-bg text-muted hover:border-accent hover:text-accent"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
