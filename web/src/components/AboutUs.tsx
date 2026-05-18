import { GOOGLE_FORM_URL } from "@/config/links";

export default function AboutUs() {
  return (
    <section
      id="about-us"
      className="scroll-mt-24 bg-gradient-to-br from-slate-50 to-blue-50 px-6 py-28 md:py-40"
      aria-label="About us"
    >
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
          Expertise You Can Trust
        </span>

        <h2 className="py-8 text-4xl font-extrabold tracking-tight text-slate-900 md:py-10 md:text-5xl lg:text-6xl">
          About Us
        </h2>

        <h3 className="text-2xl font-bold leading-snug text-slate-900 sm:text-3xl md:text-4xl">
          Trusted Revenue Cycle Management for Growing Practices
        </h3>

        <div className="space-y-6 py-10 md:space-y-8 md:py-12">
          <p className="text-lg leading-relaxed text-slate-600 md:text-xl">
            MediBill Solutions supports medical teams with dependable billing,
            coding, and collections services so providers can stay focused on
            patient care.
          </p>

          <p className="text-lg leading-relaxed text-slate-600 md:text-xl">
            Our team combines healthcare expertise with modern workflows to
            reduce denials, accelerate reimbursements, and improve financial
            performance for clinics of all sizes.
          </p>
        </div>

        <blockquote className="mx-auto max-w-2xl border-t border-slate-200 pt-10 text-lg italic leading-relaxed text-slate-500 md:pt-12 md:text-xl">
          &ldquo;We handle the complexity of billing so you can handle the care
          of your patients.&rdquo;
        </blockquote>

        <div className="mt-12 flex justify-center md:mt-14">
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-lg bg-blue-600 px-8 py-4 text-base font-semibold text-white shadow-md transition-all hover:bg-blue-700 hover:shadow-lg focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
