import { Phone, AlertTriangle } from "lucide-react";

export default function EmergencyCare() {
  return (
    <section
      className="section-y bg-navy-900 relative overflow-hidden"
      aria-labelledby="emergency-heading"
    >
      <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full bg-red-500/5 blur-3xl" aria-hidden="true" />

      <div className="relative container-site section-padding">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-red-500/15 flex items-center justify-center">
                <AlertTriangle
                  className="w-5 h-5 text-red-400"
                  aria-hidden="true"
                />
              </div>
              <span className="text-caption font-semibold text-red-400 uppercase tracking-widest">
                Emergency Dental Care
              </span>
            </div>
            <h2
              id="emergency-heading"
              className="font-heading text-display text-white mb-5 text-balance"
            >
              Dental emergency? We&apos;re here for you.
            </h2>
            <p className="text-body-lg text-navy-300 max-w-prose mb-4 leading-relaxed">
              A broken tooth, sudden swelling, or unbearable pain can&apos;t
              wait for a scheduled appointment. Call us and we&apos;ll work to
              see you the same day whenever possible.
            </p>
            <p className="text-body text-navy-400 max-w-prose mb-8">
              We treat chipped teeth, knocked-out teeth, infections, abscesses,
              and other urgent dental issues. For life-threatening injuries,
              please call 911 or go to your nearest emergency room.
            </p>
            <a
              href="tel:7326793600"
              className="inline-flex items-center gap-3 px-7 py-4 bg-red-500 text-white font-heading font-bold rounded-xl hover:bg-red-400 transition-all duration-200 hover:shadow-lg hover:shadow-red-500/25"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              Call Now: 732-679-3600
            </a>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-navy-800 p-7">
              <h3 className="font-heading text-heading text-white mb-5">
                Common dental emergencies
              </h3>
              <ul className="space-y-3" role="list">
                {[
                  "Severe toothache or throbbing pain",
                  "Chipped, cracked, or broken tooth",
                  "Knocked-out tooth",
                  "Lost filling or crown",
                  "Swelling in the jaw or gums",
                  "Bleeding that won\u2019t stop",
                  "Abscess or infection",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-body text-navy-200"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
