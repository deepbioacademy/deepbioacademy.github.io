import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { CONTACT_EMAIL, legalLink, type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "DeepBio Privacy Policy",
  description:
    "What personal information DeepBio Academy collects through its website and programs, how it is used, who it is shared with and the choices you have.",
};

const sections: LegalSection[] = [
  {
    title: "Who we are",
    body: [
      <>DeepBio Academy runs this website and the programs described on it. In this policy, &quot;we&quot; and &quot;us&quot; mean DeepBio Academy.</>,
      <>This policy covers information collected through this website and through our programs. It should be read with our <Link href="/terms" className={legalLink}>Terms and Conditions</Link>.</>,
    ],
  },
  {
    title: "Information you give us",
    body: [
      <><strong>Application and enrolment details:</strong> your name, email address, phone number, institution, department, year of study, research interests and your answers to application questions.</>,
      <><strong>Payment details:</strong> the amount, date and transaction reference of a fee payment, and the mobile wallet number it came from. Payments are made through a payment provider. We do not receive or store your wallet PIN or card details.</>,
      <><strong>Program activity:</strong> attendance, submitted work, feedback from mentors, messages in our community channels, and your voice, video and chat in recorded live sessions.</>,
      <><strong>Messages:</strong> anything you send us by email or through a form.</>,
    ],
  },
  {
    title: "Information collected automatically",
    body: [
      <>When you visit the website, we and our analytics and advertising providers collect your IP address, browser and device type, the pages you view and the actions you take, such as starting or submitting an application.</>,
      <>This is done with cookies and similar technologies, including Google Tag Manager and the Meta (Facebook) Pixel. See the section on cookies below.</>,
      <>The website also saves a few settings, such as your display theme, in your browser&apos;s local storage. These stay on your device.</>,
    ],
  },
  {
    title: "How we use your information",
    body: [
      <>To review applications, admit participants and run the programs.</>,
      <>To confirm payments and keep financial records.</>,
      <>To contact you about your application, your program, schedule changes and support requests.</>,
      <>To issue certificates and confirm them when someone asks us to verify one.</>,
      <>To understand how the website is used and to improve it.</>,
      <>To measure our advertising and show our programs to people who may be interested in them.</>,
      <>To keep the website and programs secure and to meet our legal obligations.</>,
    ],
  },
  {
    title: "Cookies and advertising",
    body: [
      <>We use Google Tag Manager to load measurement tags, and the Meta Pixel to measure how our advertisements on Facebook and Instagram perform.</>,
      <>When you take certain actions, such as submitting an application, we also send the event to Meta from our server. This includes your IP address, browser details and Meta cookie identifiers. If you gave us your name, email address or phone number, they are sent only in hashed form, which turns them into a code that cannot be read as plain text.</>,
      <>You can block or delete cookies in your browser settings, and you can change your advertising preferences in your Facebook and Google account settings. The website still works if you block these cookies.</>,
    ],
  },
  {
    title: "Who we share information with",
    body: [
      <>We do not sell your personal information.</>,
      <>We share it with service providers that help us run the website and programs, and only as needed for that purpose. These include providers of web hosting, online forms, video calls, community chat, payments, analytics and advertising.</>,
      <>Mentors and teaching assistants see the information they need to teach and support you.</>,
      <>Other participants in your cohort can see your name, your messages in shared channels and your contributions in live sessions and recordings.</>,
      <>We may disclose information when the law requires it, or to protect the rights and safety of our participants and staff.</>,
    ],
  },
  {
    title: "Testimonials, photos and published work",
    body: [
      <>We publish a participant&apos;s name, photo, feedback or project on the website or social media only with that participant&apos;s permission. You can withdraw permission at any time by contacting us, and we will remove it.</>,
    ],
  },
  {
    title: "Students under 18",
    body: [
      <>Some of our programs are for school and college students. If an applicant is under 18, we ask that a parent or guardian approves the application.</>,
      <>A parent or guardian can ask to see, correct or delete the information we hold about their child by contacting us.</>,
    ],
  },
  {
    title: "Health and patient information",
    body: [
      <>We do not ask for health information about you. Programs use only public, anonymised datasets. Please do not share information that could identify a patient in any session, channel or assignment.</>,
    ],
  },
  {
    title: "Where information is stored",
    body: [
      <>Our service providers may store and process information on servers outside Bangladesh. By using the website or enrolling, you understand that your information may be transferred to those countries.</>,
    ],
  },
  {
    title: "How long we keep information",
    body: [
      <>We keep application and program records for as long as needed to run the program, issue and verify certificates, and meet legal and accounting requirements.</>,
      <>If you applied but did not enrol, you can ask us to delete your application.</>,
    ],
  },
  {
    title: "How we protect information",
    body: [
      <>We limit access to personal information to the people who need it, and we use reputable service providers with their own security measures. No online service can be guaranteed to be completely secure, so please use strong passwords and keep your accounts private.</>,
    ],
  },
  {
    title: "Your choices",
    body: [
      <>You can ask us for a copy of the personal information we hold about you, ask us to correct it, or ask us to delete it. We may need to keep some records where the law requires it.</>,
      <>You can ask us to stop sending you messages that are not about a program you are enrolled in.</>,
      <>To make any of these requests, email us at the address below. We may ask you to confirm your identity first.</>,
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      <>We may update this policy from time to time. The date at the top of this page shows when it last changed. If a change is significant, we will tell enrolled participants.</>,
    ],
  },
  {
    title: "Contact us",
    body: [
      <>Questions or requests about your personal information can be sent to <a href={`mailto:${CONTACT_EMAIL}`} className={legalLink}>{CONTACT_EMAIL}</a>.</>,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="DeepBio Privacy Policy"
      updated="26 December 2026"
      intro="This policy explains what personal information we collect when you use the DeepBio Academy website or take part in our programs, how we use it and the choices you have."
      sections={sections}
    />
  );
}
