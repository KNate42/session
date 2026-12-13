import { Translation } from "@/lib/translations";
import SectionTitle from "./SectionTitle";

interface ContactProps {
  t: Translation;
}

// Тут ещё почту и телегу свои вписать (сделал)
const contacts = [
  { label: "GitHub", value: "KNate42", href: "https://github.com/KNate42" },
  { label: "Email", value: "ISUUS5157@ku.edu.kz", href: "mailto:ISUUS5157@ku.edu.kz" },
  { label: "Telegram", value: "@KNate42", href: "https://t.me/KNate42" },
];

export default function Contact({ t }: ContactProps) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle id="contact-title">{t.contact.title}</SectionTitle>
        <p className="mb-8 max-w-xl text-muted">{t.contact.text}</p>

        <ul className="grid gap-4 sm:grid-cols-3">
          {contacts.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="block rounded-[var(--radius)] border border-border p-5 transition-colors hover:border-accent"
              >
                <span className="block text-sm text-muted">{c.label}</span>
                {/* А то на телефоне почта вылезет за край */}
                <span className="block break-all font-semibold">{c.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
