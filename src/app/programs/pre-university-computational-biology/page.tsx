import type { Metadata } from "next";
import Link from "next/link";
import ProgramLanding from "@/components/programs/ProgramLanding";

export const metadata: Metadata = {
  title: "Pre-University Computational Biology | Python and Biopython for Class 9–12 Students in Bangladesh",
  description:
    "A beginner computational biology program for school and college students in Bangladesh. Learn Python and Biopython in Bangla, read real DNA and protein sequences, then build a group biology project. 25 hours of live classes, fully online.",
};

const pills = ["Class 9–12", "No coding needed", "Live on Zoom", "Taught in Bangla"];

const glance = [
  { value: "10", label: "Live classes", sub: "2.5 hours each, on Zoom" },
  { value: "25", label: "Hours with mentors", sub: "Ten Fridays, or two weeks in the vacation" },
  { value: "5:1", label: "Students per mentor", sub: "Small groups in every class" },
];

const summary = [
  {
    kicker: "Who it's for",
    title: "Beginners",
    body: "Students in Class 9–12: SSC, HSC, O and A Level, Dakhil and Alim. No coding needed.",
  },
  { kicker: "Format", title: "Small groups", body: "Five students to one mentor, live on Zoom." },
  { kicker: "Time", title: "25 hours", body: "Ten Fridays, or a two-week vacation intensive." },
  {
    kicker: "You finish with",
    title: "A group biology project",
    body: "Plus written mentor feedback and a certificate.",
  },
];

const outcomes = [
  {
    title: "A working biology project",
    body: "An analysis of real gene or protein sequences that your team of 3–4 ran, on a question the team picked.",
  },
  {
    title: "Written feedback from your mentor",
    body: "A personal evaluation of your work, which you can share with teachers and guardians.",
  },
  {
    title: "Code on GitHub",
    body: "Your project in a public repository, ready to link from a science fair entry or an application abroad.",
  },
  {
    title: "A verifiable certificate",
    body: "A DeepBio Academy Certificate of Completion that anyone can check online.",
  },
];

const whoFor = [
  <><strong>Students in Class 9–12</strong> from Bangla medium, English version, English medium and madrasa</>,
  <><strong>Beginners</strong>: no coding needed, and Class 9 biology is enough</>,
  <>Students who <strong>like biology</strong> and want to see how it is done on a computer</>,
  <>Students thinking about <strong>medicine, biotechnology, genetics</strong> or <strong>study abroad</strong></>,
];

const howItRuns = [
  <><strong>Live on Zoom</strong>, 25 hours in total</>,
  <><strong>Friday track</strong>: one 2.5-hour class every Friday for 10 weeks</>,
  <><strong>Vacation intensive</strong>: weekday classes over 2 weeks, timed for the break after SSC and HSC exams</>,
  <><strong>Taught in Bangla</strong>, with code and slides in English</>,
  <><strong>Recordings after every class</strong>, so a power cut or a dropped connection does not set you back</>,
];

const phases = [
  {
    sessions: "Sessions 1–3",
    title: "Python from zero",
    body: "Write Python in Google Colab. Learn variables, text, lists, loops and functions, with DNA sequences as the practice material.",
  },
  {
    sessions: "Sessions 4–5",
    title: "The biology in code",
    body: "DNA, RNA and protein. Write your own code to transcribe a gene, translate it into protein, measure GC content and find a mutation.",
  },
  {
    sessions: "Sessions 6–8",
    title: "Biopython and real data",
    body: "Read FASTA and GenBank files, download sequences from NCBI, align and compare them with Biopython, and begin your group project.",
  },
  {
    sessions: "Sessions 9–10",
    title: "Finish and present",
    body: "Complete the analysis, plot the results and present the project to the cohort.",
  },
];

