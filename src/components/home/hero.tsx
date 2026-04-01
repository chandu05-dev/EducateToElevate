import { ButtonLink } from "@/src/components/shared/button-link";
import { Container } from "@/src/components/layout/container";

export function Hero() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
            Educate to Elevate
          </p>
          <h1 className="mt-4 text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Helping children through education, service, and community support.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            We are building a nonprofit focused on meaningful programs, dedicated
            volunteers, and sustainable impact for children in need.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/get-involved">Get Involved</ButtonLink>
            <ButtonLink href="/donate" variant="secondary">
              Donate
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}