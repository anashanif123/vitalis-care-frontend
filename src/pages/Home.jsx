import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight, Star, ChevronRight, Shield, Clock, Users, Phone,
  Award, HeartPulse, Stethoscope, Brain, Briefcase, CheckCircle2,
  Calendar, BadgeCheck, Lock, Quote,
} from 'lucide-react';
import { services, testimonials, stats, whyChooseUs } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';

/* ── Icon maps ── */
const iconMap = {
  'shield-check': Shield, lock: Lock, 'users-2': Users,
  briefcase: Briefcase, clock: Clock, award: Award,
};
const serviceIcons = {
  stethoscope: Stethoscope, 'shield-check': Shield, heart: HeartPulse,
  briefcase: Briefcase, users: Users, scale: Award, brain: Brain, 'users-2': Users,
};
const colorMap = {
  teal:    { bg: 'bg-teal-50',    icon: 'text-teal-700'    },
  emerald: { bg: 'bg-emerald-50', icon: 'text-emerald-700' },
  rose:    { bg: 'bg-rose-50',    icon: 'text-rose-600'    },
  amber:   { bg: 'bg-amber-50',   icon: 'text-amber-700'   },
  blue:    { bg: 'bg-blue-50',    icon: 'text-blue-700'    },
  violet:  { bg: 'bg-violet-50',  icon: 'text-violet-700'  },
  indigo:  { bg: 'bg-indigo-50',  icon: 'text-indigo-700'  },
};

/* ── Testimonial avatar photos ── */
const avatarMap = {
  'Sana Mirza':     'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=faces&q=80',
  'Bilal Chaudhry': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces&q=80',
  'Hira Baig':      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=faces&q=80',
  'Tariq Mahmood':  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=faces&q=80',
};

function Badge({ children }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full mb-6">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
      <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">{children}</span>
    </div>
  );
}

const heroImg  = '/doctorImage.jpg';
const aboutImg = 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&auto=format&fit=crop&q=80';

