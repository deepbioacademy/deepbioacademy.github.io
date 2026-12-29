import type { Metadata } from "next";
import Link from "next/link";
import ProgramLanding from "@/components/programs/ProgramLanding";

export const metadata: Metadata = {
  title: "Bio-AI Scholars Program | AI in Biology for University Students in Bangladesh",
  description:
    "A beginner AI program for university students in Bangladesh who want to use AI in biology. Learn Python, machine learning and deep learning on gene expression, sequence and image data, then build a group Bio-AI project. 25 hours of live classes, fully online.",
};

const pills = ["University students", "No coding needed", "Live on Zoom", "Taught in Bangla"];

const glance = [
  { value: "10", label: "Live classes", sub: "2.5 hours each, on Zoom" },
  { value: "25", label: "Hours with mentors", sub: "One class a week for ten weeks" },
  { value: "5:1", label: "Students per mentor", sub: "Small groups in every class" },
];

const summary = [
  {
    kicker: "Who it's for",
    title: "University students",
    body: "Undergraduate and postgraduate students in life sciences, biotechnology, pharmacy or computing. No coding needed.",
  },
  { kicker: "Format", title: "Small groups", body: "Five students to one mentor, live on Zoom." },
  { kicker: "Time", title: "25 hours", body: "One 2.5-hour class a week for ten weeks." },
  {
    kicker: "You finish with",
    title: "A group Bio-AI project",
    body: "Plus written mentor feedback and a certificate.",
  },
];

const outcomes = [
  {
    title: "A working Bio-AI project",
    body: "A model your team of 3–4 trained on public biological data, for a question the team picked.",
  },
  {
    title: "Written feedback from your mentor",
    body: "A personal evaluation of your work, which you can share with a supervisor or attach to an application.",
  },
  {
    title: "Code on GitHub",
    body: "Your project in a public repository, ready to link from a CV, a thesis proposal or a graduate application.",
  },
  {
    title: "A verifiable certificate",
    body: "A DeepBio Academy Certificate of Completion that anyone can check online.",
  },
];

const whoFor = [
  <><strong>Undergraduate and postgraduate students</strong> at any university in Bangladesh</>,
  <>Students of <strong>biology, biotechnology, genetic engineering, biochemistry, microbiology</strong> or <strong>pharmacy</strong></>,
  <><strong>Computing students</strong> who want to work on biological problems</>,
  <><strong>Beginners</strong>: no coding needed, and HSC maths is enough</>,
  <>Students planning a <strong>thesis, research career</strong> or <strong>graduate study abroad</strong> that will involve data</>,
];

const howItRuns = [
  <><strong>Live on Zoom</strong>, 25 hours in total</>,
  <><strong>One 2.5-hour class a week</strong> for 10 weeks, held on Fridays to stay clear of university classes</>,
  <><strong>Taught in Bangla</strong>, with code and slides in English</>,
  <><strong>Recordings after every class</strong>, so a power cut or a dropped connection does not set you back</>,
];

const phases = [
  {
    sessions: "Sessions 1–2",
    title: "Python for biological data",
    body: "Write Python in Google Colab. Load a gene expression table with pandas, clean it and plot it.",
  },
  {
    sessions: "Sessions 3–5",
    title: "Machine learning",
    body: "Train models that separate tumour from normal samples, test whether a model is any good, and find which genes drive its predictions.",
  },
  {
    sessions: "Sessions 6–8",
    title: "Deep learning for biology",
    body: "Train neural networks on DNA and protein sequences and on microscopy images, see how protein language models are used, and begin your group project.",
  },
  {
    sessions: "Sessions 9–10",
    title: "Finish and present",
    body: "Discuss where AI goes wrong in biology and how to report results honestly, complete the project and present it to the cohort.",
  },
];

const projectSteps = [
  "Form a team and agree on a biological question.",
  "Download a public dataset and train a first, simple model.",
  "Improve the model with your mentor in breakout rooms.",
  "Present the project to the cohort in the last session.",
];

// Same figures as the home page stats (components/home/AcademyStats.tsx).
const proof = [
  { value: "3K+", body: "mentees and learners trained, from medicine, biotechnology and computer science." },
  { value: "20+", body: "manuscripts by our mentees published or under peer review in Q1/Q2 journals." },
  { value: "100+", body: "public datasets analyzed by our cohorts, from bulk RNA-seq to single-cell and spatial." },
];