const projectSteps = [
  "Form a team and agree on a biological question.",
  "Download the sequences you need from a public database.",
  "Analyse them with Biopython, with your mentor in breakout rooms.",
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
    a: "Students in Class 9–12 in Bangladesh, from any board or medium: SSC, HSC, O and A Level, Dakhil and Alim. Candidates waiting for SSC or HSC results are welcome.",
  },
  {
    q: "What is computational biology?",
    a: "It is biology done with a computer. In place of a microscope or a test tube, you write code that reads DNA and protein sequences and answers questions about them.",
  },
  {
    q: "I have never written code. Can I keep up?",
    a: "Yes. The first three sessions teach Python from zero, and each mentor works with only five students, so you can ask questions as you go.",
  },
  {
    q: "How much biology do I need?",
    a: "Class 9 biology is enough. We explain DNA, genes and proteins in class before you write any code about them.",
  },
  {
    q: "What is Biopython?",
    a: "A free Python library for working with biological data. It reads sequence files, downloads records from public databases and compares sequences, so you do not have to write those tools yourself.",
  },
  {
    q: "Is this an AI course?",
    a: "No. This program is about Python and biology. If you want machine learning and deep learning, look at Junior AI Scholars.",
  },
  {
    q: "When are the classes?",
    a: "You pick one of two tracks. The Friday track is one 2.5-hour class every Friday for 10 weeks. The vacation intensive covers the same 25 hours in weekday classes over 2 weeks.",
  },
  {
    q: "Will it clash with school, coaching or exams?",
    a: "The Friday track takes one class a week plus some practice in between. If you have a board exam coming, choose the vacation intensive after it.",
  },
  {
    q: "What if my internet or electricity goes out during class?",
    a: "Every class is recorded and shared with the notebook afterwards, and your mentor can help you catch up in the next small-group session.",
  },
  {
    q: "What device do I need?",
    a: "A laptop or desktop with a browser. All coding runs in Google Colab, so nothing has to be installed. A phone alone is not enough for writing code.",
  },
  {
    q: "What language are classes in?",
    a: "Classes are taught in Bangla. Code and slides are in English, because that is the language of the tools.",
  },
  {
    q: "What will I build?",
    a: "A group project with 3–4 teammates on a question you choose. One example is a comparison of the four dengue virus types, to see where their genes differ.",
  },
  {
    q: "Will this help with university admission?",
    a: "Public university and medical admission in Bangladesh depends on the admission test, so it does not count there. It does give you a project and a certificate for applications abroad, olympiads and science fairs, and a head start in any biology or computing course. It does not guarantee admission.",
  },
];

export default function PreUniversityComputationalBiologyPage() {
  return (
    <ProgramLanding
      c={{
        name: "Pre-University Computational Biology",
        slug: "pre-university-computational-biology",
        prerequisites: [
          <><strong>Class 9–12 students</strong> (SSC, HSC, O and A Level, Dakhil, Alim) or equivalent.</>,
          <><strong>No programming experience needed.</strong> Class 9 biology is enough.</>,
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
        overline: "Online computational biology · Class 9–12 · Bangladesh",
        h1: "Pre-University Computational Biology: study life with code",
        lead: "A beginner program for school and college students in Bangladesh. Learn Python and Biopython in Bangla, read real DNA and protein sequences, then build a group biology project with your classmates. 25 hours of live classes, fully online.",
        glanceNote: (
          <>
            You finish with a <strong>group biology project</strong>, written mentor feedback and a certificate.
          </>
        ),
        briefTitle: "Pre-University Computational Biology in brief",
        briefAside: (
          <>
            More interested in AI than in biology? Look at{" "}
            <Link href="/programs/ai-scholars" className="font-bold text-brand-600 underline underline-offset-2">
              Junior AI Scholars
            </Link>{" "}
            instead.
          </>
        ),
        outcomesLead: "Four things to show your teachers, enter in a science fair or attach to an application.",
        curriculumTitle: "Ten sessions, from first Python cell to a finished sequence analysis",
        projectTitle: "How the group project works",
        projectBody: [
          "From the sixth session you work in a team of 3–4 on a question your team chooses, using the methods from class.",
          "Pick something close to home. A team could compare the four dengue virus types, find the single DNA change behind a haemoglobin disorder such as thalassaemia, or trace how the insulin protein differs between humans and other animals.",
        ],
        proofTitle: "The academy behind Pre-University Computational Biology",
        certificateBody: "Students who attend the classes and complete the group project receive a DeepBio Academy Certificate of Completion. Schools and admissions offices can confirm it online.",
        certificateValue: "25",
        certificateLabel: "Certified hours",
        ctaTitle: "Ready to study biology with code?",
        ctaBody: "We review applications as they arrive, and each cohort is kept small so every student gets a mentor's attention.",
      }}
    />
  );
}
