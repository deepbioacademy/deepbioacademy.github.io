import type { ReactNode } from "react";

// One layout for the legal pages (/terms, /privacy); each page supplies only its text.
export type LegalSection = { title: string; body: ReactNode[] };

export const CONTACT_EMAIL = "support@deepbioacademy.com";

export const legalLink = "font-semibold text-brand-600 underline underline-offset-2 hover:text-brand-700";

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <main className="bg-white text-slate-900 py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-600">Legal</p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight">{title}</h1>
        <p className="mt-4 text-sm text-slate-600">Last updated: {updated}</p>
        <p className="mt-8 text-base text-slate-700 leading-relaxed">{intro}</p>

        <ol className="mt-10 rounded-xl bg-slate-50 border border-slate-200 p-6 space-y-2 text-sm list-decimal list-inside">
          {sections.map((s, i) => (
            <li key={s.title}>
              <a href={`#section-${i + 1}`} className={legalLink}>
                {s.title}
              </a>
            </li>
          ))}
        </ol>

        {sections.map((s, i) => (
          <section key={s.title} id={`section-${i + 1}`} className="mt-12 scroll-mt-24">
            <h2 className="text-xl font-extrabold tracking-tight">
              {i + 1}. {s.title}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-700 leading-relaxed">
              {s.body.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
