import type { Metadata } from "next";
import Link from "next/link";
import ProgramLanding from "@/components/programs/ProgramLanding";

export const metadata: Metadata = {
  title: "Junior AI Fellowship | 1-on-1 AI Research and Paper Writing for Class 9–12 in Bangladesh",
  description:
    "A 1-on-1 AI research program for school and college students in Bangladesh. Fifteen mentor sessions and a publication advisor, ending in a paper submitted to a student journal, competition or science fair.",
};

const APPLY_HREF = "/apply";

const pills = ["Class 9–12", "Online via Zoom", "Python basics or AI Scholars", "Mentoring in Bangla"];

const glance = [
  { value: "15", label: "1-on-1 sessions", sub: "With your mentor, over about 15 weeks" },
  { value: "4", label: "Publication sessions", sub: "With an advisor on where and how to submit" },
  { value: "1:1", label: "Student to mentor", sub: "Your mentor works only with you" },
];

const summary = [
  {
    kicker: "Who it's for",
    title: "Some Python needed",
    body: "Class 9–12. New to coding? Take Junior AI Scholars first.",
  },
  { kicker: "Format", title: "1-on-1 with a mentor", body: "Plus four sessions with a publication advisor." },
  { kicker: "Time", title: "15 sessions", body: "About 15 weeks, live on Zoom." },
  { kicker: "You finish with", title: "A research paper", body: "Submitted to a journal, competition or science fair." },
];

const outcomes = [
  {
    title: "Your own AI model",
    body: "An independent project you design, from the research question to a trained model.",
  },
  {
    title: "A submitted paper",
    body: "A paper in English, sent to a student research journal, a competition or a science fair.",
  },
  {
    title: "Written feedback from your mentor",
    body: "A personal evaluation of your work and your abilities.",
  },
  {
    title: "A verifiable certificate",
    body: "A DeepBio Academy Certificate of Completion that anyone can check online.",
  },
];

const whoFor = [
  <><strong>Students in Class 9–12</strong>, from any board or medium</>,
  <>You know <strong>Python basics</strong> or have finished Junior AI Scholars</>,
  <>You want to <strong>lead your own research</strong>, not follow a set syllabus</>,
  <>You are ready to <strong>write a full paper in English</strong>, with your mentor&apos;s help</>,
];

const howItRuns = [
  <><strong>Fifteen 1-on-1 sessions</strong> with your mentor over about 15 weeks</>,
  <><strong>Four sessions</strong> with a publication advisor</>,
  <><strong>Fully online on Zoom</strong>, at times set around school, coaching and exams</>,
  <><strong>Mentoring in Bangla</strong>, with code and the paper in English</>,
  <>After you submit, <strong>review time</strong> depends on the journal or competition</>,
];

const phases = [
  {
    sessions: "Sessions 1–3",
    title: "Explore",
    body: "Choose a field you care about, then fix your research title and dataset by the third session.",
  },
  {
    sessions: "Sessions 4–6",
    title: "Define",
    body: "Write the project proposal, decide where you will submit and explore your data.",
  },
  {
    sessions: "Sessions 7–12",
    title: "Build and write",
    body: "Build and train the model, draft the paper by session 9 and finish it by session 12.",
  },
  {
    sessions: "Sessions 13–15",
    title: "Submit",
    body: "Submit the paper in session 13, then use the last two sessions to revise or resubmit.",
  },
];

