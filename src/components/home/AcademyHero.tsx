import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ACADEMY_PROGRAMS } from "@/data/programs";
import { HOME_PROGRAM_IDS } from "./ProgramsShowcase";

const TRUST = [
  "Publication-Track Research",
  "1-on-1 Mentorship & Code",
  "GPU Cloud & Open Toolkits",
  "Verified Academy Certificate",
];

export default function AcademyHero() {
  const open = ACADEMY_PROGRAMS.filter((p) => HOME_PROGRAM_IDS.includes(p.id) && p.status.includes("Open"));

  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-16 lg:pt-24 lg:pb-20 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
            Research-grade training for life scientists
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12] text-balance">
            Bridging{" "}
            <span className="text-brand-600">Bioinformatics, Drug Discovery</span>{" "}
            & AI
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-3xl mx-auto text-pretty">
            From raw sequencing data to high-impact scientific publications and AI-driven molecular simulations. Master production pipelines, generative AI agents, and computational biology under direct expert mentorship.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              href="/programs"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 group"
            >
              <span>Explore Programs</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden />
            </Link>
            <Link
              href="#testimonials"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm border border-slate-300 hover:border-slate-400 transition-colors flex items-center justify-center"
            >
              Read Mentee Feedback
            </Link>
          </div>

          {open.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" aria-hidden />
                Admission open
              </span>
              {open.map((p) => (
                <Link
                  key={p.id}
                  href={p.href}
                  className="inline-flex items-center gap-1.5 min-h-11 px-3.5 py-2 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs sm:text-[13px] font-semibold transition-colors group"
                >
                  {p.title}
                  <ArrowRight className="w-3.5 h-3.5 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden />
                </Link>
              ))}
            </div>
          )}

          <ul className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto text-xs font-semibold text-slate-600 border-t border-slate-200/80">
            {TRUST.map((t) => (
              <li key={t} className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-600 flex-shrink-0" aria-hidden />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
