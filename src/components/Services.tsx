import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "General Dentistry",
    description:
      "Cleanings, exams, fillings, crowns & preventive care to keep your smile healthy year after year.",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop&q=80",
    alt: "Patient receiving a professional dental cleaning",
  },
  {
    title: "Cosmetic Dentistry",
    description:
      "Teeth whitening, porcelain veneers, bonding & smile makeovers that look and feel natural.",
    image:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&h=400&fit=crop&q=80",
    alt: "Close-up of a bright, confident smile after cosmetic treatment",
  },
  {
    title: "Dental Implants",
    description:
      "Permanent tooth replacement with implants that look, feel, and function like your natural teeth.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&h=400&fit=crop&q=80",
    alt: "Dentist explaining dental implant procedure with a model",
  },
  {
    title: "Oral Surgery",
    description:
      "Wisdom teeth extractions, sinus lifts, and surgical procedures performed with precision and care.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop&q=80",
    alt: "Dental surgical suite with modern equipment",
  },
  {
    title: "Orthodontics",
    description:
      "Braces and alignment solutions for teens and adults — straighter teeth, better bite, more confidence.",
    image:
      "https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=600&h=400&fit=crop&q=80",
    alt: "Teenager smiling confidently with orthodontic treatment",
  },
  {
    title: "Sedation Dentistry",
    description:
      "General anesthesia and sedation options so anxious patients can receive care comfortably.",
    image:
      "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=600&h=400&fit=crop&q=80",
    alt: "Calm, comfortable dental treatment environment",
  },
];

const additionalServices = [
  "Root Canal Treatment",
  "Periodontal Therapy",
  "Teeth Whitening",
  "Porcelain Veneers",
  "Dental Crowns & Bridges",
  "Removable Dentures",
  "TMJ/TMD Treatment",
  "Sealants",
  "Oral Cancer Screening",
  "Sleep Apnea Treatment",
];

export default function Services() {
  return (
    <section id="services" className="section-y" aria-labelledby="services-heading">
      <div className="container-site section-padding">
        <div className="max-w-2xl mb-14">
          <span className="text-caption font-semibold text-teal-600 uppercase tracking-widest mb-3 block">
            Our Services
          </span>
          <h2
            id="services-heading"
            className="font-heading text-display text-navy-900 mb-4 text-balance"
          >
            Comprehensive dentistry under one roof
          </h2>
          <p className="text-body-lg text-navy-600 max-w-prose">
            Whether you need a routine cleaning or a complex implant, our team
            handles it all in-house — so you never have to bounce between
            specialists.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {services.map((s) => (
            <article
              key={s.title}
              className="group rounded-2xl overflow-hidden bg-white shadow-soft hover:shadow-soft-lg transition-shadow duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/30 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-heading text-navy-900 mb-2">
                  {s.title}
                </h3>
                <p className="text-body text-navy-600 leading-relaxed">
                  {s.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="rounded-2xl bg-navy-50 p-8 lg:p-10">
          <h3 className="font-heading text-display-sm text-navy-900 mb-6">
            Full range of dental services
          </h3>
          <div className="flex flex-wrap gap-3 mb-8">
            {additionalServices.map((s) => (
              <span
                key={s}
                className="px-4 py-2 rounded-xl bg-white text-body-sm font-medium text-navy-700 shadow-soft"
              >
                {s}
              </span>
            ))}
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-body font-semibold text-teal-600 hover:text-teal-700 transition-colors group/link"
          >
            Not sure what you need? Let&apos;s talk
            <ArrowRight
              className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
