"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const BMP_APPS_SCRIPT_URL =
  process.env.NEXT_PUBLIC_BMP_APPS_SCRIPT_URL ||
  "https://script.google.com/macros/s/AKfycbxwu5X0SbE6ODDomRtT6qD5KjbACRQPFmleDXdMu2gFbJKYxc1nkpmcpZBbH6Qj0g4/exec";

// Ad click IDs + UTM params, kept in sessionStorage so they survive in-site navigation before submit.
const BKASH_NUMBER = "+8801771083855";
const FEE_BDT = 510;

const ATTRIBUTION_KEYS = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

export default function RegisterForm() {
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [firstName, setFirstName] = useState("");
  const reference = `BMP-C04 ${firstName.trim().split(/\s+/)[0] || "[Your First Name]"}`;
  const leadFired = useRef(false);

  // Fire ViewContent when user reaches the apply form — helps Facebook optimize for intent.
  // Pixel script loads afterInteractive, so fbq may not exist on first mount — retry until ready.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    for (const key of ATTRIBUTION_KEYS) {
      const value = params.get(key);
      if (value) sessionStorage.setItem(`attr_${key}`, value);
    }
  }, []);

  useEffect(() => {
    let tries = 0;
    const fire = () => {
      const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
      if (fbq) {
        fbq('track', 'ViewContent', {
          content_name: 'BMP Application Page',
          content_category: 'Mentorship',
        });
        return;
      }
      if (tries++ < 20) setTimeout(fire, 300); // give up after ~6s
    };
    if (typeof window !== 'undefined') fire();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries()) as Record<string, string>;

    data.paymentReference = reference;
    data.paymentAmountBDT = String(FEE_BDT);

    // One eventID shared by browser pixel + server CAPI (sent via Apps Script) so Meta dedups to one Lead.
    const eventID = `lead_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const getCookie = (name: string) =>
      document.cookie.split('; ').find((c) => c.startsWith(name + '='))?.split('=')[1] || '';

    // Pass Meta matching signals to Apps Script (it runs CAPI server-side and holds the token).
    data.fb_event_id = eventID;
    data.fb_source_url = window.location.href;
    data.fb_fbp = getCookie('_fbp');
    data.fb_fbc = getCookie('_fbc');
    data.fb_user_agent = navigator.userAgent;
    data.program = "bmp";
    data.cohort = "Cohort 04";
    for (const key of ATTRIBUTION_KEYS) {
      data[key] = sessionStorage.getItem(`attr_${key}`) || "";
    }

    try {
      await fetch(BMP_APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", // Required for Google Apps Script
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      // Track Facebook Lead Event in the browser — fire exactly once per successful submission.
      if (!leadFired.current) {
        if (typeof window !== 'undefined' && (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq) {
          (window as unknown as { fbq: (...args: unknown[]) => void }).fbq('track', 'Lead', {
            content_name: 'BMP Cohort 04 Application',
            content_category: 'Mentorship',
          }, { eventID });
        }
        // Google Ads conversion fires from GTM on this event; user_data feeds enhanced conversions.
        const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({
          event: "generate_lead",
          program: "bmp",
          cohort: "Cohort 04",
          value: FEE_BDT,
          currency: "BDT",
          user_data: { email: data.email, phone_number: data.phone },
        });
        leadFired.current = true;
      }

      // Since mode is 'no-cors', we won't get a standard response object
      // But we can assume success if no error is thrown
      setSuccess(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Form submission error:", error);
      setError("There was an error submitting your application. Please try again or email deepbioacademy@gmail.com.");
    } finally {
      setPending(false);
    }
  }

  if (success) {
    return (
      <div className="reg-success-card">
        <div className="reg-success-icon">✓</div>
        <h2 className="reg-success-title">Enrollment Submitted</h2>
        <p className="reg-success-text">
          Thank you for enrolling in the Bioinformatics Mentorship Program (Cohort 04).
          Our team will verify your bKash payment within 48–72 hours.
        </p>
        <p className="reg-success-next">
          Once verified, you will receive an Official Enrollment Confirmation Email with your invitation to
          our private research chatroom and instructions for setting up your computational environment
          before the first session. Questions? Email deepbioacademy@gmail.com.
        </p>
        <Link href="/" className="reg-success-btn">Back to Home</Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="reg-form">
      <div className="reg-form-grid">
        {/* Basic Info */}
        <div className="reg-form-group">
          <label htmlFor="firstName">First Name</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            required
            placeholder="Jane"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>
        
        <div className="reg-form-group">
          <label htmlFor="lastName">Last Name</label>
          <input type="text" id="lastName" name="lastName" required placeholder="Doe" />
        </div>

        <div className="reg-form-group">
          <label htmlFor="email">Email Address</label>
          <input type="email" id="email" name="email" required placeholder="jane.doe@university.edu" />
        </div>

        <div className="reg-form-group">
          <label htmlFor="phone">Phone Number</label>
          <input type="tel" id="phone" name="phone" required placeholder="+880 1XXX XXXXXX" />
        </div>

        {/* Academic Info */}
        <div className="reg-form-group full-width">
          <label htmlFor="university">University</label>
          <input type="text" id="university" name="university" required placeholder="e.g. University of Dhaka" />
        </div>

        <div className="reg-form-group">
          <label htmlFor="department">Department</label>
          <input type="text" id="department" name="department" required placeholder="e.g. Biochemistry / CSE" />
        </div>

        <div className="reg-form-group">
          <label htmlFor="year">Year of Study</label>
          <select id="year" name="year" required>
            <option value="">Select Year</option>
            <option value="Undergrad 1st">Undergrad 1st Year</option>
            <option value="Undergrad 2nd">Undergrad 2nd Year</option>
            <option value="Undergrad 3rd">Undergrad 3rd Year</option>
            <option value="Undergrad 4th">Undergrad 4th Year</option>
            <option value="Masters">Masters</option>
            <option value="PhD">PhD</option>
            <option value="Professional">Professional / Researcher</option>
          </select>
        </div>

        {/* Research Info */}
        <div className="reg-form-group full-width">
          <label htmlFor="researchArea">Primary Research Area</label>
          <input type="text" id="researchArea" name="researchArea" required placeholder="e.g. Cancer Genomics, Plant Genomics, Structural Bio" />
        </div>

        <div className="reg-form-group full-width">
          <label htmlFor="plans">PhD/MS Plan in Bioinformatics/Computational Biology</label>
          <textarea 
            id="plans" 
            name="plans" 
            required 
            rows={4} 
            placeholder="Briefly describe your goals for graduate school and how this mentorship aligns with your research career."
          ></textarea>
        </div>
      </div>

      <fieldset className="rounded-2xl border border-brand-100 bg-brand-50/60 p-5 sm:p-6 space-y-5">
        <legend className="px-2 text-sm font-bold uppercase tracking-wider text-brand-800">
          Payment &amp; Enrollment
        </legend>
        <p className="text-sm text-slate-700">
          Your seat is confirmed only after we verify your payment.
        </p>

        <ol className="space-y-4 text-sm text-slate-700">
          <li>
            <strong className="block text-slate-900">Step 1: Send Money via bKash</strong>
            <dl className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="rounded-xl bg-white border border-slate-200 p-3">
                <dt className="text-[10px] uppercase font-semibold text-slate-400">bKash Number (Personal)</dt>
                <dd className="font-bold text-slate-900 select-all">{BKASH_NUMBER}</dd>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3">
                <dt className="text-[10px] uppercase font-semibold text-slate-400">Method</dt>
                <dd className="font-bold text-slate-900">Send Money</dd>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3">
                <dt className="text-[10px] uppercase font-semibold text-slate-400">Amount</dt>
                <dd className="font-bold text-slate-900">{FEE_BDT} BDT <span className="font-normal text-slate-500">(charge included)</span></dd>
              </div>
            </dl>
          </li>
          <li>
            <strong className="block text-slate-900">Step 2: Add this reference</strong>
            <p className="mt-1">
              Use this exact reference when sending money:{" "}
              <code className="rounded-md bg-white border border-slate-200 px-2 py-0.5 font-bold text-brand-800 select-all">
                {reference}
              </code>
            </p>
          </li>
          <li>
            <strong className="block text-slate-900">Step 3: Enter your payment details</strong>
            <p className="mt-1">Fill in the number you paid from and the Transaction ID (TrxID) from your bKash confirmation message.</p>
          </li>
        </ol>

        <div className="reg-form-grid">
          <div className="reg-form-group">
            <label htmlFor="bkashSender">bKash Number You Paid From</label>
            <input
              type="tel"
              id="bkashSender"
              name="bkashSender"
              required
              inputMode="tel"
              pattern="^(\+?880)?0?1[3-9]\d{8}$"
              title="Bangladeshi mobile number, e.g. 01XXXXXXXXX"
              placeholder="01XXXXXXXXX"
            />
          </div>
          <div className="reg-form-group">
            <label htmlFor="bkashTrxId">bKash Transaction ID (TrxID)</label>
            <input
              type="text"
              id="bkashTrxId"
              name="bkashTrxId"
              required
              pattern="[A-Za-z0-9]{8,12}"
              title="8–12 letters/numbers from your bKash message"
              placeholder="e.g. BHK3XYZ12A"
              autoCapitalize="characters"
            />
          </div>
        </div>
      </fieldset>

      <div className="reg-form-footer">
        <label className="reg-policy-checkbox">
          <input 
            type="checkbox" 
            checked={agreed} 
            onChange={(e) => setAgreed(e.target.checked)} 
            required 
          />
          <span>
            I have read and agree to the <Link href="/policies" target="_blank" className="reg-policy-link">Mentorship Policies</Link>, including the 12-week commitment and ethical standards.
          </span>
        </label>
        {error && (
          <p role="alert" className="text-sm text-red-600">{error}</p>
        )}
        <button type="submit" disabled={pending || !agreed} className="reg-submit-btn">
          {pending ? "Submitting Enrollment..." : "Submit Enrollment →"}
        </button>
      </div>
    </form>
  );
}
