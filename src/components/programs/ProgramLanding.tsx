import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ACADEMY_PROGRAMS } from "@/data/programs";
import { Banknote, CalendarClock, Check, ClipboardCheck, Plus } from "lucide-react";

// One layout for the AI program pages; each page supplies only its content.
// The AI programs; each page lists the others under "Looking for something else?".
const AI_PROGRAMS = [
  {
    slug: "ai-scholars",
    kicker: "Group · Beginner",
    title: "Junior AI Scholars",
    body: "Learn Python and the core ideas of AI in a small group. No experience needed.",
  },
  {
    slug: "pre-university-computational-biology",
    kicker: "Group · Beginner · Biology",
    title: "Pre-University Computational Biology",
    body: "Learn Python and Biopython, then analyse real DNA and protein sequences. No experience needed.",
  },
  {
    slug: "ai-research-lab",
    kicker: "1-on-1 · Report and presentation",
    title: "Junior AI Research Lab",
    body: "Build your own AI model over 12 weeks, ending with a report and a presentation.",
  },
  {
    slug: "ai-fellowship",
    kicker: "1-on-1 · Paper",
    title: "Junior AI Fellowship",
    body: "Fifteen 1-on-1 sessions and a publication advisor, ending in a paper you submit.",
  },
  {
    slug: "deep-dive-ai-medicine",
    kicker: "Group · Specialist track",
    title: "Junior Deep Dive: AI + Medicine",
    body: "See how AI is used in diagnosis, medical imaging and genomics. No experience needed.",
  },
  {
    slug: "bio-ai-scholars",
    kicker: "Group · University students",
    title: "Bio-AI Scholars Program",
    body: "Learn machine learning and deep learning on gene, protein and image data. No experience needed.",
  },
  {
    slug: "medai-scholars",
    kicker: "Group · Medical students",
    title: "MedAI Scholars",
    body: "Build and test AI models for medical data without code. For MBBS and BDS students.",
  },
];

export type ProgramLandingContent = {
  /** Program name, used in the FAQ heading. */
  name: string;
  /** Route segment under /programs; hides this program from its own "something else" cards and finds its applyUrl in data/programs.ts. */
  slug: string;
  prerequisites: ReactNode[];
  /** e.g. "BDT 5,000". Shown as "To be announced" until set. */
  fee?: string;
  /** e.g. "Cohort 01: 15 February 2027". Shown as "To be announced" until set. */
  deadline?: string;
  overline: string;
  h1: string;
  lead: string;
  pills: string[];
  glance: { value: string; label: string; sub: string }[];
  glanceNote: ReactNode;
  briefTitle: string;
  summary: { kicker: string; title: string; body: string }[];
  briefAside?: ReactNode;
  /** Drops the "Looking for something else?" section and the Compare AI programs buttons. */
  hideOtherPrograms?: boolean;
  outcomesLead: string;
  outcomes: { title: string; body: string }[];
  whoFor: ReactNode[];
  howItRuns: ReactNode[];
  curriculumTitle: string;
  phases: { sessions: string; title: string; body: string }[];
  projectTitle: string;
  projectBody: string[];
  projectSteps: string[];
  proofTitle: string;
  proof: { value: string; body: string }[];
  certificateBody: string;
  certificateValue: string;
  certificateLabel: string;
  faqs: { q: string; a: string }[];
  /** Hands-on projects shown as image cards. The section is hidden when omitted. */
  caseStudies?: {
    title: string;
    lead: string;
    items: {
      specialty: string;
      title: string;
      body: string;
      /** e.g. "Session 1 · Image model" */
      tag: string;
      image: string;
      alt: string;
      /** Source page, author and licence of the image, listed under the grid. Omit for our own illustrations. */
      credit?: { href: string; by: string; licence: string };
    }[];
  };
  /** No-code tools used in the program. The section is hidden when omitted. */
  tools?: { name: string; kicker: string; body: string; href: string }[];
  /** Where students go after the program. The section is hidden when omitted. */
  next?: {
    title: string;
    lead: string;
    items: { kicker: string; title: string; body: string; href?: string; linkLabel?: string }[];
    note?: string;
  };
  ctaTitle?: string;
  ctaBody?: string;
};

// Brand rule: white ground, #226091 (brand-600) as the accent, #e3edf6 (brand-100) as the tint.
const btn =
  "inline-flex items-center justify-center px-8 py-3 rounded-full font-bold text-xs uppercase tracking-wider transition-colors";
