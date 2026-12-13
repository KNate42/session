// Выглядит как кнопка, по факту ссылка
// Её же потом использую в модалке

interface LinkButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline"; // Залить или оставить ток рамку
  external?: boolean;
}

export default function LinkButton({
  href,
  children,
  variant = "primary",
  external = false,
}: LinkButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-5 py-2.5 font-medium transition-colors";

  const styles =
    variant === "primary"
      ? "bg-accent text-accent-text hover:bg-accent-hover"
      : "border border-accent text-accent hover:bg-accent hover:text-accent-text";

  return (
    <a
      href={href}
      className={`${base} ${styles}`}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
