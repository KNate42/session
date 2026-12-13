import { Translation } from "@/lib/translations";

interface FooterProps {
  t: Translation;
}

export default function Footer({ t }: FooterProps) {
  return (
    <footer className="border-t border-border px-4 py-8 md:px-6">
      {/* На телефоне ставлю всё друг под другом */}
      <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © 2026 {t.footer.author} · ISU2511
        </p>
        <p>{t.footer.made}</p>
        <a
          href="https://github.com/knate42/session"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline"
        >
          {t.footer.source}
        </a>
      </div>
    </footer>
  );
}
