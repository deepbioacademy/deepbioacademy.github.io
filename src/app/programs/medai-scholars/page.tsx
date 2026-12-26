import type { Metadata } from "next";
import ProgramLanding from "@/components/programs/ProgramLanding";

export const metadata: Metadata = {
  title: "MedAI Scholars: No-Code AI for Medical Students in Bangladesh",
  description:
    "A no-code AI program for medical students in Bangladesh. Build and test your own AI models across 16 medical case studies, from blood cells to chest X-rays, without writing code. Eight live sessions in Bangla, fully online.",
};

const pills = ["Medical students", "8 live sessions on Zoom", "No coding needed", "Taught in Bangla"];

const glance = [
  { value: "8", label: "Live sessions", sub: "2.5 hours each, one every weekend" },
  { value: "16", label: "Case studies", sub: "Two hands-on projects in every session" },
  { value: "0", label: "Lines of code", sub: "Models are built on a no-code platform" },
];

const summary = [
  {
    kicker: "Who it's for",
    title: "Medical students",
    body: "MBBS and BDS students in any year. No coding or statistics background needed.",
  },
  { kicker: "Format", title: "Project-based", body: "You build a model yourself in every case study, live on Zoom." },
  { kicker: "Time", title: "8 sessions", body: "2.5 hours each, one every weekend for 8 weeks." },
  { kicker: "You finish with", title: "16 models you built", body: "One for each case study, each trained and tested by you." },
];

const outcomes = [
  {
    title: "Image models in 12 specialties",
    body: "Classifiers you trained on blood cells, skin lesions, X-rays, retinas, tissue slides and more.",
  },
  {
    title: "Pose and sound models",
    body: "A model that recognises body positions, and one that responds to spoken words.",
  },
  {
    title: "Evaluation skills",
    body: "Read a confusion matrix, sensitivity and specificity, and spot overfitting and bias.",
  },
  {
    title: "A model audit",
    body: "A short report on where one of your models fails, on whom, and why.",
  },
];

const whoFor = [
  <><strong>MBBS and BDS students</strong>, in any year</>,
  <><strong>No coding experience</strong> needed, and none is taught</>,
  <>You want to know <strong>how diagnostic AI is actually built</strong>, by building some yourself</>,
  <>You want to <strong>read AI papers critically</strong> or plan research that uses AI</>,
];

const howItRuns = [
  <><strong>Eight live sessions</strong> of 2.5 hours, one every weekend for eight weeks</>,
  <><strong>Fully online on Zoom</strong>, from anywhere in Bangladesh</>,
  <><strong>Taught in Bangla</strong>, with slides and tools in English</>,
  <><strong>Each session</strong>: two case studies, each one a model you build and test yourself</>,
  <><strong>Recordings after every session</strong>, so a ward duty or an exam week does not set you back</>,
];

const phases = [
  {
    sessions: "Sessions 1–2",
    title: "Cells, skin, bones and eyes",
    body: "Case studies 1 to 4. Learn the whole loop: collect labelled images, train a model, and test it on images it has not seen.",
  },
  {
    sessions: "Sessions 3–4",
    title: "Heart, teeth, tissue and lungs",
    body: "Case studies 5 to 8. Read a confusion matrix, work out sensitivity and specificity, and see what uneven classes do.",
  },
  {
    sessions: "Sessions 5–6",
    title: "Ears, gut, bone scans and instruments",
    body: "Case studies 9 to 12. Harder problems: classes that look alike, small datasets and images from a different source.",
  },
  {
    sessions: "Sessions 7–8",
    title: "Movement, voice and responsible AI",
    body: "Case studies 13 to 16. Build pose and sound models, then audit your own models for bias and failure.",
  },
];

const projectSteps = [
  "Meet the clinical problem and its public dataset.",
  "Train a model on Teachable Machine.",
  "Test it on examples it has not seen, and record its errors.",
  "Discuss what it would still need before anyone could use it on a patient.",
];

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;
const img = (n: string, ext = "jpg") => `/img/medai-case-studies/cs-${n}.${ext}`;

