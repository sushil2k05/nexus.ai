import { type ReactNode } from "react";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
  align = "center",
}: SectionProps) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-7xl px-6 py-24 sm:py-28 lg:py-32 ${className}`}
    >
      {(eyebrow || title || description) && (
        <header className={`max-w-2xl ${alignCls} mb-14 sm:mb-16`}>
          {eyebrow && (
            <div className="reveal mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-[--electric] shadow-[0_0_12px_var(--electric)]" />
              {eyebrow}
            </div>
          )}
          {title && (
            <h2 className="reveal text-balance text-3xl font-semibold leading-[1.05] tracking-tight text-gradient sm:text-4xl lg:text-5xl">
              {title}
            </h2>
          )}
          {description && (
            <p className="reveal mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
