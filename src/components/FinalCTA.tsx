import { CalendarCheck, Phone } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="section-y bg-navy-900 relative overflow-hidden" aria-label="Book your appointment">
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative container-site section-padding text-center">
        <h2 className="font-heading text-display text-white mb-5 max-w-2xl mx-auto text-balance">
          Ready for a healthier, more confident smile?
        </h2>
        <p className="text-body-lg text-navy-300 max-w-xl mx-auto mb-10">
          Whether it&apos;s your first visit or your fiftieth, we&apos;re here to
          make your dental experience exceptional. Schedule your appointment today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#appointment"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-teal-500 text-navy-950 font-heading font-bold text-body rounded-xl hover:bg-teal-400 transition-all duration-200 hover:shadow-lg hover:shadow-teal-500/25"
          >
            <CalendarCheck className="w-5 h-5" aria-hidden="true" />
            Book an Appointment
          </a>
          <a
            href="tel:7326793600"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white/10 text-white font-heading font-semibold text-body rounded-xl border border-white/20 hover:bg-white/20 backdrop-blur-sm transition-all duration-200"
            aria-label="Call us at 732-679-3600"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            Call 732-679-3600
          </a>
        </div>
      </div>
    </section>
  );
}