// Two case studies per session, in this order. Images 05, 13 and 16 are our own illustrations.
const caseStudies = {
  title: "16 case studies, each one a model you build",
  lead: "Two in every session. Each case study is a small project: you train a model on public, anonymised data, test it and find out where it goes wrong.",
  items: [
    {
      specialty: "AI in Hematology",
      title: "Blood Cell Classification",
      body: "Tell the types of white blood cell apart on a stained blood smear.",
      tag: "Session 1 · Image model",
      image: img("01"),
      alt: "Stained blood smear with several white blood cells among red cells",
      credit: { href: commons("Human_peripheral_blood_smear,_May-Grünwald_stain.jpg"), by: "Bondarev.gal", licence: "CC BY 4.0" },
    },
    {
      specialty: "AI in Dermatology",
      title: "Skin Lesion Classification",
      body: "Sort dermoscopy images of skin lesions into benign and suspicious.",
      tag: "Session 1 · Image model",
      image: img("02"),
      alt: "Dermoscopy image of a skin lesion with branching blood vessels",
      credit: { href: commons("Dermoscopy_nodular_basal_cell_carcinoma.jpg"), by: "David.moreno72", licence: "CC BY-SA 4.0" },
    },
    {
      specialty: "AI in Radiology",
      title: "Bone Fracture Classification",
      body: "Separate fractured bones from normal ones on X-rays.",
      tag: "Session 2 · Image model",
      image: img("03"),
      alt: "Wrist X-ray showing a fracture of the radius",
      credit: { href: commons("Displaced_distal_radius_fracture.jpg"), by: "Curtishand", licence: "public domain" },
    },
    {
      specialty: "AI in Ophthalmology",
      title: "Retinal Disease Classification",
      body: "Sort photographs of the retina into healthy and diseased.",
      tag: "Session 2 · Image model",
      image: img("04"),
      alt: "Fundus photograph of a retina with the optic disc and blood vessels",
      credit: { href: commons("Fundus_photograph_of_normal_right_eye.jpg"), by: "Mikael Häggström", licence: "CC0" },
    },
    {
      specialty: "AI in Cardiology",
      title: "Synthetic ECG Pattern Classification",
      body: "Recognise rhythm patterns in computer-generated ECG strips.",
      tag: "Session 3 · Image model",
      image: img("05", "svg"),
      alt: "Three drawn ECG strips: normal rhythm, fast rate and irregular rhythm",
    },
    {
      specialty: "AI in Dentistry",
      title: "Dental Caries Classification",
      body: "Tell decayed teeth from healthy ones in dental images.",
      tag: "Session 3 · Image model",
      image: img("06"),
      alt: "Close view of a front tooth with a dark cavity",
      credit: { href: commons("Dental_Caries_Cavity_2_(cropped).JPG"), by: "Suyash.dwivedi", licence: "CC BY-SA 4.0" },
    },
    {
      specialty: "AI in Histopathology",
      title: "Mitotic Cell Classification",
      body: "Pick out dividing cells in stained tissue, a count pathologists use to grade tumours.",
      tag: "Session 4 · Image model",
      image: img("07"),
      alt: "Stained tissue under the microscope with one dividing cell in the centre",
      credit: { href: commons("Prominent_mitosis_meningioma.jpg"), by: "Jensflorian", licence: "CC BY-SA 3.0" },
    },
    {
      specialty: "AI in Pulmonology",
      title: "Chest X-Ray Classification",
      body: "Separate normal chest X-rays from ones that show pneumonia.",
      tag: "Session 4 · Image model",
      image: img("08"),
      alt: "Chest X-ray with an arrow pointing to an area of pneumonia",
      credit: { href: commons("X-ray_of_lobar_pneumonia.jpg"), by: "Mikael Häggström", licence: "CC0" },
    },
    {
      specialty: "AI in Otolaryngology",
      title: "Tympanic Membrane Classification",
      body: "Classify otoscope images of the eardrum as normal or abnormal.",
      tag: "Session 5 · Image model",
      image: img("09"),
      alt: "Eardrum seen through an otoscope",
      credit: { href: commons("Normal_Tympanic_Membrane_Chorda_Tympani_Nerve_Visible.jpg"), by: "Michael Hawke MD", licence: "CC BY 4.0" },
    },
    {
      specialty: "AI in Gastroenterology",
      title: "Ulcerative Colitis Histology Classification",
      body: "Grade how severe the inflammation is in colon biopsy images.",
      tag: "Session 5 · Image model",
      image: img("10"),
      alt: "Stained colon biopsy showing dense inflammation",
      credit: { href: commons("Histopathology_of_severe_ulcerative_colitis.jpg"), by: "Mikael Häggström", licence: "CC0" },
    },
    {
      specialty: "AI in Nuclear Medicine",
      title: "Bone Metastasis Classification",
      body: "Flag whole-body bone scans that suggest cancer has spread to bone.",
      tag: "Session 6 · Image model",
      image: img("11"),
      alt: "Whole-body bone scans with dark spots along the spine and ribs",
      credit: { href: commons("Knochenszintigramm_multiple_Filiae.jpg"), by: "Drahreg01", licence: "CC BY-SA 3.0" },
    },
    {
      specialty: "AI in Surgical Technology",
      title: "Surgical Instrument Recognition",
      body: "Name surgical instruments from a photograph or a webcam.",
      tag: "Session 6 · Image model",
      image: img("12"),
      alt: "Surgical forceps lying on a green cloth",
      credit: { href: commons("Surgical_instruments_05.jpg"), by: "Saltanat ebli", licence: "CC0" },
    },
    {
      specialty: "AI in Rehabilitation",
      title: "Human Pose Recognition",
      body: "Recognise exercise positions from the points a pose model finds on the body.",
      tag: "Session 7 · Pose model",
      image: img("13", "svg"),
      alt: "Three stick figures with joint points: standing, arms raised and squat",
    },
    {
      specialty: "AI in Digital Health",
      title: "Voice-Based Patient Assistance",
      body: "Train a sound model that recognises a few spoken requests.",
      tag: "Session 7 · Sound model",
      image: img("14"),
      alt: "Spectrogram of speech, showing frequency against time",
      credit: { href: commons("Short-window_reassigned_spectrogram_of_speech.png"), by: "Kelly Fitz", licence: "CC BY-SA 3.0" },
    },
    {
      specialty: "AI in Assistive Technology",
      title: "Gesture-Based Patient Communication",
      body: "Turn hand gestures into simple messages for patients who cannot speak.",
      tag: "Session 8 · Image model",
      image: img("15"),
      alt: "A raised hand making a gesture with three fingers",
      credit: { href: commons("Threesies_(Hand_Gesture).jpg"), by: "RPJ700", licence: "CC BY-SA 4.0" },
    },
    {
      specialty: "Responsible AI in Medicine",
      title: "Bias and Model Failure Analysis",
      body: "Test your earlier models on new data and find where, and for whom, they fail.",
      tag: "Session 8 · Model audit",
      image: img("16", "svg"),
      alt: "Confusion matrix comparing what a model says with the truth, with sensitivity and specificity",
    },
  ],
};

