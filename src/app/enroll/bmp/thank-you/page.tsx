"use client";

import { useEffect } from "react";
import Link from "next/link";

// Google Forms can't report a submit to the parent page (cross-origin iframe), so the form's
// confirmation message links here and this page fires the conversion.
export default function EnrollBmpThankYouPage() {
  useEffect(() => {
    if (sessionStorage.getItem("bmp_lead_fired")) return; // no double count on refresh
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const fire = () => {
      const w = window as unknown as { fbq?: (...args: unknown[]) => void; dataLayer?: Record<string, unknown>[] };
      // Pixel script loads afterInteractive, so fbq may not exist yet — retry for ~6s.
      if (!w.fbq) {
        if (tries++ < 20) timer = setTimeout(fire, 300);
        return;
      }
      w.fbq("track", "Lead", { content_name: "BMP Cohort 04 Application", content_category: "Mentorship" });
      (w.dataLayer = w.dataLayer || []).push({ event: "generate_lead", program: "bmp", cohort: "Cohort 04" });
      sessionStorage.setItem("bmp_lead_fired", "1");
    };
    fire();
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-xl mx-auto px-4 text-center bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-extrabold text-slate-900 mb-3">Enrollment Submitted</h1>
        <p className="text-sm text-slate-600 mb-6">
          Thank you for enrolling in the Bioinformatics Mentorship Program (Cohort 04). We verify payments within
          48–72 hours and will email your confirmation. Questions? Email deepbioacademy@gmail.com.
        </p>
        <Link href="/" className="inline-block px-5 py-2.5 rounded-xl bg-brand-600 text-white text-sm font-bold">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
