import { Settings2, Terminal, FolderTree, BarChart3, FileCode2, Award } from "lucide-react";

const solutions = [
  {
    icon: Settings2,
    title: "Pre-configured environment — just use it",
    body: "Skip hours of installation headaches and dependency errors. We provide tested, pre-configured computational environments and package setups so you start analyzing from Day 1.",
  },
  {
    icon: Terminal,
    title: "Linux from zero — live, guided practice",
    body: "No prior terminal experience needed. We demystify the Linux command line step-by-step with real-time feedback — covering navigation, file manipulation, and script automation.",
  },
  {
    icon: FolderTree,
    title: "Real data formats, demystified live",
    body: "Stop guessing what goes into each tool. Work hands-on with authentic genomic file formats — FASTQ, BAM, SAM, GTF, BED, VCF, and count matrices — understanding how they connect.",
  },
  {
    icon: BarChart3,
    title: "Lean Python & R — only what you need for Omics, Single-Cell, Spatial & AI",
    body: "We skip generic coding theory to focus strictly on what drives genomics research: Python sequence handling, tidyverse data wrangling, DESeq2 differential expression, Seurat v5 single-cell workflows, and Bio-AI modeling.",
  },
  {
    icon: FileCode2,
    title: "Ready-to-use scripts for your own data",
    body: "Take home clean, modular, fully annotated Python & R scripts and Bash pipelines that you can immediately point at your own research laboratory datasets to generate publication-grade figures.",
  },
  {
    icon: Award,
    title: "Lifetime recordings + RA Opportunity in active projects",
    body: "Enjoy permanent access to all session recordings and course materials, plus direct eligibility for Research Assistant (RA) opportunities in active projects.",
  },
];

export default function Solutions() {
  return (
    <section className="sol-section">
      <div className="sol-inner">
        <p className="sol-eyebrow">Our approach</p>

        <h2 className="sol-heading">
          How the program removes each barrier
        </h2>
        <p className="sol-subtext">
          A structured framework designed to eliminate every beginner bottleneck and guide you to independent computational research.
        </p>

        <div className="sol-grid">
          {solutions.map((s, i) => (
            <div key={i} className="sol-card">
              <div className="sol-icon-box">
                <s.icon className="w-5 h-5 text-brand-600" strokeWidth={1.75} />
              </div>
              <h4 className="sol-card-title">{s.title}</h4>
              <p className="sol-card-body">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
