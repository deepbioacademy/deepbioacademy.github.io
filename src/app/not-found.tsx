import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export const metadata = {
  title: "Page Not Found",
};

const destinations = [
  { href: "/programs", label: "Programs" },
  { href: "/tutorials", label: "Tutorials" },
  { href: "/blog", label: "Mentee stories" },
  { href: "/programs", label: "Apply" },
];

export default function NotFound() {
  return (
    <section className="flex-1 flex items-center bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-xl mx-auto px-6 py-24 text-center">
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 border border-brand-100">
          <Compass className="h-6 w-6 text-brand-600" strokeWidth={1.75} />
        </div>
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Error 404</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-4 text-base text-slate-600 leading-relaxed">
          The link may be outdated or the page may have moved. Try one of these instead.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {destinations.map((d) => (
            <Link
              key={d.href}
              href={d.href}
              className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-sm font-medium text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors"
            >
              {d.label}
            </Link>
          ))}
        </div>

        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to homepage
        </Link>
      </div>
    </section>
  );
}
