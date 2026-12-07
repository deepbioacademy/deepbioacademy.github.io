import type { Metadata } from "next";
import { CheckCircle2, Clock, Calendar, Globe2 } from "lucide-react";
import { ACADEMY_PROGRAMS } from "@/data/programs";
import RegisterForm from "@/components/programs/bmp/RegisterForm";

// Ad landing page: kept out of search results so it doesn't compete with /programs/bmp.
export const metadata: Metadata = {
  title: "Enroll — Bioinformatics Mentorship Program",
  description: "Apply for the DeepBio Academy Bioinformatics Mentorship Program, Cohort 04.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/programs/bmp" },
};

const bmp = ACADEMY_PROGRAMS.find((p) => p.id === "bmp")!;

export default function EnrollBmpPage() {
  const facts = [
    { icon: Clock, label: "Duration", value: bmp.duration },
    { icon: Calendar, label: "Format", value: bmp.format },
    { icon: Globe2, label: "Language", value: bmp.language },
  ];

  return (
    <div className="py-12 lg:py-16 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-block px-3.5 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            {bmp.status}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">{bmp.title}</h1>
          <p className="text-base text-slate-600 leading-relaxed">{bmp.subtitle}</p>

          <dl className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 text-sm">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="p-3 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5">
                <Icon className="w-4 h-4 text-brand-600 flex-shrink-0" aria-hidden />
                <div>
                  <dt className="text-[10px] text-slate-400 uppercase font-semibold">{label}</dt>
                  <dd className="font-bold text-slate-900">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <ul className="space-y-2">
            {bmp.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" aria-hidden />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-1">Enroll in Cohort 04</h2>
          <p className="text-sm text-slate-600 mb-6">Fill in your details, pay 510 BDT via bKash, and enter your Transaction ID. We verify payments within 48–72 hours.</p>
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
