import type { Metadata } from "next";

// Ad landing page: kept out of search results so it doesn't compete with /programs/bmp.
export const metadata: Metadata = {
  title: "Enroll — Bioinformatics Mentorship Program",
  description: "Apply for the DeepBio Academy Bioinformatics Mentorship Program, Cohort 04.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/programs/bmp" },
};

export default function EnrollBmpPage() {
  return (
    <>
      <h1 className="sr-only">Enroll in BMP Cohort 04</h1>
      {/* Viewport-tall so the form fills the screen under the sticky navbar (~5rem) and scrolls in one place;
          a fixed tall height left blank space on short form sections. */}
      <iframe
        src="https://docs.google.com/forms/d/e/1FAIpQLSfvQcqkdU6TiyCbeF-EKYDGLS2NGT3D07Wb-dAfI9U0gXyhIA/viewform?embedded=true"
        title="BMP Cohort 04 enrollment form"
        className="block w-full border-0 h-[calc(100dvh-5rem)]"
      >
        Loading…
      </iframe>
    </>
  );
}
