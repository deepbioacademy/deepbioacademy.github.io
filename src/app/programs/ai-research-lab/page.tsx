import type { Metadata } from "next";
import Link from "next/link";
import ProgramLanding from "@/components/programs/ProgramLanding";

export const metadata: Metadata = {
  title: "Junior AI Research Lab | 1-on-1 AI Research for Class 9–12 Students in Bangladesh",
  description:
    "A 1-on-1 AI research program for school and college students in Bangladesh. Nine mentor sessions over 12 weeks, ending in your own AI model, a written report and a presentation. Fully online.",
};

const APPLY_HREF = "/apply";

const pills = ["Class 9–12", "1-on-1, live on Zoom", "Python basics needed", "Mentoring in Bangla"];

const glance = [
  { value: "9", label: "1-on-1 sessions", sub: "About an hour each, on Zoom" },
  { value: "12", label: "Weeks", sub: "Session times agreed with your mentor" },
  { value: "1:1", label: "Student to mentor", sub: "Your mentor works only with you" },
];

const summary = [
  {
    kicker: "Who it's for",
    title: "Some Python needed",
    body: "Class 9–12. New to coding? Take Junior AI Scholars first.",
  },
  { kicker: "Format", title: "1-on-1 with a mentor", body: "Nine sessions of about an hour, live on Zoom." },
  { kicker: "Time", title: "12 weeks", body: "Fully online, from anywhere in Bangladesh." },
  { kicker: "You finish with", title: "A working AI model", body: "Plus a written report and a final presentation." },
];

const outcomes = [
  {
    title: "Your own AI model",
    body: "A working model or small application you built yourself, for a problem you chose.",
  },
  {
    title: "A written research report",
    body: "A clear account of your problem, data, method and results, written in English.",
  },
  {
    title: "A final presentation",
    body: "A talk on your project and what you found, given at the end of the program.",
  },
  {
    title: "Written feedback from your mentor",
    body: "A personal evaluation of your work and your abilities.",
  },
];

const whoFor = [
  <><strong>Students in Class 9–12</strong>, from any board or medium</>,
  <>You know <strong>Python basics</strong> or have finished Junior AI Scholars</>,
  <>You want <strong>1-on-1 guidance</strong> on a project of your own</>,
  <>You are aiming at a <strong>science fair, an olympiad</strong> or <strong>study abroad</strong></>,
];

const howItRuns = [
  <><strong>Nine 1-on-1 sessions</strong> with your mentor, about an hour each</>,
  <><strong>12 weeks</strong>, fully online on Zoom, at times you agree with your mentor</>,
  <><strong>Mentoring in Bangla</strong>, with code and the report in English</>,
  <><strong>Milestones</strong> reviewed by your mentor and the program coordinator</>,
  <>Ends with a <strong>report, a presentation</strong> and a mentor evaluation</>,
];

const phases = [
  {
    sessions: "Sessions 1–3",
    title: "Explore",
    body: "Meet your mentor, talk through what interests you and settle on a project title and a dataset.",
  },
  {
    sessions: "Sessions 4–5",
    title: "Plan and prepare",
    body: "Write a short project proposal, then clean and explore your data with your mentor.",
  },
  {
    sessions: "Sessions 6–7",
    title: "Build",
    body: "Choose a modeling approach and keep improving it until a first version works.",
  },
  {
    sessions: "Sessions 8–9",
    title: "Finish and present",
    body: "Polish the work, write the final report and present it. Your mentor then writes your evaluation.",
  },
];

const projectSteps = [
  "Agree a project title and a dataset with your mentor.",
  "Hand in a project proposal, then explore and clean the data.",
  "Build the model and improve it until a first version works.",
  "Hand in the final report, present the work and receive your evaluation.",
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
    a: "Students in Class 9–12 in Bangladesh, from any board or medium. You should know Python basics or have completed Junior AI Scholars.",
  },
  {
    q: "How is the program run?",
    a: "You meet one mentor for nine sessions of about an hour over 12 weeks, on Zoom. Between sessions you work on your project and hand in milestones.",
  },
  {
    q: "How is it different from Junior AI Scholars?",
    a: "Junior AI Scholars teaches Python and AI from zero in small groups and ends with a group project. The Research Lab is 1-on-1 and the project is yours alone.",
  },
  {
    q: "How do I choose a topic?",
    a: "You do not need one before you apply. The first three sessions are for exploring your interests with your mentor and settling on a question and a dataset.",
  },
  {
    q: "What kinds of projects are possible?",
    a: "Anything with data you can get. A student could forecast air quality in Dhaka, sort Bangla news headlines by topic, or detect crop disease from leaf photos.",
  },
  {
    q: "Will it clash with school, coaching or exams?",
    a: "Session times are agreed between you and your mentor, so they can be set around classes and board exams.",
  },
  {
    q: "What device do I need?",
    a: "A laptop or desktop with a browser. Coding runs in Google Colab, so nothing has to be installed. A phone alone is not enough for writing code.",
  },
  {
    q: "What language is the mentoring in?",
    a: "Sessions are in Bangla. Your code and final report are in English, which is what science fairs and universities abroad expect.",
  },
  {
    q: "Will my project be published in a journal?",
    a: "That is not the goal of this program. It ends with a working model, a report and a presentation. If you want to write a paper and submit it, choose the Junior AI Fellowship.",
  },
  {
    q: "Will this help with university admission?",
    a: "Public university admission in Bangladesh depends on the admission test, so it does not count there. It does give you an independent project to show in applications abroad, olympiads and science fairs. It does not guarantee admission.",
  },
];

export default function AiResearchLabProgramPage() {
  return (
    <ProgramLanding
      c={{
        name: "Junior AI Research Lab",
        slug: "ai-research-lab",
        prerequisites: [
          <><strong>Class 9–12 students</strong> (SSC, HSC, O and A Level, Dakhil, Alim) or equivalent.</>,
          <><strong>Python basics</strong>, or Junior AI Scholars completed.</>,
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
        overline: "1-on-1 AI research · Class 9–12 · Bangladesh",
        h1: "Junior AI Research Lab: build your own AI project 1-on-1",
        lead: "For school and college students in Bangladesh who already know a little Python. Take a question you care about and, with a mentor beside you, turn it into your own AI model, a written report and a final presentation. 12 weeks, fully online.",
        glanceNote: (
          <>
            You finish with <strong>your own AI model</strong>, a written report and a final presentation.
          </>
        ),
        briefTitle: "Junior AI Research Lab in brief",
        briefAside: (
          <>
            Want to write a paper and submit it? Look at the{" "}
            <Link href="/programs/ai-fellowship" className="font-bold text-brand-600 underline underline-offset-2">
              Junior AI Fellowship
            </Link>{" "}
            instead.
          </>
        ),
        outcomesLead: "Four things to show teachers, science fair judges and universities.",
        curriculumTitle: "Nine sessions, from a question to a working model",
        projectTitle: "How your project works",
        projectBody: [
          "Every student builds one AI model or small application around a question of their own. Your mentor guides each step, from finding data to testing the model.",
          "Pick something close to home. You could forecast air quality in Dhaka, sort Bangla news headlines by topic, or detect crop disease from leaf photos.",
        ],
        proofTitle: "The academy behind the Research Lab",
        certificateBody: "Students who complete the sessions and hand in the final report receive a DeepBio Academy Certificate of Completion. Schools and admissions offices can confirm it online.",
        certificateValue: "12",
        certificateLabel: "Weeks of mentored research",
        ctaTitle: "Ready to build your own AI project?",
        ctaBody: "We review applications as they arrive, and places depend on how many mentors are free.",
      }}
    />
  );
}
