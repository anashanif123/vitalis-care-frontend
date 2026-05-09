import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

const Facebook  = ({ className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor" viewBox="0 0 24 24" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const Instagram = ({ className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const Twitter = ({ className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor" viewBox="0 0 24 24" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const footerLinks = {
  Services: [
    { label: 'Family Medicine', path: '/services' },
    { label: 'Preventive Screening', path: '/services' },
    { label: 'Lifestyle & Stress', path: '/services' },
    { label: 'Occupational Health', path: '/services' },
  ],
  Organisation: [
    { label: 'Pre-Employment Assessments', path: '/services' },
    { label: 'Return-to-Work', path: '/services' },
    { label: 'Medical Retirement', path: '/services' },
    { label: 'Workplace Wellbeing', path: '/services' },
  ],
  Company: [
    { label: 'About Vitalis Care', path: '/about' },
    { label: 'Our Team', path: '/about' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Book Appointment', path: '/appointment' },
  ],
};

export default function Footer() {
  return (
    <footer className="gradient-dark text-white">
      {/* CTA */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-lg font-bold mb-1">Ready to take the next step in your health?</p>
            <p className="text-white/55 text-sm">Book an appointment or send us an enquiry — we respond promptly.</p>
          </div>
          <Link
            to="/appointment"
            className="flex items-center gap-2 px-6 py-3 bg-white text-emerald-800 font-semibold rounded-xl hover:bg-emerald-50 transition-colors text-sm"
          >
            Book an appointment <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <img src="/logo.png" alt="Vitalis Care" className="h-28 brightness-[10] opacity-90" />
              <div>
                <div className="text-base font-extrabold">Vitalis Care</div>
                <div className="text-[9px] uppercase tracking-widest text-white/40">Medical Services</div>
              </div>
            </Link>

            <p className="text-white/50 text-sm mb-6 max-w-xs">
              Evidence-based medical care for individuals and organisations.
            </p>

            {/* Contact */}
            <div className="space-y-3">
              <div className="flex gap-3 text-sm text-white/50">
                <MapPin size={14} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>Suite 206, Shayan Iconic Tower,<br />Shaheed-e-Millat Road,<br />Karachi 75350, Pakistan</span>
              </div>

              {/* Phone */}
              <div className="flex gap-3 text-sm">
                <Phone size={14} className="text-emerald-400" />
                <a href="tel:+922134521515" className="text-white/50 hover:text-white">
                  021-3452-1515
                </a>
              </div>

           {/* WhatsApp */}
<div className="flex gap-3 text-sm">
  {/* WhatsApp Icon */}
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="text-emerald-400"
  >
    <path d="M20.52 3.48A11.78 11.78 0 0 0 12.01 0C5.37 0 .01 5.36.01 12c0 2.11.55 4.16 1.6 5.97L0 24l6.2-1.62A11.93 11.93 0 0 0 12.01 24c6.63 0 11.99-5.36 11.99-12 0-3.2-1.25-6.21-3.48-8.52zM12 21.82c-1.82 0-3.6-.49-5.16-1.42l-.37-.22-3.68.96.98-3.59-.24-.37A9.79 9.79 0 0 1 2.2 12c0-5.41 4.4-9.8 9.8-9.8 2.62 0 5.08 1.02 6.93 2.87A9.73 9.73 0 0 1 21.8 12c0 5.4-4.4 9.82-9.8 9.82zm5.43-7.36c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.66.15-.2.3-.76.97-.93 1.17-.17.2-.35.22-.65.07-.3-.15-1.28-.47-2.43-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.9-2.2-.24-.58-.49-.5-.66-.5h-.56c-.2 0-.52.08-.8.37-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.13 3.25 5.17 4.56.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.08-.12-.27-.2-.57-.35z"/>
  </svg>

  {/* Number clickable */}
  <a
    href="https://wa.me/923257223337?text=Hello%20I%20want%20to%20book%20an%20appointment"
    target="_blank"
    rel="noopener noreferrer"
    className="text-white/50 hover:text-white"
  >
    0325-722-3337
  </a>
</div>

              {/* Email */}
              <div className="flex gap-3 text-sm">
                <Mail size={14} className="text-emerald-400" />
                <a
                  href="mailto:contact@vitaliscare.info?subject=Appointment Inquiry"
                  className="text-white/50 hover:text-white"
                >
                  contact@vitaliscare.info
                </a>
              </div>

              {/* Hours */}
              <div className="flex gap-3 text-sm text-white/50 items-start">
                <Clock size={14} className="text-emerald-400 mt-1" />
                <div>
                  <div><span className="font-semibold text-white">Mon–Thu:</span> 10:00 AM – 1:00 PM, 2:00 PM – 6:00 PM</div>
                  <div><span className="font-semibold text-white">Friday:</span> 3:00 PM – 6:00 PM</div>
                  <div><span className="font-semibold text-white">Saturday:</span> 10:00 AM – 1:00 PM, 2:00 PM – 6:00 PM</div>
                  <div><span className="font-semibold text-white">Sunday:</span> <span className="text-red-300">Closed</span></div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-white/10 flex items-center justify-center rounded-lg hover:bg-emerald-600">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs uppercase mb-4 text-white">{section}</h4>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.path} className="text-sm text-white/50 hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/30">
        © {new Date().getFullYear()} Vitalis Care. All rights reserved.
      </div>
    </footer>
  );
}
