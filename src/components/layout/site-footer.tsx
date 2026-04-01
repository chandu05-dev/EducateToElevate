import Link from "next/link";
import { Container } from "./container";
import { navigation } from "@/src/data/navigation";
import { siteConfig } from "@/src/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              {siteConfig.name}
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
              Supporting children through education, service, volunteerism, and
              meaningful community impact.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-900">
              Navigation
            </h4>
            <div className="mt-4 grid gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-slate-600 hover:text-blue-700"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-900">
              Contact
            </h4>
            <p className="mt-4 text-sm text-slate-600">{siteConfig.email}</p>
            <p className="mt-2 text-sm text-slate-600">
              More contact and volunteer systems can be added as the nonprofit grows.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}