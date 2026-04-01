import { ReactNode } from "react";
import { Container } from "./container";

type SectionProps = {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function Section({
  title,
  description,
  children,
  className = "",
}: SectionProps) {
  return (
    <section className={`py-16 sm:py-20 ${className}`}>
      <Container>
        {(title || description) && (
          <div className="mb-10 max-w-3xl">
            {title && (
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-lg leading-8 text-slate-600">
                {description}
              </p>
            )}
          </div>
        )}

        {children}
      </Container>
    </section>
  );
}