import { MapPin, Clock, Phone, Mail } from "lucide-react";
import AppointmentForm from "./AppointmentForm";

const hours = [
  { day: "Monday", time: "8:30 AM \u2013 6:00 PM" },
  { day: "Tuesday", time: "8:30 AM \u2013 6:00 PM" },
  { day: "Wednesday", time: "Closed" },
  { day: "Thursday", time: "8:30 AM \u2013 6:00 PM" },
  { day: "Friday", time: "8:30 AM \u2013 6:00 PM" },
  { day: "Saturday", time: "8:30 AM \u2013 1:00 PM" },
  { day: "Sunday", time: "Closed" },
];

export default function LocationHours() {
  return (
    <section id="contact" className="section-y" aria-labelledby="location-heading">
      <div className="container-site section-padding">
        <div className="max-w-2xl mb-14">
          <span className="text-caption font-semibold text-teal-600 uppercase tracking-widest mb-3 block">
            Get in Touch
          </span>
          <h2 id="location-heading" className="font-heading text-display text-navy-900 mb-4 text-balance">
            Conveniently located in Old Bridge
          </h2>
          <p className="text-body-lg text-navy-600 max-w-prose">
            Easy to find, easy to park, and easy on your schedule with Saturday
            hours available.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Appointment Form */}
          <div id="appointment" className="lg:col-span-5 scroll-mt-28">
            <div className="p-7 lg:p-8 rounded-2xl bg-cream-50 shadow-soft">
              <h3 className="font-heading text-heading text-navy-900 mb-1">
                Request an Appointment
              </h3>
              <p className="text-body-sm text-navy-500 mb-6">
                Fill out the form and we&apos;ll call you to confirm.
              </p>
              <AppointmentForm />
            </div>
          </div>

          {/* Map + Info */}
          <div className="lg:col-span-7 space-y-6">
            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-soft-md min-h-[300px]">
              <iframe
                title="NJ Team Dental Center location on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.8!2d-74.33!3d40.383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDIyJzU5LjgiTiA3NMKwMTknNDYuNiJX!5e0!3m2!1sen!2sus!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "300px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Contact info + hours side by side */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="p-6 rounded-2xl bg-cream-50">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading font-semibold text-navy-900 mb-1">Address</h3>
                    <address className="not-italic text-body-sm text-navy-600 leading-relaxed">
                      2515 Highway 516, Second Floor<br />Old Bridge, NJ 08857
                    </address>
                  </div>
                </div>
                <div className="flex items-start gap-3 mb-4">
                  <Phone className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading font-semibold text-navy-900 mb-1">Phone</h3>
                    <a href="tel:7326793600" className="text-body-sm text-navy-600 hover:text-teal-600 transition-colors">
                      732-679-3600
                    </a>
                    <br />
                    <span className="text-caption text-navy-400">Fax: 732-679-2801</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading font-semibold text-navy-900 mb-1">Email</h3>
                    <a href="mailto:info@njteamdentalcenter.com" className="text-body-sm text-navy-600 hover:text-teal-600 transition-colors break-all">
                      info@njteamdentalcenter.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-cream-50">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-teal-600 flex-shrink-0" aria-hidden="true" />
                  <h3 className="font-heading font-semibold text-navy-900">Office Hours</h3>
                </div>
                <dl className="space-y-2">
                  {hours.map((h) => (
                    <div key={h.day} className="flex justify-between text-body-sm">
                      <dt className="font-medium text-navy-700">{h.day}</dt>
                      <dd className={h.time === "Closed" ? "text-navy-400" : "text-navy-600"}>
                        {h.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
