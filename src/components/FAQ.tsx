"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Are you accepting new patients?",
    a: "Yes! We welcome new patients of all ages. Call us at 732-679-3600 or use the contact form on this page to schedule your first visit.",
  },
  {
    q: "What insurance do you accept?",
    a: "We accept most major dental insurance plans including Delta Dental, Aetna, Cigna, MetLife, and Guardian, among others. We recommend calling our office to verify your specific plan before your visit.",
  },
  {
    q: "Do you offer emergency dental care?",
    a: "Yes. If you\u2019re experiencing a dental emergency such as severe pain, a broken tooth, or swelling, call us immediately. We work to see emergency patients the same day whenever possible.",
  },
  {
    q: "What should I bring to my first appointment?",
    a: "Please bring a valid photo ID, your dental insurance card (if applicable), and a list of any medications you\u2019re currently taking. If you have recent dental X-rays, those are helpful too.",
  },
  {
    q: "Do you offer sedation for anxious patients?",
    a: "Absolutely. We offer sedation dentistry options including general anesthesia to help nervous patients receive care comfortably. Let us know about your anxiety and we\u2019ll find the right approach for you.",
  },
  {
    q: "Are Saturday appointments available?",
    a: "Yes, we\u2019re open on Saturdays from 8:30 AM to 1:00 PM. Saturday appointments are popular, so we recommend booking in advance.",
  },
  {
    q: "How long does a typical cleaning appointment take?",
    a: "A routine cleaning and exam typically takes about 30\u201345 minutes. We value your time and work efficiently while being thorough.",
  },
];

function FAQItem({ faq }: { faq: { q: string; a: string } }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-navy-100 last:border-0">
      <button
        type="button"
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-heading font-semibold text-navy-900 text-body-lg group-hover:text-teal-600 transition-colors pr-2">
          {faq.q}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-navy-400 flex-shrink-0 mt-1 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-body text-navy-600 leading-relaxed max-w-prose">
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="section-y bg-cream-50" aria-labelledby="faq-heading">
      <div className="container-site section-padding">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-caption font-semibold text-teal-600 uppercase tracking-widest mb-3 block">
              Frequently Asked Questions
            </span>
            <h2
              id="faq-heading"
              className="font-heading text-display text-navy-900"
            >
              Have questions? We have answers.
            </h2>
          </div>

          <div>
            {faqs.map((faq) => (
              <FAQItem key={faq.q} faq={faq} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
