import type { Metadata } from "next";
import Link from "next/link";
import ProgramLanding from "@/components/programs/ProgramLanding";

export const metadata: Metadata = {
  title: "Junior AI Scholars | Online AI Program for Class 9–12 Students in Bangladesh",
  description:
    "A beginner AI program for school and college students in Bangladesh. Learn Python, machine learning and deep learning in Bangla, then build a group AI project. 25 hours of live classes, fully online.",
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
  { kicker: "You finish with", title: "A group AI project", body: "Plus written mentor feedback and a certificate." },
];

const outcomes = [
  {
    title: "A working AI project",
    body: "A model your team of 3–4 trained on real data, for a problem the team picked.",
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
  <><strong>Beginners</strong>: no coding needed, and Class 9 maths is enough</>,
  <>Students who want a <strong>guided path</strong> into AI in place of scattered videos</>,
  <>Students aiming at <strong>olympiads, science fairs</strong> or <strong>study abroad</strong></>,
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
    sessions: "Sessions 1–2",
    title: "Python from zero",
    body: "Write Python in Google Colab, explore real datasets and train your first model.",
  },
  {
    sessions: "Sessions 3–5",
    title: "Machine learning",
    body: "Predict numbers and categories, test whether a model is any good, and see how neural networks learn.",
  },
  {
    sessions: "Sessions 6–8",
    title: "Deep learning",
    body: "Train and tune neural networks, build an image classifier and begin your group project.",
  },
  {
    sessions: "Sessions 9–10",
    title: "Finish and present",
    body: "Discuss the responsible use of AI, complete the project and present it to the cohort.",
  },
];

const projectSteps = [
  "Form a team and agree on a problem to solve.",
  "Collect or download data and train a first, simple model.",
  "Improve the model with your mentor in breakout rooms.",
  "Present the project to the cohort in the last session.",
];

const next = {
  title: "Where Junior AI Scholars go next",
  lead: "The program is a starting point. These are three routes it prepares you for.",
  items: [
    {
      kicker: "Compete",
      title: "Olympiads and science fairs",
      body: "Enter your group project in a school or national science fair, and use what you learned to prepare for the Bangladesh Artificial Intelligence Olympiad.",
    },
    {
      kicker: "Apply",
      title: "Applications abroad",
      body: "Your project, your public GitHub repository and your mentor's written feedback give you real work to describe in an essay or an activities list.",
    },
    {
      kicker: "Keep learning",
      title: "Your next DeepBio program",
      body: "Take your Python into biology with Pre-University Computational Biology now, and join the Bio-AI Scholars Program once you start university.",
      href: "/programs/pre-university-computational-biology",
      linkLabel: "See Pre-University Computational Biology",
    },
  ],
  note: "Junior AI Scholars is a new program. These are the routes it prepares you for, not results from past cohorts.",
};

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
    q: "I have never written code. Can I keep up?",
    a: "Yes. The first two sessions teach Python from zero, and each mentor works with only five students, so you can ask questions as you go.",
  },
  {
    q: "How much maths do I need?",
    a: "Class 9 general maths is enough. We explain any new idea, such as a slope or a probability, when the class needs it.",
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
    a: "A group AI project with 3–4 teammates on a problem you choose. One example is a model that reads handwritten Bangla digits.",
  },
  {
    q: "Will this help with university admission?",
    a: "Public university admission in Bangladesh depends on the admission test, so it does not count there. It does give you a project and a certificate for applications abroad, olympiads and science fairs, and a head start in any computing course. It does not guarantee admission.",
  },
];

export default function AiScholarsProgramPage() {
  return (
    <ProgramLanding
      c={{
        name: "Junior AI Scholars",
        slug: "ai-scholars",
        prerequisites: [
          <><strong>Class 9–12 students</strong> (SSC, HSC, O and A Level, Dakhil, Alim) or equivalent.</>,
          <><strong>No programming experience needed.</strong> Class 9 maths is enough.</>,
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
        next,
        faqs,
        overline: "Online AI foundations · Class 9–12 · Bangladesh",
        h1: "Junior AI Scholars: learn AI from the ground up",
        lead: "A beginner program for school and college students in Bangladesh. Learn Python, machine learning and deep learning in Bangla, then build a group AI project with your classmates. 25 hours of live classes, fully online.",
        glanceNote: (
          <>
            You finish with a <strong>group AI project</strong>, written mentor feedback and a certificate.
          </>
        ),
        briefTitle: "Junior AI Scholars in brief",
        briefAside: (
          <>
            More interested in biology than in AI? Look at{" "}
            <Link href="/programs/pre-university-computational-biology" className="font-bold text-brand-600 underline underline-offset-2">
              Pre-University Computational Biology
            </Link>{" "}
            instead.
          </>
        ),
        outcomesLead: "Four things to show your teachers, enter in a science fair or attach to an application.",
        curriculumTitle: "Ten sessions, from first Python cell to a working AI project",
        projectTitle: "How the group project works",
        projectBody: [
          "From the sixth session you work in a team of 3–4 on a problem your team chooses, using the methods from class.",
          "Pick something close to home. A team could teach a model to read handwritten Bangla digits, spot rice leaf disease in a phone photo, or forecast dengue cases from past years' figures.",
        ],
        proofTitle: "The academy behind Junior AI Scholars",
        certificateBody: "Students who attend the classes and complete the group project receive a DeepBio Academy Certificate of Completion. Schools and admissions offices can confirm it online.",
        certificateValue: "25",
        certificateLabel: "Certified hours",
        ctaTitle: "Ready to start learning AI?",
        ctaBody: "We review applications as they arrive, and each cohort is kept small so every student gets a mentor's attention.",
      }}
    />
  );
}