export default function Home() {
  const preview = services.slice(0, 4);

  const statsRef        = useScrollReveal();
  const audienceRef     = useScrollReveal();
  const servicesRef     = useScrollReveal();
  const whyRef          = useScrollReveal();
  const testimonialsRef = useScrollReveal();
  const ctaRef          = useScrollReveal();

  return (
    <div>
      <Helmet>
        <title>Vitalis Care | Medical Clinic Karachi — Book Your Appointment Online</title>
        <meta name="description" content="Vitalis Care Karachi — expert medical consultations, corporate health programs, and individual health checkups. Book your appointment online today." />
        <meta name="keywords" content="medical clinic karachi, doctor karachi, health checkup karachi, corporate health karachi, book doctor appointment online karachi, vitalis care karachi" />
        <link rel="canonical" href="https://vitaliscare.info/" />
        <meta property="og:title" content="Vitalis Care | Medical Clinic Karachi" />
        <meta property="og:description" content="Expert medical consultations, corporate health programs, and individual health checkups in Karachi. Book online." />
        <meta property="og:url" content="https://vitaliscare.info/" />
      </Helmet>

      {/* HERO */}
      <section className="relative gradient-hero min-h-screen flex items-center pt-20 overflow-hidden">

        {/* Ambient blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-8 right-0 w-[720px] h-[720px] bg-emerald-100/35 rounded-full blur-3xl translate-x-1/3 animate-float" style={{ animationDuration: '9s' }}></div>
          <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-amber-100/30 rounded-full blur-3xl -translate-x-1/4 animate-float" style={{ animationDuration: '11s', animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-teal-50/40 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: copy */}
            <div>
              {/* Live badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-white rounded-full card-shadow mb-8 animate-fade-in">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-green"></div>
                <span className="text-xs font-semibold text-stone-600">Now accepting new patients &amp; corporate clients</span>
              </div>

              {/* Animated headline */}
              <h1 className="font-serif text-2xl sm:text-3xl lg:text-5xl xl:text-5xl font-bold text-[#1c1917] leading-[1.08] tracking-tight mb-6">
                <span className="block animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                  Vitalis Care – Personalised 
                </span>
                <span className="block animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
                  medical care you can <span className="text-gradient">trust.</span>
                </span>
                <span className="block animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
                  
                </span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-stone-600 leading-relaxed mb-8 max-w-lg animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                Holistic, evidence-based healthcare from experienced doctors in modern settings—helping you manage illness, improve lifestyle, and cope with stress and work-related health challenges.
              </p>

              <p className="text-sm text-stone-400 leading-relaxed mb-10 max-w-md animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                Serving Karachi.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <Link
                  to="/appointment"
                  className="group flex items-center justify-center gap-2 px-8 py-4 gradient-primary text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:opacity-95 transition-all text-sm"
                >
                  <Calendar size={16} />
                  Book an appointment
                  <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  to="/services"
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-stone-700 font-semibold rounded-xl card-shadow hover:shadow-md transition-all text-sm border border-stone-100 hover:border-emerald-200"
                >
                  Explore Services <ArrowRight size={14} />
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-5 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
                {[
                  { icon: BadgeCheck, text: 'Evidence-Based Care'  },
                  { icon: Shield,     text: 'Fully Confidential'   },
                  { icon: Award,      text: 'Clinically Accredited' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-sm text-stone-500">
                    <Icon size={15} className="text-emerald-600" />
                    <span className="font-medium">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: image */}
            <div className="relative mt-10 lg:mt-0 lg:block">
              <div className="relative z-20">
                <div className="absolute inset-0 bg-emerald-200/30 rounded-3xl blur-2xl scale-105"></div>
               <div className="relative rounded-3xl overflow-hidden elevated-shadow animate-float" style={{ height: '450px', animationDuration: '7s' }}>
  <img 
    src={heroImg} 
    alt="Medical consultation" 
   className="w-full h-full object-cover object-center"
  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f1a]/65 via-[#0b1f1a]/10 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 border border-white/60">
                      <p className="text-sm font-semibold text-stone-800 mb-0.5">Holistic. Human. Evidence-Based.</p>
                      <p className="text-xs text-stone-500">Medical care that treats the whole person, not just the condition.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating stat badges */}
              {/* <div className="absolute top-10 -left-8 z-30 bg-white rounded-2xl px-4 py-3 elevated-shadow border border-stone-100 animate-fade-in-up delay-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <CheckCircle2 size={19} className="text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-[11px] text-stone-400">Client Satisfaction</p>
                    <p className="font-bold text-stone-800 text-lg">97%</p>
                  </div>
                </div>
              </div> */}
{/* 
              <div className="absolute bottom-28 -left-10 z-30 bg-white rounded-2xl px-4 py-3 elevated-shadow border border-stone-100 animate-fade-in-up delay-400">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                    <Briefcase size={18} className="text-amber-700" />
                  </div>
                  <div>
                    <p className="text-[11px] text-stone-400">Corporate Partners</p>
                    <p className="font-bold text-stone-800 text-lg">50+</p>
                  </div>
                </div>
              </div> */}

              {/* <div className="absolute top-1/2 -right-6 z-30 bg-white rounded-2xl px-4 py-3 elevated-shadow border border-stone-100 -translate-y-4 animate-fade-in-up delay-500">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
                    <Users size={17} className="text-teal-700" />
                  </div>
                  <div>
                    <p className="text-[11px] text-stone-400">Patients Served</p>
                    <p className="font-bold text-stone-800 text-lg">8,000+</p>
                  </div>
                </div>
              </div> */}
            </div>

          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 inset-x-0">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,60 L0,60 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* STATS */}
      <section ref={statsRef} className="py-16 bg-white reveal">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((s, i) => (
              <div key={i} className="relative text-center p-6 rounded-2xl border border-stone-100 card-shadow hover:card-shadow-hover transition-all duration-300 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/0 to-emerald-50/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                <div className="relative z-10">
                  <div className="text-4xl font-extrabold text-gradient mb-1">{s.value}</div>
                  <div className="text-sm text-stone-500 font-medium">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TWO AUDIENCES */}
      <section ref={audienceRef} className="py-24 gradient-soft reveal">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge>Who We Serve</Badge>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#1c1917] mb-4">
              Personalised Care for Individuals.<br />
              <span className="text-gradient">Trusted Health for Businesses.</span>
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto">
              Whether you are seeking personal medical care or workplace health solutions, Vitalis Care is your partner in long-term wellbeing.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Individual */}
            <div className="bg-white rounded-3xl overflow-hidden card-shadow border border-stone-100 group hover:-translate-y-2 hover:card-shadow-hover transition-all duration-300">
              <div className="h-56 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700&auto=format&fit=crop&q=80" alt="Individual care" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/70 to-transparent"></div>
                <div className="absolute bottom-4 left-5">
                  <span className="px-3 py-1 bg-emerald-500 text-white text-xs font-bold rounded-full">For Individuals</span>
                </div>
              </div>
              <div className="p-7">
                <h3 className="font-serif text-xl font-bold text-[#1c1917] mb-3">Personalised Medical Care</h3>
                <p className="text-stone-500 text-sm leading-relaxed mb-5">
                  Holistic family medicine, preventive screening, and lifestyle &amp; stress management — tailored to you and your family's specific needs.
                </p>
                <div className="space-y-2 mb-6">
                  {['Family Medicine', 'Preventive Screening', 'Lifestyle & Stress Management'].map(s => (
                    <div key={s} className="flex items-center gap-2 text-sm text-stone-600">
                      <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0" /><span>{s}</span>
                    </div>
                  ))}
                </div>
                <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-900 transition-colors group/link">
                  View individual services <ArrowRight size={14} className="group-hover/link:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
            {/* Business */}
            <div className="bg-white rounded-3xl overflow-hidden card-shadow border border-stone-100 group hover:-translate-y-2 hover:card-shadow-hover transition-all duration-300">
              <div className="h-56 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&auto=format&fit=crop&q=80" alt="Occupational health" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/70 to-transparent"></div>
                <div className="absolute bottom-4 left-5">
                  <span className="px-3 py-1 bg-amber-500 text-white text-xs font-bold rounded-full">For Organisations</span>
                </div>
              </div>
              <div className="p-7">
                <h3 className="font-serif text-xl font-bold text-[#1c1917] mb-3">Occupational Health Services</h3>
                <p className="text-stone-500 text-sm leading-relaxed mb-5">
                  Clinically robust and business-aligned occupational health — from pre-employment assessments to workplace wellbeing programmes.
                </p>
                <div className="space-y-2 mb-6">
                  {['Pre-Employment Assessments', 'Return-to-Work Support', 'Workplace Wellbeing'].map(s => (
                    <div key={s} className="flex items-center gap-2 text-sm text-stone-600">
                      <CheckCircle2 size={15} className="text-amber-600 flex-shrink-0" /><span>{s}</span>
                    </div>
                  ))}
                </div>
                <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-900 transition-colors group/link">
                  View occupational services <ArrowRight size={14} className="group-hover/link:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section ref={servicesRef} className="py-24 bg-white reveal">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge>Our Services</Badge>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#1c1917] mb-4">
              Comprehensive Care, <span className="text-gradient">Every Specialty</span>
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto">
              From family medicine to complex occupational health assessments — our integrated team covers the full spectrum of your health needs.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {preview.map(sv => {
              const c    = colorMap[sv.color] || colorMap.teal;
              const Icon = serviceIcons[sv.icon] || Stethoscope;
              return (
                <div key={sv.id} className="relative bg-white rounded-2xl p-6 border border-stone-100 card-shadow group card-lift overflow-hidden">
                  <div className={`absolute inset-0 ${c.bg} opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-2xl`}></div>
                  <div className="relative z-10">
                    <div className={`w-11 h-11 rounded-xl ${c.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={20} className={c.icon} />
                    </div>
                    <div className="inline-block px-2.5 py-0.5 bg-stone-100 text-stone-500 text-[10px] font-semibold rounded-full mb-3 uppercase tracking-wide">{sv.category}</div>
                    <h3 className="font-bold text-[#1c1917] mb-2 text-[15px]">{sv.title}</h3>
                    <p className="text-stone-500 text-sm leading-relaxed line-clamp-3">{sv.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-emerald-700 text-emerald-700 font-semibold rounded-xl hover:bg-emerald-700 hover:text-white transition-all text-sm">
              View All Services <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY VITALIS CARE */}
      <section ref={whyRef} className="py-24 gradient-section reveal">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden card-shadow" style={{ height: '460px' }}>
                <img src={aboutImg} alt="Doctor consulting" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 to-transparent"></div>
              </div>
              <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl p-5 card-shadow max-w-[230px] border border-stone-100">
                <div className="flex items-start gap-0.5 mb-2">
                  {[1,2,3,4,5].map(i => <Star key={i} size={13} className="fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-xs text-stone-600 italic leading-relaxed">"Genuinely the most professional medical service I have experienced."</p>
                <div className="flex items-center gap-2 mt-3">
                  <img
                    src={avatarMap['Bilal Chaudhry']}
                    alt="Bilal C."
                    className="w-7 h-7 rounded-full object-cover ring-2 ring-emerald-100"
                    onError={e => { e.currentTarget.style.display = 'none'; }}
                  />
                  <p className="text-[11px] text-stone-400 font-medium">Bilal C., HR Director</p>
                </div>
              </div>
            </div>
            <div>
              <Badge>Our Approach</Badge>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#1c1917] mb-5">
                Healthcare Built on<br /><span className="text-gradient">Trust and Integrity</span>
              </h2>
              <p className="text-stone-500 mb-8 leading-relaxed">
                Our philosophy is rooted in preventive medicine, holistic care, and functional wellbeing — recognising that physical health, mental resilience, lifestyle, and work environment are deeply interconnected.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {whyChooseUs.map((item, i) => {
                  const Icon = iconMap[item.icon] || Shield;
                  return (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl hover:bg-white transition-all group border border-transparent hover:border-stone-100 hover:card-shadow">
                      <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-100 transition-colors">
                        <Icon size={16} className="text-emerald-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-stone-800 text-sm mb-0.5">{item.title}</h4>
                        <p className="text-xs text-stone-500 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
       {/* <section ref={testimonialsRef} className="py-24 bg-white reveal">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge>What Our Clients Say</Badge>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#1c1917] mb-4">
              Trusted by Patients and <span className="text-gradient">Organisations Alike</span>
            </h2>
            <p className="text-stone-500 max-w-lg mx-auto text-sm">
              Real experiences from the individuals and businesses who trust Vitalis Care with their health.
            </p>
          </div> */}
          {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map(t => (
              <div key={t.id} className="relative bg-white rounded-2xl p-6 border border-stone-100 card-shadow group card-lift flex flex-col overflow-hidden"> */}
                {/* Decorative large quote mark */}
                {/* <div className="absolute -top-2 right-4 font-serif text-[7rem] leading-none text-emerald-100 select-none pointer-events-none">"</div> */}
                {/* Stars */}
                {/* <div className="flex items-center gap-0.5 mb-4 relative z-10">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div> */}
                {/* Quote text */}
                {/* <p className="text-sm text-stone-600 leading-relaxed mb-5 italic relative z-10 flex-1">"{t.text}"</p> */}
                {/* Author with avatar */}
                {/* <div className="flex items-center gap-3 pt-4 border-t border-stone-100 relative z-10">
                  <img
                    src={avatarMap[t.name]}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-emerald-100 flex-shrink-0"
                    onError={e => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div>
                    <p className="font-semibold text-stone-800 text-sm">{t.name}</p>
                    <p className="text-xs text-stone-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>  */}

      {/* CTA */}
      <section ref={ctaRef} className="py-24 gradient-soft reveal">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="gradient-dark rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 rounded-full -translate-y-1/3 translate-x-1/3 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-amber-500/8 rounded-full translate-y-1/3 -translate-x-1/3 blur-2xl"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6 border border-white/10">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                <span className="text-xs text-white/80 font-medium">Accepting new patients and corporate clients</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
                Your Health Is Worth<br />Taking Seriously
              </h2>
              <p className="text-white/60 mb-10 max-w-xl mx-auto">
                Book an appointment with our experienced medical team. We will listen, assess, and guide you — whether you are an individual or an organisation.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/appointment" className="flex items-center gap-2 px-9 py-4 bg-white text-emerald-800 font-bold rounded-xl hover:bg-emerald-50 transition-colors text-sm shadow-lg">
                  <Calendar size={16} /> Book an appointment
                </Link>
                <a href="tel:+922134521515" className="flex items-center gap-2 px-9 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/15 text-sm">
                  <Phone size={15} /> 021-3452-1515
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