const projectSteps = [
  "With your mentor and advisor, choose where the paper will go.",
  "Learn what that journal, competition or fair expects: its rules and its format.",
  "Finish the paper and submit it in session 13.",
  "If reviewers ask for changes or say no, revise and resubmit in the last two sessions.",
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
    a: "Students in Class 9–12 in Bangladesh, from any board or medium, who know Python basics or have completed Junior AI Scholars.",
  },
  {
    q: "Is it online or in person?",
    a: "Fully online. Every session is 1-on-1 on Zoom, so you can join from anywhere in Bangladesh.",
  },
  {
    q: "How is it different from Junior AI Scholars?",
    a: "Junior AI Scholars teaches Python and AI from zero in small groups. The Fellowship assumes you can already code and is 1-on-1 research on your own question.",
  },
  {
    q: "How is it different from the Junior AI Research Lab?",
    a: "The Research Lab is nine sessions and ends with a report and a presentation. The Fellowship is fifteen sessions, adds a publication advisor and ends with a paper you submit.",
  },
  {
    q: "How long does it take?",
    a: "Fifteen sessions over about 15 weeks. After you submit, how long a decision takes depends on the journal or competition.",
  },
  {
    q: "Can school and college students really publish research?",
    a: "Yes. There are research journals, competitions and science fairs that accept work by students who are not yet at university. Your advisor helps you choose one that fits your project.",
  },
  {
    q: "Is publication guaranteed?",
    a: "No. We support you through writing and submission, but acceptance is decided by the journal, competition or fair.",
  },
  {
    q: "How do I choose a research topic?",
    a: "You do not need one before you apply. The first three sessions are for exploring a field with your mentor and fixing a question and a dataset.",
  },
  {
    q: "What does a Fellowship project look like?",
    a: "A question, a dataset, a model and a paper. A student could predict river water levels ahead of floods, detect pneumonia in public chest X-ray images, or flag false news in Bangla.",
  },
  {
    q: "What language is it in?",
    a: "Mentoring is in Bangla. Your code and paper are in English, which is what journals and competitions expect.",
  },
  {
    q: "Will this help with university admission?",
    a: "Public university admission in Bangladesh depends on the admission test, so it does not count there. A submitted paper is strong evidence of independent work for applications abroad. It does not guarantee admission.",
  },
];

export default function AiFellowshipProgramPage() {
  return (
    <ProgramLanding
      c={{
        name: "Junior AI Fellowship",
        slug: "ai-fellowship",
        prerequisites: [
          <><strong>Class 9–12 students</strong> (SSC, HSC, O and A Level, Dakhil, Alim) or equivalent.</>,
          <><strong>Python basics</strong>, or Junior AI Scholars completed.</>,
          <>Ready to <strong>write a paper in English</strong>, with your mentor&apos;s help.</>,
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
        overline: "1-on-1 AI research with a paper · Class 9–12 · Bangladesh",
        h1: "Junior AI Fellowship: 1-on-1 AI research for school and college students",
        lead: "Design your own AI research project with a mentor, write it up as a paper in English and submit it to a student journal, competition or science fair, with a publication advisor to guide the submission. About 15 weeks, fully online.",
        glanceNote: (
          <>
            You finish with <strong>a research paper</strong>, submitted to a journal, competition or science fair.
          </>
        ),
        briefTitle: "Junior AI Fellowship in brief",
        briefAside: (
          <>
            Want a shorter 1-on-1 project without a paper? Look at the{" "}
            <Link href="/programs/ai-research-lab" className="font-bold text-brand-600 underline underline-offset-2">
              Junior AI Research Lab
            </Link>{" "}
            instead.
          </>
        ),
        outcomesLead: "Four things to show science fair judges, olympiad selectors and universities abroad.",
        curriculumTitle: "Fifteen sessions, from a question you care about to a submitted paper",
        projectTitle: "How publication works",
        projectBody: [
          "Publication is supported, not guaranteed. Whether a paper is accepted is decided by the journal, competition or fair you send it to.",
          "This is a new program, so we have no acceptance rate to quote yet. What we promise is a finished paper, a real submission and help with one round of revision.",
        ],
        proofTitle: "The academy behind the Fellowship",
        certificateBody: "Students who complete the sessions and submit their paper receive a DeepBio Academy Certificate of Completion. Schools and admissions offices can confirm it online.",
        certificateValue: "15",
        certificateLabel: "1-on-1 sessions",
        ctaTitle: "Ready to take a project all the way to a paper?",
        ctaBody: "We review applications as they arrive, and places depend on how many mentors are free.",
      }}
    />
  );
}
