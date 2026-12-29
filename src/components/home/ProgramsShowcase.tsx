import Link from "next/link";
import { ACADEMY_PROGRAMS } from "@/data/programs";
import { ArrowRight, Bot, CheckCircle2, Clock, Dna, FlaskConical, GraduationCap, Globe } from "lucide-react";

const SECTIONS = [
  {
    id: "programs",
    Icon: Dna,
    eyebrow: "Research Pathways",
    title: "Bioinformatics Programs",
    description:
      "From raw sequencing FASTQ analysis to molecular docking and dynamics — hands-on research training for life scientists.",
    programIds: ["bmp", "drug-discovery", "pre-university-computational-biology"],
  },
  {
    id: "ai-programs",
    Icon: Bot,
    eyebrow: "AI Pathways",
    title: "AI Programs",
    description:
      "For school, college, university and medical students: from a first line of Python to your own AI project, with or without code.",
    programIds: ["ai-scholars", "bio-ai-scholars", "medai-scholars"], // the other AI programs are hidden in data/programs.ts; add ids back here when they run
  },
];

export const HOME_PROGRAM_IDS = SECTIONS.flatMap((s) => s.programIds);

const PROGRAM_ICONS: Record<string, typeof Dna> = { bmp: Dna, "drug-discovery": FlaskConical, "pre-university-computational-biology": Dna };

const isOpen = (status: string) => status.includes("Open");

function statusStyle(status: string) {
  if (isOpen(status)) return { badge: "bg-emerald-50 text-emerald-700 border-emerald-200/90", dot: "bg-emerald-500 motion-safe:animate-pulse" };
  if (status === "Running") return { badge: "bg-amber-50 text-amber-800 border-amber-200/90", dot: "bg-amber-500" };
  if (status === "Admission Closed") return { badge: "bg-rose-50 text-rose-700 border-rose-200/90", dot: "bg-rose-500" };
  if (status.includes("Soon")) return { badge: "bg-brand-50 text-brand-700 border-brand-200/90", dot: "bg-brand-500" };
  return { badge: "bg-slate-100 text-slate-700 border-slate-200/90", dot: "bg-slate-400" };
}

export default function ProgramsShowcase() {
  return (
    <>
      {SECTIONS.map(({ id, Icon, eyebrow, title, description, programIds }, sectionIdx) => {
        // open admissions first, so the card a visitor can act on is never last in the grid
        const programs = programIds
          .flatMap((pid) => ACADEMY_PROGRAMS.filter((p) => p.id === pid))
          .sort((a, b) => Number(isOpen(b.status)) - Number(isOpen(a.status)));
        // flex + justify-center centres an incomplete last row at every breakpoint
        const cardWidth =
          programs.length > 2
            ? "w-full md:w-[calc(50%-0.75rem)] xl:w-[calc((100%-3rem)/3)]"
            : "w-full lg:w-[calc(50%-0.75rem)]";

        return (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-heading`}
            className={`py-16 sm:py-20 border-b border-slate-200/80 ${sectionIdx % 2 ? "bg-white" : "bg-slate-50/70"}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-600">
                  <Icon className="w-3.5 h-3.5" aria-hidden /> {eyebrow}
                </div>
                <h2 id={`${id}-heading`} className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
                  {title}
                </h2>
                <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed text-pretty">
                  {description}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-6">
                {programs.map((prog) => {
                  const status = statusStyle(prog.status);
                  const ProgIcon = PROGRAM_ICONS[prog.id] ?? Bot;

                  return (
                    <article
                      key={prog.id}
                      className={`${cardWidth} relative flex flex-col bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-brand-300 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-brand-600 transition-[box-shadow,border-color] duration-200 p-6 sm:p-7 group`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-xl border bg-brand-50 border-brand-200/80 flex items-center justify-center flex-shrink-0">
                            <ProgIcon className="w-5 h-5 text-brand-700" aria-hidden />
                          </div>
                          <div className="min-w-0">
                            <span className="text-xs font-bold text-slate-900 block leading-tight">{prog.category}</span>
                            <span className="text-xs font-semibold text-slate-500 block leading-tight mt-0.5">{prog.badge}</span>
                          </div>
                        </div>
                        <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border whitespace-nowrap ${status.badge}`}>
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${status.dot}`} aria-hidden />
                          {prog.status}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-[22px] font-extrabold text-slate-900 group-hover:text-brand-700 transition-colors leading-snug mb-2.5">
                        {/* stretched link: the whole card is one click/tap target */}
                        <Link href={prog.href} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none">
                          {prog.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5">{prog.subtitle}</p>

                      <dl className="flex flex-wrap gap-x-4 gap-y-2 text-[13px] font-semibold text-slate-700 mb-5">
                        {[
                          { label: "Duration", value: prog.duration, MetaIcon: Clock },
                          { label: "Format", value: prog.format.split("+")[0].trim(), MetaIcon: Globe },
                          { label: "Level", value: prog.level.split("(")[0].trim(), MetaIcon: GraduationCap },
                        ].map(({ label, value, MetaIcon }) => (
                          <div key={label} className="flex items-center gap-1.5">
                            <dt>
                              <MetaIcon className="w-4 h-4 text-slate-400" aria-hidden />
                              <span className="sr-only">{label}</span>
                            </dt>
                            <dd>{value}</dd>
                          </div>
                        ))}
                      </dl>

                      <ul className="space-y-2 mb-6 flex-1">
                        {prog.highlights.slice(0, 3).map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" aria-hidden />
                            <span className="leading-snug">{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      <span
                        aria-hidden
                        className={`w-full py-3 rounded-xl border font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
                          isOpen(prog.status)
                            ? "bg-brand-600 border-brand-600 text-white group-hover:bg-brand-700"
                            : "bg-white border-slate-300 text-slate-900 group-hover:border-brand-600 group-hover:text-brand-700"
                        }`}
                      >
                        {isOpen(prog.status) ? "View Program & Apply" : "View Program & Syllabus"}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
