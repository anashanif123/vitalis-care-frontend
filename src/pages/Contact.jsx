import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Facebook  = ({ className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor" viewBox="0 0 24 24" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const Instagram = ({ className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>;
const Twitter   = ({ className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor" viewBox="0 0 24 24" className={className}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>;
import { Link } from 'react-router-dom';

function Badge({ children }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full mb-6">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
      <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">{children}</span>
    </div>
  );
}

const TikTokIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.3 6.3 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.17a8.16 8.16 0 004.77 1.52V7.25a4.86 4.86 0 01-1-.56z"/>
  </svg>
);

const WhatsAppIcon = ({ size = 18, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="currentColor" viewBox="0 0 24 24" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.533 5.851L.057 23.886a.5.5 0 00.608.61l6.174-1.617A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.882a9.879 9.879 0 01-5.031-1.376l-.36-.214-3.733.978.995-3.645-.235-.374A9.839 9.839 0 012.118 12C2.118 6.533 6.533 2.118 12 2.118S21.882 6.533 21.882 12 17.467 21.882 12 21.882z"/>
  </svg>
);

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Clinic',
    lines: ['Suite 206, Shayan Iconic Tower', 'Shaheed-e-Millat Road', 'Karachi 75350, Pakistan'],
    href: 'https://maps.google.com/?q=Shayan+Iconic+Tower+Shaheed-e-Millat+Road+Karachi',
    linkText: 'Open in Google Maps',
  },
  {
    icon: Phone,
    title: 'Phone',
    lines: ['021-3452-1515', '0325-722-3337'],
    href: 'tel:+922134521515',
    linkText: 'Call the clinic',
  },
  {
    icon: WhatsAppIcon,
    title: 'WhatsApp',
    lines: ['0325-722-3337'],
    href: 'https://wa.me/923257223337',
    linkText: 'Chat on WhatsApp',
  },
  {
    icon: Mail,
    title: 'Email',
    lines: [{ text: 'contact@vitaliscare.info', href: 'mailto:contact@vitaliscare.info' }],
    href: 'mailto:contact@vitaliscare.info',
    linkText: 'Send an email',
  },
  {
    icon: Clock,
    title: 'Opening Hours',
    lines: ['Mon – Thu:  10:00 AM – 1:00 PM, 2:00 PM – 6:00 PM', 'Friday:  3:00 PM – 6:00 PM', 'Saturday:  10:00 AM – 1:00 PM, 2:00 PM – 6:00 PM', 'Sunday:  Closed'],
  },
];

const social = [
  { icon: Facebook,  href: 'https://facebook.com/vitaliscare',  label: 'Facebook' },
  { icon: Instagram, href: 'https://instagram.com/vitaliscare',  label: 'Instagram' },
  { icon: Twitter,   href: 'https://twitter.com/vitaliscare',    label: 'X / Twitter' },
  { icon: TikTokIcon,href: 'https://tiktok.com/@vitaliscare',    label: 'TikTok' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const change = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setApiError('');
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to send message.');
      setSent(true);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputBase = 'w-full px-4 py-3 rounded-xl border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder:text-stone-400';

  return (
    <div>
      <Helmet>
        <title>Contact Vitalis Care | Medical Clinic Karachi</title>
        <meta name="description" content="Contact Vitalis Care medical clinic in Karachi. Located at Suite 206, Shayan Iconic Tower, Shaheed-e-Millat Road. Call 021-3452-1515 or send us a message online." />
        <meta name="keywords" content="contact vitalis care, vitalis care phone number, vitalis care karachi address, medical clinic contact karachi, book appointment karachi clinic, shaheed e millat karachi doctor" />
        <link rel="canonical" href="https://vitaliscare.info/contact" />
        <meta property="og:title" content="Contact Vitalis Care Karachi" />
        <meta property="og:description" content="Get in touch with Vitalis Care. Suite 206, Shayan Iconic Tower, Karachi. Call or message us." />
        <meta property="og:url" content="https://vitaliscare.info/contact" />
      </Helmet>

      {/* ── HERO ─── */}
      <section className="relative gradient-hero pt-28 pb-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-100/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <Badge>Get in Touch</Badge>
          <h1 className="font-serif text-4xl lg:text-5xl font-bold text-[#1c1917] leading-tight mb-4">
            We Are Here <span className="text-gradient">Whenever You Need Us</span>
          </h1>
          <p className="text-stone-500 max-w-xl mx-auto">
            Reach out with a question, referral, or enquiry. Our team responds to all messages within one business day.
          </p>
        </div>
        <div className="absolute bottom-0 inset-x-0">
          <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0,25 C480,50 960,0 1440,25 L1440,40 L0,40 Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* ── CONTACT GRID ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">

            {/* ── LEFT: contact info ─── */}
            <div className="space-y-5">
              {contactInfo.map(item => (
                <div key={item.title} className="bg-white rounded-2xl border border-stone-100 card-shadow p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                      <item.icon size={18} className="text-emerald-700" />
                    </div>
                    <div>
                      <h3 className="font-bold text-stone-800 text-sm mb-2">{item.title}</h3>
                      {item.lines.map(line =>
                        typeof line === 'string'
                          ? <p key={line} className="text-stone-500 text-sm">{line}</p>
                          : <a key={line.text} href={line.href} className="block text-stone-500 text-sm hover:text-emerald-700 transition-colors">{line.text}</a>
                      )}
                      {item.href && (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-emerald-700 hover:text-emerald-900 transition-colors">
                          {item.linkText} →
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Social */}
              <div className="bg-white rounded-2xl border border-stone-100 card-shadow p-6">
                <h3 className="font-bold text-stone-800 text-sm mb-4">Follow Vitalis Care</h3>
                <div className="grid grid-cols-2 gap-3">
                  {social.map(s => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-stone-100 text-stone-600 hover:border-emerald-200 hover:text-emerald-700 hover:bg-emerald-50 transition-all text-xs font-medium">
                      <s.icon />
                      <span>{s.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* ── RIGHT: message form / success ─── */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl border border-stone-100 card-shadow p-8 md:p-10">
                {sent ? (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-5 shadow-lg">
                      <CheckCircle2 size={28} className="text-white" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#1c1917] mb-3">Message Received</h3>
                    <p className="text-stone-500 mb-6 text-sm">
                      Thank you, <strong className="text-stone-700">{form.name}</strong>. We will get back to you on <strong>{form.email}</strong> within one business day.
                    </p>
                    <button onClick={() => { setSent(false); setForm({ name:'',email:'',phone:'',subject:'',message:'' }); }}
                      className="px-6 py-3 gradient-primary text-white font-semibold rounded-xl text-sm hover:opacity-95 transition-all">
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-serif text-xl font-bold text-[#1c1917] mb-7">Send Us a Message</h2>
                    <form onSubmit={submit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-stone-600 mb-1.5">Full Name <span className="text-rose-500">*</span></label>
                          <input name="name" value={form.name} onChange={change} required placeholder="Your name" className={inputBase} />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-stone-600 mb-1.5">Email Address <span className="text-rose-500">*</span></label>
                          <input type="email" name="email" value={form.email} onChange={change} required placeholder="you@example.com" className={inputBase} />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-stone-600 mb-1.5">Phone (optional)</label>
                          <input type="tel" name="phone" value={form.phone} onChange={change} placeholder="03XX-XXX-XXXX" className={inputBase} />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-stone-600 mb-1.5">Subject</label>
                          <select name="subject" value={form.subject} onChange={change} className={inputBase}>
                            <option value="">Select a topic…</option>
                            {['General Enquiry','Appointment Question','Corporate / B2B Enquiry','Medical Records Request','Media & Press','Other'].map(o => <option key={o}>{o}</option>)}
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-600 mb-1.5">Message <span className="text-rose-500">*</span></label>
                        <textarea name="message" value={form.message} onChange={change} required rows={5} placeholder="Write your message here…" className={`${inputBase} resize-none`} />
                      </div>
                      {apiError && (
                        <p className="text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">{apiError}</p>
                      )}
                      <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 py-4 gradient-primary text-white font-bold rounded-xl text-sm shadow-lg hover:opacity-95 transition-all disabled:opacity-70">
                        {loading ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                        {loading ? 'Sending…' : 'Send Message'}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAP PLACEHOLDER ─── */}
      <section className="pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-3xl overflow-hidden card-shadow border border-stone-100" style={{ height: '340px' }}>
            <iframe
              title="Vitalis Care Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.7!2d67.0543!3d24.8614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDUxJzQxLjAiTiA2N8KwMDMnMTUuNSJF!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
            />
          </div>
          <p className="text-xs text-stone-400 mt-3 text-center">
            Suite 206, Shayan Iconic Tower, Shaheed-e-Millat Road, Karachi 75350
          </p>
        </div>
      </section>

      {/* ── CTA ─── */}
      <section className="py-16 gradient-soft">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-serif text-2xl font-bold text-[#1c1917] mb-3">
            Ready to book? <span className="text-gradient">We make it easy.</span>
          </h2>
          <p className="text-stone-500 text-sm mb-7">
            Use our online booking form for a faster response, or call us directly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/appointment" className="flex items-center gap-2 px-7 py-3.5 gradient-primary text-white font-semibold rounded-xl text-sm shadow-md hover:opacity-95 transition-all">
              Book an appointment
            </Link>
            <a href="tel:+922134521515" className="flex items-center gap-2 px-7 py-3.5 border-2 border-stone-200 text-stone-700 font-semibold rounded-xl text-sm hover:border-emerald-300 hover:text-emerald-700 transition-all">
              <Phone size={14} /> 021-3452-1515
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
