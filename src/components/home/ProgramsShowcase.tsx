import Link from "next/link";
import { ACADEMY_PROGRAMS } from "@/data/programs";
import { 
  ArrowRight, 
  BookOpen, 
  Sparkles, 
  Clock, 
  Users, 
  Globe, 
  Dna, 
  FlaskConical, 
  Bot, 
  GraduationCap, 
  CheckCircle2, 
  ArrowUpRight 
} from "lucide-react";

const SECTIONS = [
  {
    id: "programs",
    Icon: Dna,
    eyebrow: "Research Pathways",
    title: "Bioinformatics Programs",
    description:
      "From raw sequencing FASTQ analysis to molecular docking and dynamics — hands-on research training for life scientists.",
    programIds: ["bmp", "drug-discovery"],
  },
  {
    id: "ai-programs",
    Icon: Bot,
    eyebrow: "AI Pathways",
    title: "AI Programs",
    description:
      "For school, college and medical students: from a first line of Python to your own AI research, with or without code.",
    programIds: ["ai-scholars", "ai-research-lab", "ai-fellowship", "deep-dive-ai-medicine", "medai-scholars"], // "nocode-ai" hidden from home for now; add the id back to show it
  },
];

export default function ProgramsShowcase() {
  const getProgramIcon = (id: string) => {
    switch (id) {
      case "bmp":
        return <Dna className="w-6 h-6 text-brand-700" />;
      case "drug-discovery":
        return <FlaskConical className="w-6 h-6 text-brand-700" />;
      case "nocode-ai":
      case "ai-scholars":
      case "ai-research-lab":
      case "ai-fellowship":
      case "deep-dive-ai-medicine":
      case "medai-scholars":
        return <Bot className="w-6 h-6 text-brand-700" />;
      case "agami-ai":
      case "youth-ai":
        return <GraduationCap className="w-6 h-6 text-pink-700" />;
      default:
        return <Sparkles className="w-6 h-6 text-slate-700" />;
    }
  };

  const getCardAccentLine = (id: string) => {
    switch (id) {
      case "bmp":
        return "bg-brand-600";
      case "drug-discovery":
        return "bg-brand-600";
      case "nocode-ai":
      case "ai-scholars":
      case "ai-research-lab":
      case "ai-fellowship":
      case "deep-dive-ai-medicine":
      case "medai-scholars":
        return "bg-brand-600";
      case "agami-ai":
      case "youth-ai":
        return "bg-rose-500";
      default:
        return "bg-slate-400";
    }
  };

  const getIconBg = (id: string) => {
    switch (id) {
      case "bmp":
        return "bg-brand-50 border-brand-200/80 text-brand-700";
      case "drug-discovery":
        return "bg-brand-50 border-brand-200/80 text-brand-700";
      case "nocode-ai":
      case "ai-scholars":
      case "ai-research-lab":
      case "ai-fellowship":
      case "deep-dive-ai-medicine":
      case "medai-scholars":
        return "bg-brand-50 border-brand-200/80 text-brand-700";
      case "agami-ai":
      case "youth-ai":
        return "bg-pink-50 border-pink-200/80 text-pink-700";
      default:
        return "bg-slate-100 border-slate-200 text-slate-700";
    }
  };

  const getStatusBadge = (status: string) => {
    if (status.includes("Open")) {
      return {
        badgeStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/90 shadow-2xs",
        dotStyle: "bg-emerald-500 animate-pulse",
      };
    }
    if (status === "Running") {
      return {
        badgeStyle: "bg-amber-50 text-amber-800 border-amber-200/90 shadow-2xs",
        dotStyle: "bg-amber-500",
      };
    }
    if (status === "Admission Closed") {
      return {
        badgeStyle: "bg-rose-50 text-rose-700 border-rose-200/90 shadow-2xs",
        dotStyle: "bg-rose-500",
      };
    }
    if (status.includes("Soon")) {
      return {
        badgeStyle: "bg-brand-50 text-brand-700 border-brand-200/90 shadow-2xs",
        dotStyle: "bg-brand-500",
      };
    }
    return {
      badgeStyle: "bg-slate-100 text-slate-700 border-slate-200/90",
      dotStyle: "bg-slate-400",
    };
  };

  return (
    <>
    {SECTIONS.map(({ id, Icon, eyebrow, title, description, programIds }) => (
    <section key={id} id={id} className="py-20 bg-slate-50/70 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-600">
            <Icon className="w-3.5 h-3.5" /> {eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            {description}
          </p>
        </div>

        {/* a lone or odd last card is centred instead of leaving half a row empty */}
        <div className={programIds.length === 1 ? "max-w-2xl mx-auto" : `grid grid-cols-1 lg:grid-cols-2 gap-8 ${programIds.length % 2 ? "lg:[&>*:last-child]:col-span-2 lg:[&>*:last-child]:w-[calc(50%-1rem)] lg:[&>*:last-child]:mx-auto" : ""}`}>
          {programIds.flatMap((pid) => ACADEMY_PROGRAMS.filter((p) => p.id === pid)).map((prog) => {
            const statusConfig = getStatusBadge(prog.status);

            return (
            <div
              key={prog.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Top Accent Strip */}

              <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                <div>
                  
                  {/* Top Bar: Icon + Badge + Status */}
                  <div className="flex flex-col-reverse items-start gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${getIconBg(prog.id)}`}>
                        {getProgramIcon(prog.id)}
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-slate-900 block leading-tight">
                          {prog.category}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 block leading-tight mt-0.5">
                          {prog.badge}
                        </span>
                      </div>
                    </div>

                    <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border whitespace-nowrap sm:flex-shrink-0 ${statusConfig.badgeStyle}`}>
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${statusConfig.dotStyle}`} />
                      <span>{prog.status}</span>
                    </span>
                  </div>

                  {/* Main Title & Subtitle */}
                  <h3 className="text-2xl sm:text-[26px] font-extrabold text-slate-900 group-hover:text-brand-700 transition-colors leading-snug mb-3">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                    {prog.subtitle}
                  </p>

                  {/* Clean Horizontal Metadata Bar */}
                  <div className="grid grid-cols-3 gap-3 py-3 px-4 rounded-xl bg-slate-50 border border-slate-100 mb-6 text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Duration</span>
                      <span className="font-bold text-slate-800 text-xs sm:text-[13px] leading-snug block">{prog.duration}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Format</span>
                      <span className="font-bold text-slate-800 text-xs sm:text-[13px] leading-snug block">{prog.format.split('+')[0].trim()}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Level</span>
                      <span className="font-bold text-slate-800 text-xs sm:text-[13px] leading-snug block">{prog.level.split('(')[0].trim()}</span>
                    </div>
                  </div>

                  {/* Syllabus & Learning Highlights */}
                  <div className="space-y-2.5 mb-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Curriculum Highlights
                    </p>
                    <div className="space-y-2">
                      {prog.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                          <span className="leading-snug">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack & Core Tools Badges */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-1.5">
                      {prog.keyTopics.map((topic, i) => (
                        <span 
                          key={i} 
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200/60"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Bottom Action Footer */}
                <div className="pt-6 border-t border-slate-100">
                  <Link
                    href={prog.href}
                    className="w-full py-3 rounded-xl bg-white border border-slate-300 hover:border-brand-600 hover:text-brand-700 text-slate-900 font-semibold text-sm text-center transition-colors flex items-center justify-center gap-2 group/btn"
                  >
                    <span>Explore Program & Syllabus</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>

              </div>
            </div>
            );
          })}
        </div>

      </div>
    </section>
    ))}
    </>
  );
}
