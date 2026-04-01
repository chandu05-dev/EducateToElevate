import { ButtonLink } from "./button-link";

type CtaCardProps = {
  title: string;
  description: string;
  href: string;
  buttonText: string;
};

export function CtaCard({
  title,
  description,
  href,
  buttonText,
}: CtaCardProps) {
  return (
    <div className="rounded-3xl bg-blue-700 p-8 text-white shadow-sm">
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-blue-100">
        {description}
      </p>
      <div className="mt-6">
        <ButtonLink href={href} variant="secondary">
          {buttonText}
        </ButtonLink>
      </div>
    </div>
  );
}