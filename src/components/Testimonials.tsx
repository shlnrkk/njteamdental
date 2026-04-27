import { Star } from "lucide-react";

const featuredReview = {
  name: "Kira Dejean",
  text: "After fearing the dentist for years, I am more than happy with my experience at NJ Team Dental. The staff truly cares about every patient\u2019s experience. They talk you through every procedure and make sure there is ZERO discomfort. Just removed all four of my wisdom teeth today and now I\u2019m writing a review! 10/10. I now look forward to my dentist appointments.",
  rating: 5,
};

const supportingReviews = [
  {
    name: "TheRomanFamily",
    text: "Doctor is always here on the weekends to take care of me. Quick in & out, about 30\u201340 minutes. The most relaxed & laid back dentist office I\u2019ve ever been to.",
    rating: 5,
  },
  {
    name: "Shannon Searle",
    text: "THANK YOU to Dawn and all the staff who were wonderful with my son today when he came in for his last baby tooth extraction!",
    rating: 5,
  },
  {
    name: "Gee Cornett",
    text: "I\u2019ve been going here basically my whole life and I love Dawn! The consistency and familiarity make every visit comfortable.",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="section-y bg-cream-50 relative overflow-hidden" aria-labelledby="reviews-heading">
      <div className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full bg-teal-50/60 blur-3xl" aria-hidden="true" />

      <div className="relative container-site section-padding">
        <div className="max-w-2xl mb-14">
          <span className="text-caption font-semibold text-teal-600 uppercase tracking-widest mb-3 block">
            Patient Reviews
          </span>
          <h2 id="reviews-heading" className="font-heading text-display text-navy-900 mb-4 text-balance">
            Real patients. Real experiences.
          </h2>
          <p className="text-body-lg text-navy-600 max-w-prose">
            Don&apos;t take our word for it&thinsp;&mdash;&thinsp;hear from the families
            who trust us with their smiles.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 max-w-6xl">
          {/* Featured review — large */}
          <blockquote className="lg:col-span-7 relative p-8 lg:p-10 rounded-2xl bg-navy-900 shadow-soft-lg">
            <span
              className="absolute top-6 right-8 font-heading text-[6rem] leading-none text-teal-400/10 select-none pointer-events-none"
              aria-hidden="true"
            >
              &ldquo;
            </span>
            <Stars count={featuredReview.rating} />
            <p className="relative mt-6 text-body-lg text-navy-200 leading-relaxed max-w-[50ch]">
              &ldquo;{featuredReview.text}&rdquo;
            </p>
            <footer className="mt-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-teal-400/20 flex items-center justify-center">
                <span className="text-body-sm font-bold text-teal-300" aria-hidden="true">
                  {featuredReview.name[0]}
                </span>
              </div>
              <cite className="not-italic text-body font-semibold text-white">
                {featuredReview.name}
              </cite>
            </footer>
          </blockquote>

          {/* Supporting reviews stacked */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {supportingReviews.map((t) => (
              <blockquote key={t.name} className="p-6 rounded-2xl bg-white shadow-soft">
                <Stars count={t.rating} />
                <p className="mt-3 text-body-sm text-navy-700 leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </p>
                <footer className="mt-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center">
                    <span className="text-caption font-bold text-navy-600" aria-hidden="true">
                      {t.name[0]}
                    </span>
                  </div>
                  <cite className="not-italic text-caption font-semibold text-navy-800">
                    {t.name}
                  </cite>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
