"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-12 px-6">
        <div className="w-14 h-14 rounded-full bg-teal-100 flex items-center justify-center mb-5">
          <CheckCircle className="w-7 h-7 text-teal-600" aria-hidden="true" />
        </div>
        <h3 className="font-heading text-display-sm text-navy-900 mb-3">
          Request received!
        </h3>
        <p className="text-body text-navy-600 max-w-sm leading-relaxed">
          Thank you. Our team will call you within one business day to confirm
          your appointment. If you need immediate help, call{" "}
          <a href="tel:7326793600" className="font-semibold text-teal-600 hover:underline">
            732-679-3600
          </a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fname" className="block text-body-sm font-medium text-navy-800 mb-1.5">
            Full Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            id="fname"
            name="name"
            required
            autoComplete="name"
            placeholder="Jane Smith"
            className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-900 text-body placeholder:text-navy-300 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 outline-none transition-all"
          />
        </div>
        <div>
          <label htmlFor="fphone" className="block text-body-sm font-medium text-navy-800 mb-1.5">
            Phone <span className="text-red-400">*</span>
          </label>
          <input
            type="tel"
            id="fphone"
            name="phone"
            required
            autoComplete="tel"
            placeholder="(732) 555-0100"
            className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-900 text-body placeholder:text-navy-300 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 outline-none transition-all"
          />
        </div>
      </div>

      <div>
        <label htmlFor="femail" className="block text-body-sm font-medium text-navy-800 mb-1.5">
          Email
        </label>
        <input
          type="email"
          id="femail"
          name="email"
          autoComplete="email"
          placeholder="jane@example.com"
          className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-900 text-body placeholder:text-navy-300 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 outline-none transition-all"
        />
      </div>

      <div>
        <label htmlFor="fdate" className="block text-body-sm font-medium text-navy-800 mb-1.5">
          Preferred Date
        </label>
        <input
          type="date"
          id="fdate"
          name="preferred_date"
          className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-900 text-body placeholder:text-navy-300 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 outline-none transition-all"
        />
      </div>

      <div>
        <label htmlFor="fmessage" className="block text-body-sm font-medium text-navy-800 mb-1.5">
          How can we help?
        </label>
        <textarea
          id="fmessage"
          name="message"
          rows={3}
          placeholder="Tell us about your dental needs, concerns, or questions..."
          className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-900 text-body placeholder:text-navy-300 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 outline-none transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-navy-900 text-white font-heading font-bold rounded-xl hover:bg-navy-800 transition-all duration-200 hover:shadow-soft-md"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        Send Appointment Request
      </button>

      <p className="text-caption text-navy-400 text-center">
        We&apos;ll call you within one business day to confirm your appointment.
      </p>
    </form>
  );
}
