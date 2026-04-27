import { ArrowRight } from "lucide-react";

export default function MeetTheTeam() {
  return (
    <section className="section-y" aria-labelledby="team-heading">
      <div className="container-site section-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=700&h=800&fit=crop&q=80"
                alt="Friendly dental professional in a modern clinic setting"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden lg:block w-48 h-48 rounded-2xl bg-teal-50 -z-10" aria-hidden="true" />
          </div>

          <div>
            <span className="text-caption font-semibold text-teal-600 uppercase tracking-widest mb-3 block">
              Meet Your Care Team
            </span>
            <h2
              id="team-heading"
              className="font-heading text-display text-navy-900 mb-5 text-balance"
            >
              Experienced dentists who genuinely care
            </h2>
            <p className="text-body-lg text-navy-600 mb-5 leading-relaxed">
              At NJ Team Dental Center, our doctors and staff bring together decades
              of clinical expertise with a warm, patient-first philosophy. We take the
              time to listen, explain your options, and make sure you feel confident
              in every decision about your care.
            </p>
            <p className="text-body text-navy-600 mb-8 leading-relaxed">
              From the front desk to the treatment chair, every member of our team is
              dedicated to making your experience smooth, comfortable, and — dare we
              say — enjoyable. Many of our patients have been coming to us for years,
              and their families do too.
            </p>
            <a
              href="#appointment"
              className="inline-flex items-center gap-2 text-body font-semibold text-teal-600 hover:text-teal-700 transition-colors group"
            >
              Schedule a meet-and-greet visit
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