const primaryBtn = `${btn} bg-brand-600 text-white hover:bg-brand-700`;
const outlineBtn = `${btn} border border-brand-600 text-brand-600 hover:bg-brand-100`;
const h2 = "text-2xl sm:text-3xl font-extrabold tracking-tight text-center";
const container = "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8";

export default function ProgramLanding({ c }: { c: ProgramLandingContent }) {
  // Apply buttons open the program's Google Form (applyUrl in data/programs.ts); until one is set they jump to the application details.
  const formUrl = ACADEMY_PROGRAMS.find((p) => p.slug === c.slug)?.applyUrl;
  const apply = formUrl?.startsWith("http")
    ? { href: formUrl, target: "_blank", rel: "noopener noreferrer" }
    : { href: "#application" };
  return (
    <main className="text-slate-900">
      {/* Hero */}
      <section className="bg-white py-16 lg:py-24 border-b border-slate-200">
        <div className={`${container} grid lg:grid-cols-2 gap-12 items-center`}>
          <div className="space-y-6">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
              {c.overline}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight leading-[1.15]">
              {c.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {c.lead}
            </p>
            <ul className="grid grid-cols-2 gap-3 max-w-md">
              {c.pills.map((p) => (
                <li
                  key={p}
                  className="rounded-full bg-brand-100 text-brand-700 px-3 py-1.5 text-center text-[11px] font-bold uppercase tracking-wider"
                >
                  {p}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md">
              <a {...apply} className={`${primaryBtn} flex-1`}>
                Apply now
              </a>
              <a href="#curriculum" className={`${outlineBtn} flex-1`}>
                See the curriculum
              </a>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 max-w-sm w-full lg:justify-self-end">
            <p className="text-sm font-bold pb-4 border-b border-slate-200">The program in numbers</p>
            <dl className="divide-y divide-slate-200">
              {c.glance.map((g) => (
                <div key={g.label} className="flex items-center gap-4 py-4">
                  <dd className="w-14 h-12 shrink-0 rounded-lg bg-brand-100 text-brand-600 font-extrabold text-xl flex items-center justify-center">
                    {g.value}
                  </dd>
                  <dt>
                    <span className="block text-sm font-bold">{g.label}</span>
                    <span className="block text-xs text-slate-600">{g.sub}</span>
                  </dt>
                </div>
              ))}
            </dl>
            <p className="mt-2 rounded-xl bg-brand-100 text-slate-900 text-xs leading-relaxed p-4">
              {c.glanceNote}
            </p>
          </div>
        </div>
      </section>

      {/* In brief */}
      <section className="bg-brand-100 py-16">
        <div className={container}>
          <h2 className={h2}>{c.briefTitle}</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {c.summary.map((s) => (
              <div key={s.kicker} className="bg-white rounded-xl border border-brand-200 p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-600">{s.kicker}</p>
                <p className="mt-4 text-lg font-extrabold">{s.title}</p>
                <p className="mt-4 text-sm text-slate-600 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
          {c.briefAside && <p className="mt-10 text-center text-sm text-slate-700">{c.briefAside}</p>}
        </div>
      </section>

      {/* What you take away */}
      <section className="bg-white py-16">
        <div className={container}>
          <h2 className={h2}>What you take away</h2>
          <p className="mt-5 text-center text-sm text-slate-600">
            {c.outcomesLead}
          </p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {c.outcomes.map((o) => (
              <div key={o.title} className="rounded-xl border border-slate-200 p-5">
                <p className="flex gap-2 font-bold leading-snug">
                  <Check className="w-4 h-4 mt-1 shrink-0 text-brand-600" aria-hidden />
                  {o.title}
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{o.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Right for you? */}
      <section className="bg-slate-50 py-16 border-y border-slate-200">
        <div className={container}>
          <h2 className={h2}>Is this the right program for you?</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-brand-100 p-8 sm:p-10">
              <h3 className="font-bold">Who it&apos;s for</h3>
              <ul className="mt-4 space-y-3 list-disc pl-5 text-sm leading-relaxed">
                {c.whoFor.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-8 sm:p-10">
              <h3 className="font-bold">How it runs</h3>
              <ul className="mt-4 space-y-3 list-disc pl-5 text-sm leading-relaxed">
                {c.howItRuns.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum + final project */}
      <section id="curriculum" className="bg-white py-16 scroll-mt-20">
        <div className={container}>
          <h2 className={h2}>{c.curriculumTitle}</h2>
          <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {c.phases.map((p, i) => (
              <li key={p.sessions}>
                <span className="w-9 h-9 rounded-full bg-brand-600 text-white font-bold text-sm flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-brand-600">{p.sessions}</p>
                <h3 className="mt-3 font-bold">{p.title}</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{p.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 rounded-2xl bg-brand-100 p-8 sm:p-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-extrabold">{c.projectTitle}</h3>
              {c.projectBody.map((t) => (
                <p key={t} className="mt-4 text-sm text-slate-700 leading-relaxed">
                  {t}
                </p>
              ))}
            </div>
            <ol className="space-y-3 list-decimal pl-5 text-sm leading-relaxed">
              {c.projectSteps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Case studies */}
      {c.caseStudies && (
        <section className="bg-slate-50 py-16 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className={h2}>{c.caseStudies.title}</h2>
            <p className="mt-5 max-w-2xl mx-auto text-center text-sm text-slate-600 leading-relaxed">
              {c.caseStudies.lead}
            </p>
            <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {c.caseStudies.items.map((cs, i) => (
                <li key={cs.title} className="flex flex-col overflow-hidden rounded-xl bg-white border border-slate-200">
                  <div className="relative aspect-[4/3] bg-slate-900">
                    <Image
                      src={cs.image}
                      alt={cs.alt}
                      fill
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                      // our own SVG illustrations are served as they are
                      unoptimized={cs.image.endsWith(".svg")}
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-700">
                      Case study {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-600">{cs.specialty}</p>
                    <h3 className="mt-2 font-extrabold leading-snug">{cs.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{cs.body}</p>
                    <p className="mt-auto pt-4 text-xs font-semibold text-slate-600">{cs.tag}</p>
                  </div>
                </li>
              ))}
            </ol>
            <details className="mt-8 text-xs text-slate-600">
              <summary className="cursor-pointer font-semibold text-slate-700">Image credits and licences</summary>
              <ul className="mt-3 grid sm:grid-cols-2 gap-x-8 gap-y-1">
                {c.caseStudies.items.map((cs, i) => (
                  <li key={cs.title}>
                    Case study {String(i + 1).padStart(2, "0")}:{" "}
                    {cs.credit ? (
                      <>
                        <a href={cs.credit.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand-700">
                          {cs.credit.by}
                        </a>
                        , {cs.credit.licence}, via Wikimedia Commons. Cropped and resized.
                      </>
                    ) : (
                      "illustration by DeepBio Academy."
                    )}
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </section>
      )}

      {/* Tools covered */}
      {c.tools && (
        <section className="bg-white py-16">
          <div className={container}>
            <h2 className={h2}>Tools covered</h2>
            <p className="mt-5 text-center text-sm text-slate-600">
              None of these tools needs code. Never enter information that could identify a patient.
            </p>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {c.tools.map((t) => (
                <div key={t.name} className="rounded-xl border border-slate-200 p-7">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-600">{t.kicker}</p>
                  <h3 className="mt-4 text-lg font-extrabold leading-snug">{t.name}</h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{t.body}</p>
                  <a
                    href={t.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm font-bold text-brand-600 underline underline-offset-4 hover:text-brand-700"
                  >
                    Open {t.name}
                    <span className="sr-only"> (opens in a new tab)</span> ↗
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Where students go next */}
      {c.next && (
        <section className="bg-white py-16">
          <div className={container}>
            <h2 className={h2}>{c.next.title}</h2>
            <p className="mt-5 text-center text-sm text-slate-600">{c.next.lead}</p>
            <div className={`mt-10 grid sm:grid-cols-2 gap-4 ${c.next.items.length > 2 ? "lg:grid-cols-3" : ""}`}>
              {c.next.items.map((n) => (
                <div key={n.title} className="rounded-xl border border-slate-200 p-7">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-600">{n.kicker}</p>
                  <h3 className="mt-4 text-lg font-extrabold leading-snug">{n.title}</h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{n.body}</p>
                  {n.href && (
                    <Link
                      href={n.href}
                      className="mt-4 inline-block text-sm font-bold text-brand-600 underline underline-offset-4 hover:text-brand-700"
                    >
                      {n.linkLabel ?? "Learn more"} →
                    </Link>
                  )}
                </div>
              ))}
            </div>
            {c.next.note && <p className="mt-8 text-center text-xs text-slate-600">{c.next.note}</p>}
          </div>
        </section>
      )}

      {/* Proof */}
      <section className="bg-slate-50 py-16 border-y border-slate-200">
        <div className={container}>
          <h2 className={h2}>{c.proofTitle}</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6 lg:gap-12">
            {c.proof.map((p) => (
              <div key={p.value} className="rounded-xl bg-white border border-slate-200 p-8 text-center">
                <p className="text-3xl font-extrabold text-brand-600">{p.value}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">{p.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-slate-600">DeepBio Academy figures across all programs.</p>
        </div>
      </section>

      {/* Certificate */}
      <section className="bg-white pt-16">
        <div className={container}>
          <div className="rounded-2xl bg-brand-100 p-8 sm:p-10 flex flex-col md:flex-row gap-8 md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="text-xl font-extrabold">A certificate you can verify</h2>
              <p className="mt-4 text-sm text-slate-700 leading-relaxed">
                {c.certificateBody}
              </p>
            </div>
            <div className="rounded-xl bg-brand-600 text-white px-10 py-6 text-center shrink-0">
              <p className="text-2xl font-extrabold">{c.certificateValue}</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-brand-200">{c.certificateLabel}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Program and application information */}
      <section id="application" className="bg-white pt-16 scroll-mt-20">
        <div className={container}>
          <h2 className={h2}>Program and application information</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 p-7">
              <ClipboardCheck className="w-8 h-8 text-brand-600" aria-hidden />
              <h3 className="mt-4 font-bold">Prerequisites</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-700 leading-relaxed">
                {c.prerequisites.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 p-7">
              <Banknote className="w-8 h-8 text-brand-600" aria-hidden />
              <h3 className="mt-4 font-bold">Program fees</h3>
              <p className="mt-4 text-sm text-slate-700 leading-relaxed">
                <strong>Program fee:</strong> {c.fee ?? "To be announced"}
              </p>
              <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                Accepted students receive payment instructions and a weekly calendar by email.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-7">
              <CalendarClock className="w-8 h-8 text-brand-600" aria-hidden />
              <h3 className="mt-4 font-bold">Application deadlines</h3>
              <p className="mt-4 text-sm text-slate-700 leading-relaxed">
                <strong>Next cohort:</strong> {c.deadline ?? "To be announced"}
              </p>
              <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                Applications are reviewed as they arrive. Seats are limited.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={h2}>{c.name} FAQs</h2>
          <div className="mt-10 border-t border-slate-200">
            {c.faqs.map((f, i) => (
              <details key={f.q} open={i === 0} className="group border-b border-slate-200">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="w-4 h-4 shrink-0 text-brand-600 transition-transform group-open:rotate-45" aria-hidden />
                </summary>
                <p className="pb-6 max-w-xl text-sm text-slate-600 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Other programs */}
      {!c.hideOtherPrograms && <section className="bg-white pb-16">
        <div className={container}>
          <h2 className={h2}>Looking for something else?</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {AI_PROGRAMS.filter((n) => n.slug !== c.slug && ACADEMY_PROGRAMS.some((p) => p.slug === n.slug)).map((n) => (
              <div
                key={n.title}
                className="rounded-xl p-7 border border-slate-200"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-600">{n.kicker}</p>
                <h3 className="mt-5 text-lg font-extrabold leading-snug">{n.title}</h3>
                <p className="mt-4 text-sm text-slate-600 leading-relaxed">{n.body}</p>
                <Link
                  href={`/programs/${n.slug}`}
                  className="mt-4 inline-block text-sm font-bold text-brand-600 underline underline-offset-4 hover:text-brand-700"
                >
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/programs?track=ai" className={`${outlineBtn} px-16`}>
              Compare AI programs
            </Link>
          </div>
        </div>
      </section>}

      {/* Final CTA: the one full brand-blue band on the page */}
      {c.ctaTitle && <section className="bg-brand-600 text-white py-16 text-center">
        <div className="max-w-xl mx-auto px-4 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{c.ctaTitle}</h2>
          <p className="text-sm text-brand-200 leading-relaxed">
            {c.ctaBody}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a {...apply} className={`${btn} bg-white text-brand-600 hover:bg-brand-100 sm:w-56`}>
              Apply now
            </a>
            {!c.hideOtherPrograms && <Link href="/programs?track=ai" className={`${btn} border border-white text-white hover:bg-brand-700 sm:w-56`}>
              Compare AI programs
            </Link>}
          </div>
        </div>
      </section>}
    </main>
  );
}