// The program is about model development on a no-code platform, not chatbot use.
const tools = [
  {
    name: "Teachable Machine: Image",
    kicker: "Case studies 1–12 and 15",
    body: "Train an image classifier in the browser by showing it labelled examples, then test it on images it has not seen.",
    href: "https://teachablemachine.withgoogle.com/train/image",
  },
  {
    name: "Teachable Machine: Pose",
    kicker: "Case study 13",
    body: "Train a model on body positions. It works from the joint points it finds in a webcam picture.",
    href: "https://teachablemachine.withgoogle.com/train/pose",
  },
  {
    name: "Teachable Machine: Audio",
    kicker: "Case study 14",
    body: "Train a model to recognise short sounds and spoken words recorded with your microphone.",
    href: "https://teachablemachine.withgoogle.com/train/audio",
  },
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
    a: "MBBS and BDS students in Bangladesh, in any year. No coding or statistics background is needed.",
  },
  {
    q: "Is this a course on using ChatGPT or Gemini?",
    a: "No. You do not learn prompting here. You build your own machine learning models on a no-code platform, test them and learn to judge them.",
  },
  {
    q: "Do I need to learn programming?",
    a: "No. Every model is built by point and click. If you later want to code, our other programs cover that.",
  },
  {
    q: "Do I need to know statistics?",
    a: "No. We teach the few measures you need, such as sensitivity and specificity, as they come up.",
  },
  {
    q: "What will I make?",
    a: "Sixteen small models, one for each case study: twelve medical image classifiers, a pose model, a sound model, a gesture model and an audit of where your models fail.",
  },
  {
    q: "Can I use my model on real patients?",
    a: "No. The models you build are for learning. They are not validated or approved for diagnosis or treatment, and you should never upload information that could identify a patient.",
  },
  {
    q: "Where does the data come from?",
    a: "From public, anonymised datasets released for teaching and research. The ECG strips are computer-generated.",
  },
  {
    q: "Will this help me pass professional exams?",
    a: "It is not exam coaching and does not follow the MBBS syllabus.",
  },
  {
    q: "Is it online or in person?",
    a: "Fully online. Sessions are live on Zoom, and the recording is shared afterwards.",
  },
  {
    q: "How long does it take?",
    a: "Eight sessions of 2.5 hours, one every weekend, so 20 hours over 8 weeks.",
  },
  {
    q: "What device do I need?",
    a: "A laptop or desktop with a webcam and a microphone. Teachable Machine runs in the browser, so nothing has to be installed. A phone is enough to follow a session but not to build models.",
  },
  {
    q: "What language are sessions in?",
    a: "Sessions are taught in Bangla. Slides and tools are in English, because that is the language of medical research.",
  },
];