const faqs = [
  {
    q: "Who can apply?",
    a: "Undergraduate and postgraduate students at any university in Bangladesh. Most applicants study biology, biotechnology, genetic engineering, biochemistry, microbiology or pharmacy. Computing students who want to work on biological problems are welcome too.",
  },
  {
    q: "I have never written code. Can I keep up?",
    a: "Yes. The first two sessions teach Python from zero, and each mentor works with only five students, so you can ask questions as you go.",
  },
  {
    q: "I study computer science and know little biology. Is that a problem?",
    a: "No. We explain the biology behind each dataset before you model it. You will move faster through the Python sessions and can help your teammates there.",
  },
  {
    q: "How much maths do I need?",
    a: "HSC maths is enough. We explain any new idea, such as a gradient or a probability, when the class needs it.",
  },
  {
    q: "How is this different from the Bioinformatics Mentorship Program (BMP)?",
    a: "BMP is a research mentorship in transcriptomics that works towards a publication. Bio-AI Scholars is a shorter foundation course in machine learning and deep learning for biological data, ending in a group project.",
  },
  {
    q: "How is this different from MedAI Scholars?",
    a: "MedAI Scholars is for medical students and uses no-code tools. In Bio-AI Scholars you write Python and work on biological research data such as gene expression and protein sequences.",
  },
  {
    q: "When are the classes?",
    a: "One 2.5-hour class every Friday for 10 weeks. Dates for the first cohort will be announced on this page.",
  },
  {
    q: "What if my internet or electricity goes out during class?",
    a: "Every class is recorded and shared with the notebook afterwards, and your mentor can help you catch up in the next small-group session.",
  },
  {
    q: "What device do I need?",
    a: "A laptop or desktop with a browser. All coding runs in Google Colab, so nothing has to be installed and no GPU is needed. A phone alone is not enough for writing code.",
  },
  {
    q: "What language are classes in?",
    a: "Classes are taught in Bangla. Code and slides are in English, because that is the language of the tools.",
  },
  {
    q: "What will I build?",
    a: "A group project with 3–4 teammates on a question you choose. One example is a model that predicts a cancer subtype from gene expression data.",
  },
  {
    q: "Will I publish a paper?",
    a: "Not in this program. You finish with a project, code and a certificate. If you want to take a project to publication, the Bioinformatics Mentorship Program is built for that.",
  },
];

export default function BioAiScholarsProgramPage() {
  return (
    <ProgramLanding
      c={{
        name: "Bio-AI Scholars Program",
        slug: "bio-ai-scholars",
        prerequisites: [
          <><strong>University students</strong>, undergraduate or postgraduate, in life sciences, biotechnology, pharmacy, computing or a related subject.</>,
          <><strong>No programming experience needed.</strong> HSC maths is enough.</>,
          <>A <strong>laptop or desktop</strong> with an internet connection.</>,
        ],
        pills,
        glance,
        summary,
        outcomes,
        whoFor,
        howItRuns,
        phases,
        projectSteps,
        proof,
        faqs,
        overline: "Online AI in biology · University students · Bangladesh",
        h1: "Bio-AI Scholars Program: learn to use AI in biology",
        lead: "A beginner program for university students in Bangladesh who want to use AI in biology. Learn Python, machine learning and deep learning in Bangla on gene expression, sequence and image data, then build a group Bio-AI project. 25 hours of live classes, fully online.",
        glanceNote: (
          <>
            You finish with a <strong>group Bio-AI project</strong>, written mentor feedback and a certificate.
          </>
        ),
        briefTitle: "Bio-AI Scholars in brief",
        briefAside: (
          <>
            Want to analyse RNA-seq data and work towards a publication? Look at the{" "}
            <Link href="/programs/bmp" className="font-bold text-brand-600 underline underline-offset-2">
              Bioinformatics Mentorship Program
            </Link>{" "}
            instead.
          </>
        ),
        outcomesLead: "Four things to show a supervisor, add to your CV or attach to a graduate application.",
        curriculumTitle: "Ten sessions, from first Python cell to a working Bio-AI project",
        projectTitle: "How the group project works",
        projectBody: [
          "From the sixth session you work in a team of 3–4 on a question your team chooses, using the methods from class.",
          "Every project uses public data. A team could predict a cancer subtype from gene expression, tell antimicrobial peptides from other peptides by their sequence, or classify cell types in microscopy images.",
        ],
        proofTitle: "The academy behind Bio-AI Scholars",
        certificateBody: "Students who attend the classes and complete the group project receive a DeepBio Academy Certificate of Completion. Universities and employers can confirm it online.",
        certificateValue: "25",
        certificateLabel: "Certified hours",
        ctaTitle: "Ready to use AI in biology?",
        ctaBody: "We review applications as they arrive, and each cohort is kept small so every student gets a mentor's attention.",
      }}
    />
  );
}
