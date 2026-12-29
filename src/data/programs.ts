export interface Program {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  badge: string;
  category: "Bioinformatics" | "Drug Discovery" | "Generative AI" | "AI Literacy" | "AI Research";
  duration: string;
  format: string;
  level: string;
  audience: string;
  language: string;
  accentColor: {
    primary: string;
    border: string;
    bg: string;
    text: string;
    gradient: string;
  };
  highlights: string[];
  keyTopics: string[];
  href: string;
  applyUrl: string;
  isPopular?: boolean;
  /** Not running yet: kept out of every listing. The page itself still opens by direct link. Remove to show again. */
  hidden?: boolean;
  status: "Cohort 04 Enrollment Open" | "Running" | "Admission Closed" | "Admission Starting Soon" | string;
}

const ALL_PROGRAMS: Program[] = [
  {
    id: "bmp",
    slug: "bmp",
    title: "Bioinformatics Mentorship Program (BMP)",
    shortTitle: "BMP Mentorship",
    subtitle: "From raw sequencing FASTQ data to high-impact publication-ready transcriptomics discoveries.",
    badge: "Flagship Research Track",
    category: "Bioinformatics",
    duration: "3 Months",
    format: "Live Virtual + 1-on-1 Mentoring",
    level: "Intermediate to Advanced",
    audience: "Undergrads, Postgrads, Doctors & Researchers",
    language: "English / Bangla",
    accentColor: {
      primary: "#226091",
      border: "border-brand-500/30",
      bg: "bg-brand-500/10",
      text: "text-brand-600 dark:text-brand-400",
      gradient: "from-brand-600 to-brand-500",
    },
    highlights: [
      "End-to-end Bulk RNA-seq, Single-Cell (scRNA-seq), Spatial Transcriptomics & AI/ML",
      "Build a reproducible GitHub research portfolio with production-grade Linux, Python & R pipelines",
      "Complete Bioconductor & Bio-AI ecosystem: DESeq2, Seurat v5, SpatialExperiment, Scikit-Learn",
      "Direct weekly guidance from experienced computational biology mentors"
    ],
    keyTopics: ["Linux CLI & HPC", "Python & R Omics", "Bulk RNA-seq (DESeq2)", "Single-Cell (Seurat v5)", "Spatial Transcriptomics", "AI in Computational Biology"],
    href: "/programs/bmp",
    applyUrl: "https://forms.gle/azXaFGdXXNEB93qa7",
    isPopular: true,
    status: "Cohort 04 Enrollment Open"
  },
  {
    id: "drug-discovery",
    slug: "drug-discovery",
    title: "Next-Gen Drug Discovery with AI",
    shortTitle: "Next-Gen Drug Discovery with AI",
    subtitle: "Master molecular docking, GROMACS molecular dynamics, cheminformatics, and AI bioactivity prediction.",
    badge: "Advanced Intensive",
    category: "Drug Discovery",
    duration: "3 Months",
    format: "Hands-on GPU Labs + Projects",
    level: "Intermediate to Advanced",
    audience: "Pharmacists, Biochemists, Medchemists & AI Engineers",
    language: "English / Bangla",
    accentColor: {
      primary: "#1a4c74",
      border: "border-brand-500/30",
      bg: "bg-brand-500/10",
      text: "text-brand-600 dark:text-brand-400",
      gradient: "from-brand-600 to-emerald-500",
    },
    highlights: [
      "Cheminformatics with RDKit, SMILES mining & ChEMBL databases",
      "High-throughput virtual screening & AutoDock Vina molecular docking",
      "100ns solvent simulations & RMSD/RMSF curves with GROMACS",
      "Machine learning bioactivity prediction & in silico ADMET toxicology"
    ],
    keyTopics: ["RDKit & QSAR", "AutoDock Vina", "GROMACS 100ns MD", "AlphaFold2", "ADMET Modeling", "GPU Colab"],
    href: "/programs/drug-discovery",
    applyUrl: "https://forms.gle/5aekYtmDXmLh4ePp7",
    isPopular: true,
    status: "Admission Closed"
  },
  {
    id: "nocode-ai",
    hidden: true,
    slug: "nocode-ai",
    title: "No-Code & Agentic AI for Life Sciences",
    shortTitle: "No-Code & Agentic AI",
    subtitle: "Accelerate biomedical workflows with Generative AI, custom GPT agents, and automated research workflows without coding.",
    badge: "Fast-Track Skill Accelerator",
    category: "Generative AI",
    duration: "4 Weeks (8 Sessions)",
    format: "Interactive Live Workshops",
    level: "All Levels (Zero Coding Required)",
    audience: "Biologists, Lab Scientists, Medical Clinicians & Academics",
    language: "Bangla / English",
    accentColor: {
      primary: "#8b5cf6",
      border: "border-brand-500/30",
      bg: "bg-brand-500/10",
      text: "text-brand-600 dark:text-brand-400",
      gradient: "from-brand-600 to-brand-500",
    },
    highlights: [
      "Agentic AI workflows for automated literature review and data extraction",
      "Prompt engineering designed specifically for life sciences & medical research",
      "Building specialized AI Research Assistants with Claude, ChatGPT & Gemini",
      "Data visualization & statistical interpretation with no-code AI tools"
    ],
    keyTopics: ["Agentic AI", "Life Science Prompting", "Claude & ChatGPT 4o", "NotebookLM", "AI Data Analysis"],
    href: "/programs/nocode-ai",
    applyUrl: "https://forms.gle/JxCSxh27PVLuLzNz9",
    status: "Admission Closed"
  },
  {
    id: "agami-ai",
    hidden: true,
    slug: "agami-ai",
    title: "agami.ai — National AI Literacy Initiative",
    shortTitle: "agami.ai Youth AI",
    subtitle: "Empowering school and college students (ages 11–18) and educators across Bangladesh with foundational AI literacy.",
    badge: "100% Free Public Initiative",
    category: "AI Literacy",
    duration: "Self-Paced / Cohorts",
    format: "Online + Division Workshops",
    level: "Beginner (Ages 11–18+)",
    audience: "School & College Students, STEM Teachers, Curious Beginners",
    language: "Bangla",
    accentColor: {
      primary: "#ec4899",
      border: "border-pink-500/30",
      bg: "bg-pink-500/10",
      text: "text-pink-600 dark:text-pink-400",
      gradient: "from-pink-600 to-rose-500",
    },
    highlights: [
      "100% Free access for students and educators nationwide",
      "5 Structured curriculum modules from AI basics to Machine Learning ethics",
      "Hands-on interactive toolkits with Raspberry Pi & DeepMind curriculum credits",
      "Certificates of completion and national student AI hackathons"
    ],
    keyTopics: ["AI Foundations", "Computer Vision Basics", "AI Ethics", "Raspberry Pi STEM", "Hands-on ML"],
    href: "/programs/agami-ai",
    applyUrl: "https://forms.gle/ExperienceAIDhakaRegistration2026",
    status: "Admission Starting Soon"
  },
  {
    id: "ai-scholars",
    slug: "ai-scholars",
    title: "Junior AI Scholars",
    shortTitle: "Junior AI Scholars",
    subtitle: "Learn Python, machine learning and deep learning from zero, then build a group AI project. For Class 9–12 students in Bangladesh.",
    badge: "AI Foundations for Class 9–12",
    category: "AI Literacy",
    duration: "25 Hours (10 Classes)",
    format: "Live Small Groups on Zoom",
    level: "Beginner (No Coding Needed)",
    audience: "Class 9–12 Students: SSC, HSC, O/A Level, Dakhil & Alim",
    language: "Bangla",
    accentColor: {
      primary: "#226091",
      border: "border-brand-500/30",
      bg: "bg-brand-500/10",
      text: "text-brand-600 dark:text-brand-400",
      gradient: "from-brand-600 to-brand-500",
    },
    highlights: [
      "Python from zero in Google Colab, with nothing to install",
      "Machine learning and deep learning taught in Bangla",
      "Five students to one mentor in every class",
      "Group AI project, written mentor feedback and a certificate"
    ],
    keyTopics: ["Python", "Machine Learning", "Neural Networks", "Image Classification", "Responsible AI"],
    href: "/programs/ai-scholars",
    // no application form yet: paste the Google Form URL here and every Apply button for this program opens it
    applyUrl: "/programs/ai-scholars",
    status: "Admission Starting Soon"
  },
  {
    id: "ai-research-lab",
    hidden: true,
    slug: "ai-research-lab",
    title: "Junior AI Research Lab",
    shortTitle: "Junior AI Research Lab",
    subtitle: "Work 1-on-1 with a mentor to turn your own question into an AI model, a written report and a presentation. For Class 9–12 students in Bangladesh.",
    badge: "1-on-1 Research for Class 9–12",
    category: "AI Research",
    duration: "12 Weeks (9 Sessions)",
    format: "1-on-1 on Zoom",
    level: "Python Basics Needed",
    audience: "Class 9–12 Students with Python Basics",
    language: "Bangla",
    accentColor: {
      primary: "#226091",
      border: "border-brand-500/30",
      bg: "bg-brand-500/10",
      text: "text-brand-600 dark:text-brand-400",
      gradient: "from-brand-600 to-brand-500",
    },
    highlights: [
      "Nine 1-on-1 sessions with your own mentor",
      "A project on a question you choose, with data you can get",
      "Mentoring in Bangla, with code and the report in English",
      "Your own AI model, a written report, a presentation and a mentor evaluation"
    ],
    keyTopics: ["Project Proposal", "Data Cleaning", "Model Building", "Research Report", "Presentation"],
    href: "/programs/ai-research-lab",
    // no application form yet: paste the Google Form URL here and every Apply button for this program opens it
    applyUrl: "/programs/ai-research-lab",
    status: "Admission Starting Soon"
  },
  {
    id: "ai-fellowship",
    hidden: true,
    slug: "ai-fellowship",
    title: "Junior AI Fellowship",
    shortTitle: "Junior AI Fellowship",
    subtitle: "Design your own AI research project with a mentor, write it up as a paper and submit it to a journal, competition or fair. For Class 9–12 students in Bangladesh.",
    badge: "1-on-1 Research with a Paper",
    category: "AI Research",
    duration: "15 Weeks (15 Sessions)",
    format: "1-on-1 on Zoom",
    level: "Python Basics Needed",
    audience: "Class 9–12 Students with Python Basics",
    language: "Bangla",
    accentColor: {
      primary: "#226091",
      border: "border-brand-500/30",
      bg: "bg-brand-500/10",
      text: "text-brand-600 dark:text-brand-400",
      gradient: "from-brand-600 to-brand-500",
    },
    highlights: [
      "Fifteen 1-on-1 sessions with your own mentor",
      "Four sessions with a publication advisor",
      "Mentoring in Bangla, with code and the paper in English",
      "A paper submitted to a student journal, competition or science fair"
    ],
    keyTopics: ["Research Question", "Project Proposal", "Model Training", "Paper Writing", "Submission"],
    href: "/programs/ai-fellowship",
    // no application form yet: paste the Google Form URL here and every Apply button for this program opens it
    applyUrl: "/programs/ai-fellowship",
    status: "Admission Starting Soon"
  },
  {
    id: "deep-dive-ai-medicine",
    hidden: true,
    slug: "deep-dive-ai-medicine",
    title: "Junior Deep Dive: AI + Medicine",
    shortTitle: "Deep Dive: AI + Medicine",
    subtitle: "See how AI is used in diagnosis, medical imaging and genomics, and build models on public clinical data. For Class 9–12 students in Bangladesh.",
    badge: "Specialist Track for Class 9–12",
    category: "AI Literacy",
    duration: "10 Weeks (10 Sessions)",
    format: "Live Small Groups on Zoom",
    level: "Beginner (No Medical Background Needed)",
    audience: "Class 9–12 Students: SSC, HSC, O/A Level, Dakhil & Alim",
    language: "Bangla",
    accentColor: {
      primary: "#226091",
      border: "border-brand-500/30",
      bg: "bg-brand-500/10",
      text: "text-brand-600 dark:text-brand-400",
      gradient: "from-brand-600 to-brand-500",
    },
    highlights: [
      "Disease prediction from patient records",
      "Computer vision on medical scans such as chest X-rays",
      "AI in genomics, hospital admissions and drug discovery",
      "Group project on public, anonymised clinical data"
    ],
    keyTopics: ["Diagnosis Models", "Medical Imaging", "Computer Vision", "Genomics", "Clinical Data"],
    href: "/programs/deep-dive-ai-medicine",
    // no application form yet: paste the Google Form URL here and every Apply button for this program opens it
    applyUrl: "/programs/deep-dive-ai-medicine",
    status: "Admission Starting Soon"
  },
  {
    id: "medai-scholars",
    slug: "medai-scholars",
    title: "MedAI Scholars: No-Code AI for Medical Students",
    shortTitle: "MedAI Scholars",
    subtitle: "Build and test your own AI models across 16 medical case studies, from blood cells to chest X-rays, on a no-code platform. For medical students in Bangladesh.",
    badge: "No-Code AI for Medical Students",
    category: "AI Literacy",
    duration: "8 Weeks (8 Sessions)",
    format: "Live Workshops on Zoom",
    level: "Beginner (No Coding Needed)",
    audience: "MBBS & BDS Students, Any Year",
    language: "Bangla",
    accentColor: {
      primary: "#226091",
      border: "border-brand-500/30",
      bg: "bg-brand-500/10",
      text: "text-brand-600 dark:text-brand-400",
      gradient: "from-brand-600 to-brand-500",
    },
    highlights: [
      "16 hands-on case studies, two in every session",
      "Image models in 12 specialties, from hematology to radiology",
      "Pose, sound and gesture models for rehabilitation and patient communication",
      "Bias and failure audit of your own models, and a certificate"
    ],
    keyTopics: ["Teachable Machine", "Medical Image Classification", "Pose & Sound Models", "Model Evaluation", "Responsible AI"],
    href: "/programs/medai-scholars",
    applyUrl: "https://forms.gle/aGVqDMiNTgvS7roy5",
    status: "Admission Open"
  },
  {
    id: "pre-university-computational-biology",
    slug: "pre-university-computational-biology",
    title: "Pre-University Computational Biology",
    shortTitle: "Pre-University Computational Biology",
    subtitle: "Learn Python and Biopython from zero, read real DNA and protein sequences, then build a group biology project. For Class 9–12 students in Bangladesh.",
    badge: "Computational Biology for Class 9–12",
    category: "Bioinformatics",
    duration: "25 Hours (10 Classes)",
    format: "Live Small Groups on Zoom",
    level: "Beginner (No Coding Needed)",
    audience: "Class 9–12 Students: SSC, HSC, O/A Level, Dakhil & Alim",
    language: "Bangla",
    accentColor: {
      primary: "#226091",
      border: "border-brand-500/30",
      bg: "bg-brand-500/10",
      text: "text-brand-600 dark:text-brand-400",
      gradient: "from-brand-600 to-brand-500",
    },
    highlights: [
      "Python from zero in Google Colab, with nothing to install",
      "DNA, RNA and protein analysis with Biopython, taught in Bangla",
      "Five students to one mentor in every class",
      "Group biology project, written mentor feedback and a certificate"
    ],
    keyTopics: ["Python", "Biopython", "DNA & Proteins", "Sequence Alignment", "NCBI Databases"],
    href: "/programs/pre-university-computational-biology",
    // no application form yet: paste the Google Form URL here and every Apply button for this program opens it
    applyUrl: "/programs/pre-university-computational-biology",
    status: "Admission Starting Soon"
  },
  {
    id: "bio-ai-scholars",
    slug: "bio-ai-scholars",
    title: "Bio-AI Scholars Program",
    shortTitle: "Bio-AI Scholars",
    subtitle: "Learn Python, machine learning and deep learning on real biological data, then build a group Bio-AI project. For university students in Bangladesh.",
    badge: "AI in Biology for University Students",
    category: "AI Literacy",
    duration: "25 Hours (10 Classes)",
    format: "Live Small Groups on Zoom",
    level: "Beginner (No Coding Needed)",
    audience: "University Students in Life Sciences, Biotechnology, Pharmacy & Computing",
    language: "Bangla",
    accentColor: {
      primary: "#226091",
      border: "border-brand-500/30",
      bg: "bg-brand-500/10",
      text: "text-brand-600 dark:text-brand-400",
      gradient: "from-brand-600 to-brand-500",
    },
    highlights: [
      "Python from zero in Google Colab, with nothing to install",
      "Machine learning on gene expression, sequence and image data",
      "Five students to one mentor in every class",
      "Group Bio-AI project, written mentor feedback and a certificate"
    ],
    keyTopics: ["Python", "Machine Learning", "Gene Expression", "Protein Sequences", "Deep Learning"],
    href: "/programs/bio-ai-scholars",
    // no application form yet: paste the Google Form URL here and every Apply button for this program opens it
    applyUrl: "/programs/bio-ai-scholars",
    status: "Admission Starting Soon"
  },
];

export const ACADEMY_PROGRAMS = ALL_PROGRAMS.filter((p) => !p.hidden);
