import { BadgeDollarSign, HandCoins, Phone } from "lucide-react";

export default function Insurance() {
  return (
    <section className="section-y bg-cream-50" aria-labelledby="insurance-heading">
      <div className="container-site section-padding">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-3">
            <span className="text-caption font-semibold text-teal-600 uppercase tracking-widest mb-3 block">
              Insurance &amp; Payment
            </span>
            <h2
              id="insurance-heading"
              className="font-heading text-display text-navy-900 mb-5 text-balance"
            >
              Great dental care shouldn&apos;t break the bank
            </h2>
            <p className="text-body-lg text-navy-600 mb-4 leading-relaxed max-w-prose">
              We accept most major dental insurance plans. Our front desk team
              will verify your coverage and help you understand your benefits
              before treatment begins — so there are no surprises on your bill.
            </p>
            <p className="text-body text-navy-600 mb-8 leading-relaxed max-w-prose">
              No insurance? No problem. We offer flexible payment options to
              make sure finances never stand between you and the care you need.
            </p>
            <a
              href="tel:7326793600"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-navy-900 text-white font-heading font-semibold rounded-xl hover:bg-navy-800 transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Questions? Call 732-679-3600
            </a>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <div className="p-6 rounded-2xl bg-white shadow-soft">
              <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center mb-4">
                <BadgeDollarSign
                  className="w-5 h-5 text-teal-600"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-heading text-heading text-navy-900 mb-2">
                Insurance Accepted
              </h3>
              <p className="text-body text-navy-600 leading-relaxed">
                We work with most major insurance providers including Delta
                Dental, Aetna, Cigna, MetLife, Guardian, and many more. Call us
                to confirm your plan.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white shadow-soft">
              <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center mb-4">
                <HandCoins
                  className="w-5 h-5 text-teal-600"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-heading text-heading text-navy-900 mb-2">
                Flexible Payment Options
              </h3>
              <p className="text-body text-navy-600 leading-relaxed">
                We accept cash, checks, and all major credit cards. Ask us about
                payment plans for larger treatments so you can get the care you
                need today.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