export default function MedAiScholarsProgramPage() {
  return (
    <ProgramLanding
      c={{
        name: "MedAI Scholars",
        slug: "medai-scholars",
        prerequisites: [
          <><strong>MBBS or BDS students</strong>, in any year.</>,
          <><strong>No programming or statistics background needed.</strong></>,
          <>A <strong>laptop or desktop</strong> with a webcam, a microphone and an internet connection.</>,
        ],
        fee: "BDT 4,080, including payment charges",
        deadline: "apply by 15 January 2027. Classes start on 20 January 2027.",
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
        caseStudies,
        tools,
        overline: "No-code AI · Medical students · Bangladesh",
        h1: "MedAI Scholars: No-Code AI for Medical Students",
        lead: "Build and test your own AI models across 16 medical case studies, from blood cells to chest X-rays, without writing code. Eight live sessions in Bangla, fully online.",
        glanceNote: (
          <>
            You finish with <strong>16 models you built</strong>, and an audit of where they fail.
          </>
        ),
        briefTitle: "MedAI Scholars in brief",
        outcomesLead: "Four things you can show, and use when you read or plan AI research.",
        curriculumTitle: "Eight sessions, sixteen case studies",
        projectTitle: "How each case study works",
        projectBody: [
          "Every case study is a small project you finish inside the session. The data is public and anonymised.",
          "The same four steps repeat each time, so by the last session the method is a habit and the questions get harder.",
        ],
        proofTitle: "The academy behind MedAI Scholars",
        certificateBody: "Students who attend the sessions and complete the case studies receive a DeepBio Academy Certificate of Completion.",
        certificateValue: "20",
        certificateLabel: "Certified hours",
        ctaTitle: "Ready to build your first medical AI model?",
        ctaBody: "We review applications as they arrive, and each cohort is kept small so every student gets attention.",
      }}
    />
  );
}
