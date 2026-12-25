import type { Metadata } from "next";
import Link from "next/link";
import ProgramLanding from "@/components/programs/ProgramLanding";

export const metadata: Metadata = {
  title: "Junior Deep Dive: AI + Medicine | AI in Healthcare for Class 9–12 in Bangladesh",
  description:
    "A specialist AI program for school and college students in Bangladesh. Learn how AI is used in diagnosis, medical imaging and genomics, and build models on public clinical data. Ten live sessions in Bangla, fully online.",
};

const APPLY_HREF = "/apply";

const pills = ["Class 9–12", "10 live sessions on Zoom", "No experience needed", "Taught in Bangla"];

const glance = [
  { value: "10", label: "Live sessions", sub: "2.5 hours each, one a week" },
  { value: "25", label: "Hours with mentors", sub: "Lecture, code and small-group work" },
  { value: "5:1", label: "Students per mentor", sub: "Small groups in every session" },
];

const summary = [
  {
    kicker: "Who it's for",
    title: "Beginners",
    body: "Class 9–12. No coding and no medical background needed.",
  },
  { kicker: "Format", title: "Small groups", body: "Five students to one mentor, live on Zoom." },
  { kicker: "Time", title: "10 sessions", body: "2.5 hours each, over 10 weeks." },
  { kicker: "You finish with", title: "A medical AI project", body: "Built with your group, plus written mentor feedback." },
];

const outcomes = [
  {
    title: "Disease-detection models",
    body: "Models you trained to pick out signs of disease in public clinical datasets.",
  },
  {
    title: "Medical imaging skills",
    body: "Practice cleaning up and reading scans, such as chest X-rays, with computer vision.",
  },
  {
    title: "A group project",
    body: "A project where AI meets medicine, presented to the cohort in the final session.",
  },
  {
    title: "Written feedback from your mentor",
    body: "A personal evaluation of your work at the end of the program.",
  },
];

const whoFor = [
  <><strong>Students in Class 9–12</strong>, from any board or medium</>,
  <><strong>No coding experience</strong> needed</>,
  <>You are <strong>curious about medicine or biology</strong>. No medical background needed</>,
  <>You are thinking about <strong>medicine, biotechnology or computing</strong> and want to see where they meet</>,
];

const howItRuns = [
  <><strong>Ten live sessions</strong> of 2.5 hours, one a week on Friday</>,
  <><strong>Fully online on Zoom</strong>, from anywhere in Bangladesh</>,
  <><strong>Taught in Bangla</strong>, with code and slides in English</>,
  <><strong>Each session</strong>: lecture, code walk-through, small-group work in Google Colab</>,
  <><strong>Recordings after every session</strong>, so a power cut or a dropped connection does not set you back</>,
];

const phases = [
  {
    sessions: "Sessions 1–3",
    title: "Diagnosis",
    body: "Train models that predict a disease, such as diabetes or heart disease, from patient records.",
  },
  {
    sessions: "Sessions 4–6",
    title: "Medical imaging",
    body: "Use computer vision to sharpen medical scans and find what matters in them.",
  },
  {
    sessions: "Sessions 7–9",
    title: "Genomics and beyond",
    body: "Look at how AI is used in genomics, hospital admissions, drug discovery and neuroscience.",
  },
  {
    sessions: "Session 10",
    title: "Present",
    body: "Present your group's AI and medicine project to the cohort.",
  },
];

const projectSteps = [
  "Meet a new idea in each session's lecture and code walk-through.",
  "Try it yourself in a small group with your mentor.",
  "Build the group project, from a first look at the data to a better model.",
  "Present in Session 10 and receive your mentor's feedback.",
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
    a: "Students in Class 9–12 in Bangladesh, from any board or medium. No coding experience is needed.",
  },
  {
    q: "Do I need a medical or biology background?",
    a: "No. We explain the medicine each session needs, and Class 9 maths is enough for the rest.",
  },
  {
    q: "Is this coaching for the medical admission test?",
    a: "No. It does not cover the admission syllabus and will not raise your test score. It shows you how AI is used in medicine, which is a different thing.",
  },
  {
    q: "Is it online or in person?",
    a: "Fully online. Sessions are live on Zoom, and the recording and notebook are shared afterwards.",
  },
  {
    q: "How long does it take?",
    a: "Ten sessions of 2.5 hours, one a week, so 25 hours over 10 weeks.",
  },
  {
    q: "What does a session look like?",
    a: "A lecture on one idea, a code walk-through in Google Colab, then hands-on work in a group of five with your mentor.",
  },
  {
    q: "What will I build?",
    a: "Models that predict disease from patient records and from medical images, and a group project on a health question your group chooses.",
  },
  {
    q: "Do we use real patient data?",
    a: "We use only public, anonymised datasets released for teaching and research. Nothing you build is meant for diagnosing real patients.",
  },
  {
    q: "What device do I need?",
    a: "A laptop or desktop with a browser. Coding runs in Google Colab, so nothing has to be installed. A phone alone is not enough for writing code.",
  },
  {
    q: "What language are sessions in?",
    a: "Sessions are taught in Bangla. Code and slides are in English, because that is the language of the tools.",
  },
];

export default function DeepDiveAiMedicineProgramPage() {
  return (
    <ProgramLanding
      c={{
        name: "Junior Deep Dive: AI + Medicine",
        slug: "deep-dive-ai-medicine",
        prerequisites: [
          <><strong>Class 9–12 students</strong> (SSC, HSC, O and A Level, Dakhil, Alim) or equivalent.</>,
          <><strong>No programming or medical background needed.</strong> An interest in medicine helps.</>,
          <>A <strong>laptop or desktop</strong> with an internet connection.</>,
        ],
        applyHref: APPLY_HREF,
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
        overline: "Specialist track · Class 9–12 · Bangladesh",
        h1: "Junior Deep Dive: AI + Medicine",
        lead: "See how AI is changing diagnosis, medical imaging and genomics, and build your own models on public clinical data with a mentor. Ten weekly sessions in Bangla, fully online.",
        glanceNote: (
          <>
            You finish with a <strong>medical AI project</strong> built with your group, and written mentor feedback.
          </>
        ),
        briefTitle: "The AI + Medicine Deep Dive in brief",
        briefAside: (
          <>
            Want general AI foundations first? Look at{" "}
            <Link href="/programs/ai-scholars" className="font-bold text-brand-600 underline underline-offset-2">
              Junior AI Scholars
            </Link>{" "}
            instead.
          </>
        ),
        outcomesLead: "Four things to show your teachers, enter in a science fair or attach to an application.",
        curriculumTitle: "Ten sessions, from diagnosis to your own project",
        projectTitle: "How the group project works",
        projectBody: [
          "Alongside the lessons you work in a small group, with a mentor, on a project that joins AI and medicine. The data is public and anonymised.",
          "Choose a health problem that matters here. A group could look for tuberculosis in chest X-rays, estimate diabetes risk from check-up data, or study dengue case counts.",
        ],
        proofTitle: "The academy behind the Deep Dive",
        certificateBody: "Students who attend the sessions and complete the group project receive a DeepBio Academy Certificate of Completion. Schools and admissions offices can confirm it online.",
        certificateValue: "25",
        certificateLabel: "Certified hours",
        ctaTitle: "Curious how AI reads an X-ray?",
        ctaBody: "We review applications as they arrive, and each cohort is kept small so every student gets a mentor's attention.",
      }}
    />
  );
}
