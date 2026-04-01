import Link from "next/link";
import { Container } from "@/src/components/layout/container";

export default function NotFound() {
  return (
    <div className="py-24">
      <Container>
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold text-slate-900">Page not found</h1>
          <p className="mt-4 text-lg text-slate-600">
            The page you’re looking for does not exist or may have been moved.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Return Home
          </Link>
        </div>
      </Container>
    </div>
  );
}