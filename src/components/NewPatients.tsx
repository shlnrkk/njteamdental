import { FileText, CreditCard, Smile, CalendarCheck } from "lucide-react";

const steps = [
  {
    icon: CalendarCheck,
    step: "01",
    title: "Book Your Visit",
    body: "Call us at 732-679-3600 or use the form on this page. We\u2019ll find a time that works for your schedule.",
  },
  {
    icon: FileText,
    step: "02",
    title: "Complete Your Paperwork",
    body: "Fill out new patient forms online before your visit — or arrive 15 minutes early and we\u2019ll take care of it.",
  },
  {
    icon: Smile,
    step: "03",
    title: "Meet Your Dentist",
    body: "We\u2019ll do a thorough exam, take any needed X-rays, and discuss your dental health and goals together.",
  },
  {
    icon: CreditCard,
    step: "04",
    title: "Plan Your Care",
    body: "You\u2019ll leave with a clear treatment plan, cost estimate, and the confidence that you\u2019re in great hands.",
  },
];

export default function NewPatients() {
  return (
    <section
      id="new-patients"
      className="section-y bg-navy-900"
      aria-labelledby="newpatient-heading"
    >
      <div className="container-site section-padding">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-caption font-semibold text-teal-400 uppercase tracking-widest mb-3 block">
            New Patients
          </span>
          <h2
            id="newpatient-heading"
            className="font-heading text-display text-white mb-4"
          >
            Your first visit, made simple
          </h2>
          <p className="text-body-lg text-navy-300">
            Never been to our office? Here&apos;s exactly what to expect — no
            surprises, no stress.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.step} className="relative p-7 rounded-2xl bg-navy-800">
              <span className="text-display-sm font-heading font-extrabold text-navy-700 block mb-4">
                {s.step}
              </span>
              <div className="w-10 h-10 rounded-xl bg-teal-400/15 flex items-center justify-center mb-4">
                <s.icon className="w-5 h-5 text-teal-400" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-heading text-white mb-2">
                {s.title}
              </h3>
              <p className="text-body-sm text-navy-300 leading-relaxed">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
