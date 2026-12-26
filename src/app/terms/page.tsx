import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { CONTACT_EMAIL, legalLink, type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "DeepBio Terms and Conditions",
  description:
    "The terms that apply when you use the DeepBio Academy website or apply to, enrol in or take part in a DeepBio Academy program.",
};

const sections: LegalSection[] = [
  {
    title: "Who these terms apply to",
    body: [
      <>These terms apply to everyone who visits this website, and to everyone who applies to, enrols in or takes part in a DeepBio Academy program.</>,
      <>By using the website or enrolling in a program, you agree to these terms and to our <Link href="/privacy" className={legalLink}>Privacy Policy</Link>. Enrolled participants also agree to the <Link href="/policies" className={legalLink}>Academy Policies</Link>, which set out conduct, workload, authorship and tuition rules in more detail.</>,
      <>If you do not agree, please do not use the website or enrol.</>,
    ],
  },
  {
    title: "Eligibility and students under 18",
    body: [
      <>Each program page states who the program is for. You must give accurate information when you apply.</>,
      <>Some programs are for school and college students. If you are under 18, a parent or guardian must agree to these terms for you and approve your application and any payment.</>,
    ],
  },
  {
    title: "Applications and admission",
    body: [
      <>Submitting an application does not guarantee a place. We review applications and may accept or decline them at our discretion, for example when a cohort is full or a program is not a good fit.</>,
      <>A place is confirmed only after we tell you that you have been admitted and any required fee has been received.</>,
    ],
  },
  {
    title: "Fees, payment and refunds",
    body: [
      <>Fees are shown on the program page or shared with applicants before admission opens. Fees are in Bangladeshi taka (BDT) unless we say otherwise.</>,
      <>Fees must be paid by the dates we give you. If a payment is late, we may pause your access to sessions and materials until it is cleared.</>,
      <>Once a program month has started, the fee for that month is not refundable, and leaving part-way through a month does not earn a partial refund. The full tuition rules are in the <Link href="/policies" className={legalLink}>Academy Policies</Link>.</>,
      <>If we cancel a program before it starts, we refund the fees you paid for it.</>,
    ],
  },
  {
    title: "How programs are delivered",
    body: [
      <>Programs are taught online. You are responsible for your own device, internet connection and any accounts needed for the tools used in class.</>,
      <>Live sessions may be recorded so that participants can watch them later. By joining a session, you agree that your voice, video and messages may appear in the recording.</>,
      <>We may change a schedule, mentor, tool or part of a curriculum when needed. We will tell participants about significant changes in advance where we can.</>,
    ],
  },
  {
    title: "Your conduct",
    body: [
      <>Treat mentors, staff and other participants with respect in sessions and in our community channels.</>,
      <>Do your own work. Plagiarism, copying another person&apos;s code or writing, and inventing data or references are not allowed.</>,
      <>Do not share your account, session links or recordings with people who are not enrolled.</>,
      <>Do not upload or share information that could identify a patient or another private person.</>,
    ],
  },
  {
    title: "Course materials and your work",
    body: [
      <>Slides, notebooks, recordings, code and other materials we provide belong to DeepBio Academy or its licensors. You may use them for your own learning. You may not sell, republish or redistribute them without our written permission.</>,
      <>Work you create yourself in a program remains yours. Where work is done jointly with mentors or other participants, authorship and credit follow the rules in the <Link href="/policies" className={legalLink}>Academy Policies</Link>.</>,
      <>We may show examples of participant work or feedback on our website only with the participant&apos;s permission.</>,
    ],
  },
  {
    title: "Certificates and outcomes",
    body: [
      <>A certificate is issued only to participants who meet the completion requirements of their program.</>,
      <>We do not guarantee any outcome, including admission to a university, a scholarship, a job, an exam result or the publication of a paper.</>,
    ],
  },
  {
    title: "Education only, not professional advice",
    body: [
      <>Everything we teach and publish is for education and research training. It is not medical, clinical, legal or financial advice.</>,
      <>Nothing built or learned in a program should be used to diagnose or treat a patient.</>,
    ],
  },
  {
    title: "Third-party tools and links",
    body: [
      <>Programs and this website use services run by other companies, such as video-call, form, payment, chat and coding tools. Your use of those services is also subject to their own terms and privacy policies.</>,
      <>We are not responsible for the content or availability of third-party websites we link to.</>,
    ],
  },
  {
    title: "Suspension and removal",
    body: [
      <>We may suspend or end a participant&apos;s enrolment for a serious breach of these terms or of the Academy Policies, such as academic dishonesty, harassment or continued non-payment.</>,
      <>Where enrolment ends because of misconduct, fees already paid are not refunded.</>,
    ],
  },
  {
    title: "Our liability",
    body: [
      <>We provide the website and programs with reasonable care, but we do not promise that they will be uninterrupted or free of errors.</>,
      <>To the extent the law allows, we are not liable for indirect or consequential loss, and our total liability to you for a program is limited to the fees you paid for that program.</>,
      <>Nothing in these terms removes rights that the law does not allow to be removed.</>,
    ],
  },
  {
    title: "Changes to these terms",
    body: [
      <>We may update these terms from time to time. The date at the top of this page shows when they last changed. If a change is significant, we will tell enrolled participants.</>,
    ],
  },
  {
    title: "Governing law",
    body: [
      <>These terms are governed by the laws of Bangladesh. Any dispute will be handled by the courts of Bangladesh, after we have first tried to resolve it with you directly.</>,
    ],
  },
  {
    title: "Contact us",
    body: [
      <>Questions about these terms can be sent to <a href={`mailto:${CONTACT_EMAIL}`} className={legalLink}>{CONTACT_EMAIL}</a>.</>,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="DeepBio Terms and Conditions"
      updated="26 December 2026"
      intro="These terms explain the rules for using the DeepBio Academy website and for taking part in our programs. Please read them before you apply."
      sections={sections}
    />
  );
}
