import { useState } from 'react';
import {
  Phone, Mail, MapPin, Clock, CheckCircle2,
  Heart, Building2,
} from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { serviceOptions, timeSlots } from '../data';

/* ── Valid slots per day ── */
const fridaySlots = timeSlots.filter(t => {
  const hour = parseInt(t.split(':')[0]);
  const isPM  = t.includes('PM') && hour !== 12;
  const hour24 = isPM ? hour + 12 : (t.includes('PM') && hour === 12 ? 12 : hour);
  return hour24 >= 15;
});

/* ── Shared badge ── */
function Badge({ children }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full mb-6">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
      <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">{children}</span>
    </div>
  );
}

/* ── Initial form state ── */
const initForm = {
  type: 'individual',
  fullName: '', sex: '', dob: '', age: '', phone: '', email: '',
  service: '', date: '', time: '', notes: '',
  // Corporate-only fields
  companyName: '', supervisorName: '', supervisorPhone: '', supervisorEmail: '',
};

/* ══════════════════════════════════════════════════════════ */
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Appointment() {
  const [form, setForm]           = useState(initForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [apiError, setApiError]   = useState('');
  const [dateError, setDateError]  = useState('');

  // SEO injected inside render below

  const change = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const today = new Date().toISOString().split('T')[0];

  /* ── Date change — block Sundays ── */
  const changeDate = e => {
    const val = e.target.value;
    if (val) {
      const day = new Date(val + 'T00:00:00').getDay(); // 0 = Sunday
      if (day === 0) {
        setDateError('We are closed on Sundays. Please select another day.');
        setForm(p => ({ ...p, date: '', time: '' }));
        return;
      }
    }
    setDateError('');
    // If day changes, reset time to avoid invalid slot
    setForm(p => ({ ...p, date: val, time: '' }));
  };

  /* ── Available time slots based on selected day ── */
  const selectedDay = form.date ? new Date(form.date + 'T00:00:00').getDay() : null;
  const availableSlots = selectedDay === 5 ? fridaySlots : timeSlots;

  /* ── Validation — same required fields for both types ── */
  const isValid =
    form.fullName.trim() &&
    form.sex &&
    (form.dob || form.age) &&
    /^03\d{9}$/.test(form.phone) &&
    form.service;

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setApiError('');
    try {
      const res = await fetch(`${API_URL}/api/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setApiError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /* ── Input base styles ── */
  const inputBase =
    'w-full px-4 py-3.5 rounded-xl border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder:text-stone-400 hover:border-stone-300';

  /* ────────────────────────────────────────────────────────
     SUCCESS SCREEN
  ──────────────────────────────────────────────────────── */
  if (submitted) {
    return (
      <>
        <Helmet>
          <title>Appointment Confirmed | Vitalis Care Karachi</title>
        </Helmet>
        <div className="min-h-screen gradient-hero flex items-center justify-center pt-20 pb-20">
          <div className="max-w-lg mx-auto px-6 text-center">
            <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-7 shadow-lg animate-scale-in">
              <CheckCircle2 size={36} className="text-white" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-[#1c1917] mb-4 animate-fade-in-up">
              Booking Submitted!
            </h2>
            <p className="text-stone-500 mb-3 animate-fade-in-up delay-100">
              Thank you, <strong className="text-stone-700">{form.fullName}</strong>. We have received your consultation request.
            </p>
            <p className="text-stone-500 text-sm mb-8 animate-fade-in-up delay-200">
              Our team will contact you on{' '}
              <strong>{form.phone || form.email}</strong> within one business day to confirm your appointment.
            </p>

            {/* Summary card */}
            <div className="bg-white rounded-2xl p-6 card-shadow border border-stone-100 text-left mb-7 animate-fade-in-up delay-300">
              <h3 className="font-bold text-stone-800 mb-4 text-sm">Your Booking Summary</h3>
              {[
                ['Type',    form.type === 'individual' ? 'Individual / Family' : 'Corporate / Organisation'],
                ['Name',    form.fullName],
                ['Service', form.service || '—'],
                ['Date',    form.date    || '—'],
                ['Time',    form.time    || '—'],
                ...(form.type === 'corporate' && form.companyName
                  ? [['Company', form.companyName]]
                  : []),
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2.5 border-b border-stone-50 last:border-0 text-sm">
                  <span className="text-stone-400">{k}</span>
                  <span className="text-stone-700 font-semibold">{v}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => { setSubmitted(false); setForm(initForm); }}
              className="inline-flex items-center gap-2 px-6 py-3 gradient-primary text-white font-semibold rounded-xl text-sm hover:opacity-95 transition-all animate-fade-in-up delay-400"
            >
              Make Another Booking
            </button>
          </div>
        </div>
      </>
    );
  }

  /* ────────────────────────────────────────────────────────
     SHARED FIELDS COMPONENT
  ──────────────────────────────────────────────────────── */
  const SharedFields = () => (
    <div className="space-y-4">
      {/* Name + Sex */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-stone-600 mb-1.5">
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input
            name="fullName" value={form.fullName} onChange={change}
            required placeholder="Your Full Name"
            className={inputBase}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-stone-600 mb-1.5">
            Sex <span className="text-rose-500">*</span>
          </label>
          <select name="sex" value={form.sex} onChange={change} required className={inputBase}>
            <option value="">Select...</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {/* DOB + Phone */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-stone-600 mb-1.5">
            Age or Date of Birth <span className="text-rose-500">*</span>
          </label>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <input
                type="date" name="dob" value={form.dob} onChange={change}
                max={today}
                placeholder="Date of Birth"
                className={inputBase}
              />
              <p className="text-xs text-stone-400 mt-1">Date of Birth</p>
            </div>
            <div>
              <input
                type="number" name="age" value={form.age} onChange={change}
                placeholder="Enter age" 
                min="1" max="150"
                className={inputBase}
              />
              <p className="text-xs text-stone-400 mt-1">Or Age</p>
            </div>
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-stone-600 mb-1.5">
            Mobile Number <span className="text-rose-500">*</span>
          </label>
          <input
            type="tel" name="phone" value={form.phone} onChange={change}
            required placeholder="03XXXXXXXXX"
            pattern="^03\d{9}$"
            title="Please enter a valid Pakistani mobile number starting with 03"
            className={inputBase}
          />
        </div>
      </div>

      {/* Email (optional) */}
      <div>
        <label className="block text-xs font-semibold text-stone-600 mb-1.5">
          Email Address <span className="text-stone-400 font-normal">(optional)</span>
        </label>
        <input
          type="email" name="email" value={form.email} onChange={change}
          placeholder="you@example.com"
          className={inputBase}
        />
      </div>

      {/* Service */}
      <div>
        <label className="block text-xs font-semibold text-stone-600 mb-1.5">
          Service Required <span className="text-rose-500">*</span>
        </label>
        <select name="service" value={form.service} onChange={change} required className={inputBase}>
          <option value="">Select a service…</option>
          {serviceOptions.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Preferred Date + Time */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-stone-600 mb-1.5">Preferred Date</label>
          <input
            type="date" name="date" value={form.date} onChange={changeDate}
            min={today}
            className={`${inputBase} ${dateError ? 'border-rose-400 focus:ring-rose-400' : ''}`}
          />
          {dateError && <p className="text-xs text-rose-500 mt-1">{dateError}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-stone-600 mb-1.5">Preferred Time</label>
          <select name="time" value={form.time} onChange={change} className={inputBase}>
            <option value="">Select a time…</option>
            {availableSlots.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      {/* Notes */}
      {/* <div>
        <label className="block text-xs font-semibold text-stone-600 mb-1.5">Additional Notes</label>
        <textarea
          name="notes" value={form.notes} onChange={change}
          rows={3}
          placeholder="Briefly describe your concern or any relevant information…"
          className={`${inputBase} resize-none`}
        />
      </div> */}
    </div>
  );

  /* ────────────────────────────────────────────────────────
     MAIN PAGE
  ──────────────────────────────────────────────────────── */
  return (
    <div>
      <Helmet>
        <title>Book an Appointment | Vitalis Care Karachi</title>
        <meta name="description" content="Book a medical appointment online at Vitalis Care, Karachi. Individual consultations, corporate health assessments, and specialist visits available. Easy online booking." />
        <meta name="keywords" content="book appointment karachi, online doctor appointment karachi, medical appointment karachi, book health checkup karachi, vitalis care appointment, corporate health appointment karachi" />
        <link rel="canonical" href="https://vitaliscare.info/appointment" />
        <meta property="og:title" content="Book an Appointment | Vitalis Care Karachi" />
        <meta property="og:description" content="Book your medical appointment online at Vitalis Care, Karachi. Individual and corporate bookings available." />
        <meta property="og:url" content="https://vitaliscare.info/appointment" />
      </Helmet>

      {/* ── HERO ── */}
      <section className="relative gradient-hero pt-28 pb-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-100/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <Badge>Book an appointment</Badge>
          <h1 className="font-serif text-4xl lg:text-5xl font-bold text-[#1c1917] leading-tight mb-4">
            Your Care Starts with <span className="text-gradient">One Appointment</span>
          </h1>
          <p className="text-stone-500 max-w-xl mx-auto">
            Complete the short form below and our team will confirm your booking within one business day.
          </p>
        </div>
        <div className="absolute bottom-0 inset-x-0">
          <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0,25 C480,50 960,0 1440,25 L1440,40 L0,40 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── BODY ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">

            {/* ══ FORM CARD ══ */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl border border-stone-100 card-shadow p-8 md:p-10">

                {/* Type selector */}
                <h2 className="font-serif text-2xl font-bold text-[#1c1917] mb-2">
                  Who is this appointment for?
                </h2>
                <p className="text-stone-400 text-sm mb-6">
                  Select the type of consultation that best fits your needs.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {[
                    {
                      val:   'individual',
                      icon:  Heart,
                      label: 'Individual / Family',
                      desc:  'Personal medical care, family medicine, preventive health, and lifestyle management.',
                      color: 'emerald',
                    },
                    {
                      val:   'corporate',
                      icon:  Building2,
                      label: 'Corporate / Organisation',
                      desc:  'Occupational health services, pre-employment assessments, and workplace wellbeing programmes.',
                      color: 'amber',
                    },
                  ].map(opt => {
                    const Icon = opt.icon;
                    const sel  = form.type === opt.val;
                    const ring = opt.color === 'emerald'
                      ? 'border-emerald-500 bg-emerald-50/50'
                      : 'border-amber-500 bg-amber-50/50';
                    const idle  = 'border-stone-200 hover:border-stone-300 bg-white hover:bg-stone-50';
                    const iconC = opt.color === 'emerald'
                      ? 'text-emerald-600 bg-emerald-100'
                      : 'text-amber-700 bg-amber-100';
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => {
                          setForm(p => ({ ...initForm, type: opt.val }));
                        }}
                        className={`relative w-full text-left p-6 rounded-2xl border-2 transition-all duration-200 ${sel ? ring : idle}`}
                      >
                        {sel && (
                          <div className={`absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center ${opt.color === 'emerald' ? 'bg-emerald-500' : 'bg-amber-500'}`}>
                            <CheckCircle2 size={12} className="text-white" />
                          </div>
                        )}
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${iconC}`}>
                          <Icon size={22} />
                        </div>
                        <h3 className="font-bold text-stone-800 mb-2">{opt.label}</h3>
                        <p className="text-xs text-stone-500 leading-relaxed">{opt.desc}</p>
                      </button>
                    );
                  })}
                </div>

                {/* ══ INDIVIDUAL FORM ══ */}
                {form.type === 'individual' && (
                  <form key="individual" onSubmit={submit} className="animate-fade-in-up">
                    <div className="border-t border-stone-100 pt-6">
                      <h3 className="font-semibold text-stone-700 text-sm mb-5">Your Details</h3>
                      <SharedFields />
                    </div>

                    {apiError && (
                      <p className="text-rose-600 text-xs mt-4 p-3 bg-rose-50 rounded-xl border border-rose-100">{apiError}</p>
                    )}

                    <button
                      type="submit"
                      disabled={!isValid || loading}
                      className="w-full flex items-center justify-center gap-2 py-4 gradient-primary text-white font-bold rounded-xl text-sm shadow-lg hover:opacity-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed mt-5"
                    >
                      {loading ? 'Submitting…' : <><CheckCircle2 size={16} /> Submit Your Request</>}
                    </button>
                  </form>
                )}

                {/* ══ CORPORATE FORM ══ */}
                {form.type === 'corporate' && (
                  <form key="corporate" onSubmit={submit} className="animate-fade-in-up">
                    <div className="border-t border-stone-100 pt-6">
                      <h3 className="font-semibold text-stone-700 text-sm mb-5">Employee Details</h3>
                      <SharedFields />

                      {/* Corporate-only section */}
                      <div className="mt-6 pt-6 border-t border-stone-100">
                        {/* <h3 className="font-semibold text-stone-700 text-sm mb-1">
                          Employer / Referral Details
                        </h3>
                        <p className="text-xs text-stone-400 mb-5">Optional — provide if referred by your employer.</p> */}

                        <div className="space-y-4">
                          {/* Company name */}
                          <div>
                            <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                              Employer / Company Name
                            </label>
                            <input
                              name="companyName" value={form.companyName} onChange={change}
                              placeholder="Company or organisation name"
                              className={inputBase}
                            />
                          </div>

                          {/* Supervisor name + phone */}
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                                Supervisor's Name
                              </label>
                              <input
                                name="supervisorName" value={form.supervisorName} onChange={change}
                                placeholder="Supervisor's full name"
                                className={inputBase}
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                                Supervisor's Contact Number
                              </label>
                              <input
                                type="tel" name="supervisorPhone" value={form.supervisorPhone} onChange={change}
                                placeholder="03XXXXXXXXX"
                                className={inputBase}
                              />
                            </div>
                          </div>

                          {/* Supervisor email */}
                          <div>
                            <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                              Supervisor's Email Address
                            </label>
                            <input
                              type="email" name="supervisorEmail" value={form.supervisorEmail} onChange={change}
                              placeholder="supervisor@company.com"
                              className={inputBase}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {apiError && (
                      <p className="text-rose-600 text-xs mt-4 p-3 bg-rose-50 rounded-xl border border-rose-100">{apiError}</p>
                    )}

                    <button
                      type="submit"
                      disabled={!isValid || loading}
                      className="w-full flex items-center justify-center gap-2 py-4 gradient-primary text-white font-bold rounded-xl text-sm shadow-lg hover:opacity-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed mt-5"
                    >
                      {loading ? 'Submitting…' : <><CheckCircle2 size={16} /> Submit Your Request</>}
                    </button>
                  </form>
                )}

              </div>
            </div>

            {/* ══ SIDEBAR ══ */}
            <div className="space-y-5">

              {/* Contact info */}
              <div className="bg-white rounded-3xl border border-stone-100 card-shadow p-7">
                <h3 className="font-bold text-stone-800 mb-5">Contact Information</h3>
                <div className="space-y-4">
                  {[
                    { icon: MapPin, text: 'Suite 206, Shayan Iconic Tower, Shaheed-e-Millat Road, Karachi 75350, Pakistan' },
                    { icon: Phone,  text: '+92 21 3452 1515\n+92 325 722 3337' },
                    { icon: Mail,   text: 'contact@vitaliscare.info' },
                    { icon: Clock,  text: 'Mon–Thu: 10:00 AM – 1:00 PM, 2:00 PM – 6:00 PM\nFriday: 3:00 PM – 6:00 PM\nSaturday: 10:00 AM – 1:00 PM, 2:00 PM – 6:00 PM\nSunday: Closed' },
                  ].map(({ icon: Icon, text }, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0">
                        <Icon size={15} className="text-emerald-700" />
                      </div>
                      <p className="text-sm text-stone-600 whitespace-pre-line leading-relaxed">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* What to expect */}
              <div className="bg-white rounded-3xl border border-stone-100 card-shadow p-7">
                <h3 className="font-bold text-stone-800 mb-4">What to Expect</h3>
                <div className="space-y-4">
                  {[
                    { n: '01', t: 'Submit your request',  d: 'Fill in the form. We confirm within one business day.' },
                    { n: '02', t: 'Confirmation call',    d: 'A team member will call to confirm time and any prep.' },
                    { n: '03', t: 'Your consultation',    d: 'Arrive and meet your clinician for a thorough session.' },
                    { n: '04', t: 'Ongoing support',      d: 'Receive your plan and follow-up care as needed.' },
                  ].map(s => (
                    <div key={s.n} className="flex gap-3">
                      <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-extrabold flex items-center justify-center flex-shrink-0">
                        {s.n}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-stone-800 mb-0.5">{s.t}</p>
                        <p className="text-xs text-stone-500">{s.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Corporate note */}
              <div className="gradient-primary rounded-3xl p-6 text-white">
                <h3 className="font-bold mb-2">Corporate Enquiries</h3>
                <p className="text-white/80 text-xs leading-relaxed mb-4">
                  Need occupational health services for your organisation? Chat with us directly for a bespoke proposal.
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href="https://wa.me/03257223337"
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-semibold bg-white/20 hover:bg-white/30 transition-colors px-4 py-2.5 rounded-xl"
                  >
                    <Phone size={13} /> WhatsApp: 0325 722 3337
                  </a>
                  <a
                    href="mailto:contact@vitaliscare.info"
                    className="flex items-center gap-2 text-xs font-semibold bg-white/20 hover:bg-white/30 transition-colors px-4 py-2.5 rounded-xl"
                  >
                    <Mail size={13} /> contact@vitaliscare.info
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}