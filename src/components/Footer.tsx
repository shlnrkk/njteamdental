import { Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "New Patients", href: "#new-patients" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  "General Dentistry",
  "Dental Implants",
  "Cosmetic Dentistry",
  "Oral Surgery",
  "Orthodontics",
  "Emergency Care",
  "Sedation Dentistry",
  "Teeth Whitening",
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-300" role="contentinfo">
      <div className="container-site section-padding py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-navy-800 flex items-center justify-center">
                <span className="text-white font-heading font-bold text-lg leading-none">
                  NJ
                </span>
              </div>
              <div>
                <span className="block font-heading font-bold text-white text-body leading-tight">
                  NJ Team Dental
                </span>
                <span className="block text-caption text-navy-400 leading-none">
                  Center
                </span>
              </div>
            </div>
            <p className="text-body-sm text-navy-400 leading-relaxed mb-5 max-w-xs">
              Comprehensive family dental care in Old Bridge, NJ. Your comfort
              and your smile are our top priorities.
            </p>
            <div className="space-y-2">
              <a
                href="tel:7326793600"
                className="flex items-center gap-2 text-body-sm hover:text-teal-400 transition-colors"
              >
                <Phone className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                732-679-3600
              </a>
              <a
                href="mailto:info@njteamdentalcenter.com"
                className="flex items-center gap-2 text-body-sm hover:text-teal-400 transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                info@njteamdentalcenter.com
              </a>
              <div className="flex items-start gap-2 text-body-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <address className="not-italic">
                  2515 Highway 516, Second Floor
                  <br />
                  Old Bridge, NJ 08857
                </address>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-white text-body mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5" role="list">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-body-sm text-navy-400 hover:text-teal-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-white text-body mb-4">
              Services
            </h3>
            <ul className="space-y-2.5" role="list">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-body-sm text-navy-400 hover:text-teal-400 transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-heading font-semibold text-white text-body mb-4">
              Office Hours
            </h3>
            <dl className="space-y-2">
              {[
                { day: "Mon", time: "8:30 AM – 6:00 PM" },
                { day: "Tue", time: "8:30 AM – 6:00 PM" },
                { day: "Wed", time: "Closed" },
                { day: "Thu", time: "8:30 AM – 6:00 PM" },
                { day: "Fri", time: "8:30 AM – 6:00 PM" },
                { day: "Sat", time: "8:30 AM – 1:00 PM" },
                { day: "Sun", time: "Closed" },
              ].map((h) => (
                <div key={h.day} className="flex justify-between text-body-sm">
                  <dt className="text-navy-400">{h.day}</dt>
                  <dd
                    className={
                      h.time === "Closed" ? "text-navy-500" : "text-navy-300"
                    }
                  >
                    {h.time}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-800">
        <div className="container-site section-padding py-5">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-caption text-navy-500">
            <p>
              &copy; {new Date().getFullYear()} NJ Team Dental Center. All
              rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-navy-300 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-navy-300 transition-colors">
                Disclaimer
              </a>
              <a href="#" className="hover:text-navy-300 transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
