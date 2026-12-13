// Заголовки везде одинаковые, вот и вынес отдельно

interface SectionTitleProps {
  id: string; // Сюда же ссылаюсь в aria-labelledby
  children: React.ReactNode;
}

export default function SectionTitle({ id, children }: SectionTitleProps) {
  return (
    <h2 id={id} className="mb-8 text-2xl font-bold md:text-3xl">
      {children}
      <span className="mt-2 block h-1 w-12 rounded bg-accent" aria-hidden="true" />
    </h2>
  );
}
