import { Translation } from "@/lib/translations";
import LinkButton from "./LinkButton";

interface HeroProps {
  t: Translation;
}

// Тут я и две кнопки :)
export default function Hero({ t }: HeroProps) {
  return (
    <section id="home" className="px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-muted">{t.hero.greeting}</p>

        <h1 className="mt-2 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
          {t.hero.name}
        </h1>

        <p className="mt-3 text-xl font-medium text-accent md:text-2xl">{t.hero.role}</p>

        <p className="mt-6 max-w-xl text-muted">{t.hero.text}</p>

        {/* Не влезли в ряд, переношу */}
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="#projects">{t.hero.projectsBtn}</LinkButton>
          <LinkButton href="#contact" variant="outline">
            {t.hero.contactBtn}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
