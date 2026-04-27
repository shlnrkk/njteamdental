import {
  Users,
  Stethoscope,
  SmilePlus,
  ShieldCheck,
  Clock3,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const featured = {
  icon: Users,
  title: "Your whole family, one practice",
  body: "Your child\u2019s first checkup. Your teen\u2019s braces. Your crown replacement. Your parents\u2019 implants. We handle it all\u200A\u2014\u200Ageneral, cosmetic, surgical\u200A\u2014\u200Aso your family never gets bounced between specialists. One team that knows your history and cares about your future.",
};

const reasons: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Stethoscope,
    title: "Decades of expertise",
    body: "Our doctors bring deep clinical experience across general, cosmetic, and surgical dentistry.",
  },
  {
    icon: SmilePlus,
    title: "Comfort-first approach",
    body: "Sedation options, gentle techniques, and a genuinely relaxed atmosphere for nervous patients.",
  },
  {
    icon: ShieldCheck,
    title: "Honest, transparent care",
    body: "We explain every option and never recommend treatment you don\u2019t need.",
  },
  {
    icon: Clock3,
    title: "Saturday hours",
    body: "Open Saturdays 8:30\u202FAM\u20131\u202FPM. Your schedule shouldn\u2019t be a barrier to great dental health.",
  },
  {
    icon: Zap,
    title: "Same-day emergencies",
    body: "Sudden pain or a broken tooth? Call us. We see emergency patients the same day whenever possible.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="section-y bg-cream-50 relative overflow-hidden" aria-labelledby="why-heading">
      {/* Organic blob */}
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-teal-100/40 blur-3xl" aria-hidden="true" />

      <div className="relative container-site section-padding">
        <div className="max-w-2xl mb-14">
          <span className="text-caption font-semibold text-teal-600 uppercase tracking-widest mb-3 block">
            Why Patients Choose Us
          </span>
          <h2 id="why-heading" className="font-heading text-display text-navy-900 mb-4 text-balance">
            Dental care built around you&thinsp;&mdash;&thinsp;not the other way around
          </h2>
          <p className="text-body-lg text-navy-600 max-w-prose">
            We believe visiting the dentist should feel straightforward, comfortable,
            and even enjoyable. Here&apos;s what makes NJ Team Dental Center different.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-5">
          {/* Featured card — larger, spans more columns */}
          <article className="lg:col-span-7 group p-8 lg:p-10 rounded-2xl bg-navy-900 shadow-soft-lg flex flex-col justify-between min-h-[260px]">
            <div className="w-12 h-12 rounded-xl bg-teal-400/15 flex items-center justify-center mb-6">
              <featured.icon className="w-6 h-6 text-teal-400" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading text-display-sm text-white mb-3">
                {featured.title}
              </h3>
              <p className="text-body-lg text-navy-300 leading-relaxed max-w-[55ch]">
                {featured.body}
              </p>
            </div>
          </article>

          {/* First two smaller cards stacked on the right */}
          <div className="lg:col-span-5 grid gap-5">
            {reasons.slice(0, 2).map((r) => (
              <article
                key={r.title}
                className="group p-6 rounded-2xl bg-white hover:bg-navy-900 transition-colors duration-300 shadow-soft hover:shadow-soft-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 group-hover:bg-teal-400/20 flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                    <r.icon className="w-5 h-5 text-teal-600 group-hover:text-teal-300 transition-colors duration-300" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-navy-900 group-hover:text-white mb-1 transition-colors duration-300">
                      {r.title}
                    </h3>
                    <p className="text-body-sm text-navy-600 group-hover:text-navy-200 leading-relaxed transition-colors duration-300">
                      {r.body}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Remaining cards in a row */}
          {reasons.slice(2).map((r) => (
            <article
              key={r.title}
              className="lg:col-span-4 group p-6 rounded-2xl bg-white hover:bg-navy-900 transition-colors duration-300 shadow-soft hover:shadow-soft-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-50 group-hover:bg-teal-400/20 flex items-center justify-center mb-4 transition-colors duration-300">
                <r.icon className="w-5 h-5 text-teal-600 group-hover:text-teal-300 transition-colors duration-300" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-semibold text-navy-900 group-hover:text-white mb-1.5 transition-colors duration-300">
                {r.title}
              </h3>
              <p className="text-body-sm text-navy-600 group-hover:text-navy-200 leading-relaxed transition-colors duration-300">
                {r.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
