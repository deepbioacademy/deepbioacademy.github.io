export default function AcademyStats() {
  const stats = [
    {
      value: "3K+",
      label: "Research Mentees & Learners",
      sub: "Across Medicine, Biotech & Computer Science",
    },
    {
      value: "20+",
      label: "Scientific Manuscripts",
      sub: "Published or under peer-review in Q1/Q2 journals",
    },
    {
      value: "100+",
      label: "GPU Compute Hours",
      sub: "Molecular dynamics & deep learning simulations",
    },
    {
      value: "100+",
      label: "Datasets Analyzed",
      sub: "Bulk RNA-seq, Single-Cell & Spatial GEO series",
    },
  ];

  return (
    <section className="bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* gap-px over a hairline background draws even dividers in both the 2-col and 4-col layouts */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200/80 border-x border-slate-200/80">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white px-4 py-8 sm:py-10 sm:px-8 text-center lg:text-left">
              <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-800">{stat.label}</p>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
