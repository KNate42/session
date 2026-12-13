import { Translation } from "@/lib/translations";
import SectionTitle from "./SectionTitle";

interface AboutProps {
  t: Translation;
}

export default function About({ t }: AboutProps) {
  // Пока про себя ничего не написал, пустые строки убираю (Убрал)
  const paragraphs = [t.about.paragraph1, t.about.paragraph2].filter(Boolean);

  return (
    <section id="about" aria-labelledby="about-title" className="bg-surface px-4 py-16 md:px-6">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[240px_1fr]">
        {/* Фотку не захотел вставлять, стесняюсь. Будут инициалы */}
        <div className="mx-auto flex aspect-square w-48 items-center justify-center rounded-full border-4 border-accent bg-bg text-5xl font-bold text-accent md:w-full">
          {t.about.initials}
        </div>

        <div>
          <SectionTitle id="about-title">{t.about.title}</SectionTitle>

          {paragraphs.length > 0 ? (
            paragraphs.map((p, i) => (
              <p key={i} className="mb-4 max-w-2xl text-muted">
                {p}
              </p>
            ))
          ) : (
            <p className="max-w-2xl italic text-muted">{t.about.placeholder}</p>
          )}
        </div>
      </div>
    </section>
  );
}
