import { Phone, CalendarCheck, Star } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-end lg:items-center overflow-hidden"
      aria-label="Welcome to NJ Team Dental Center"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1629909615184-74f495363b67?w=1920&h=1080&fit=crop&q=80"
          alt="Dentist caring for a patient in a bright, modern dental clinic"
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/80 via-navy-950/60 to-navy-900/35" />
      </div>

      {/* Organic shape accent */}
      <div
        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-[0.07] bg-teal-400 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative container-site section-padding pt-36 pb-16 lg:pt-44 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-10 items-end lg:items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-teal-300 text-caption font-semibold tracking-wide uppercase mb-4 border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" aria-hidden="true" />
                Old Bridge, NJ &middot; Serving Families Since Day One
              </span>
            </div>

            <div className="animate-fade-up stagger-1 flex items-center gap-2 mb-5">
              <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                ))}
              </div>
              <span className="text-body-sm text-navy-200 font-medium">
                Trusted family dental care in Old Bridge, NJ
              </span>
            </div>

            <h1 className="animate-fade-up stagger-1 font-heading text-display-lg text-white mb-6">
              One team.<br />
              Every treatment.<br />
              <span className="text-teal-300">Your dental home.</span>
            </h1>

            <p className="animate-fade-up stagger-2 text-body-lg text-navy-200 max-w-[52ch] mb-10 leading-relaxed">
              General, cosmetic, implants, oral surgery, orthodontics &mdash;
              all under one roof, with a team that already knows your name.
              NJ Team Dental Center is where Old Bridge families come for
              every smile, every generation.
            </p>

            <div className="animate-fade-up stagger-3 flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="#appointment"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-teal-500 text-navy-950 font-heading font-bold text-body rounded-xl hover:bg-teal-400 transition-all duration-200 hover:shadow-lg hover:shadow-teal-500/25"
              >
                <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                Book an Appointment
              </a>
              <a
                href="tel:7326793600"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white/10 text-white font-heading font-semibold text-body rounded-xl border border-white/10 hover:bg-white/15 backdrop-blur-sm transition-all duration-200"
                aria-label="Call us at 732-679-3600"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                732-679-3600
              </a>
            </div>
          </div>

          {/* Right: floating stat cards */}
          <div className="hidden lg:flex lg:col-span-5 flex-col items-end gap-4 animate-fade-up stagger-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-7 py-5 max-w-xs">
              <p className="font-heading font-extrabold text-display-sm text-teal-300 mb-1">
                20+ Services
              </p>
              <p className="text-body-sm text-navy-200">
                From cleanings and crowns to implants and emergency care.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-7 py-5 max-w-xs mr-8">
              <p className="font-heading font-extrabold text-display-sm text-white mb-1">
                Saturday Hours
              </p>
              <p className="text-body-sm text-navy-200">
                Open 8:30 AM &ndash; 1:00 PM for busy families.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-7 py-5 max-w-xs">
              <p className="font-heading font-extrabold text-display-sm text-teal-300 mb-1">
                Emergency Care
              </p>
              <p className="text-body-sm text-navy-200">
                Same-day appointments may be available when urgent issues arise.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-cream-50 to-transparent" />
    </section>
  );
}
