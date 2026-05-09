import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, CheckCircle2, Stethoscope, Shield, HeartPulse, Briefcase, Users, Award, Brain, ChevronRight } from 'lucide-react';
import { services } from '../data';

function Badge({ children }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full mb-6">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
      <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">{children}</span>
    </div>
  );
}

const serviceIcons = {
  stethoscope: Stethoscope, 'shield-check': Shield, heart: HeartPulse,
  briefcase: Briefcase, users: Users, scale: Award, brain: Brain, 'users-2': Users,
};

const colorMap = {
  teal:    { bg: 'bg-teal-50',    icon: 'text-teal-700',    bar: 'bg-teal-500',    tag: 'bg-teal-100 text-teal-700',    border: 'border-teal-100'    },
  emerald: { bg: 'bg-emerald-50', icon: 'text-emerald-700', bar: 'bg-emerald-500', tag: 'bg-emerald-100 text-emerald-700', border: 'border-emerald-100' },
  rose:    { bg: 'bg-rose-50',    icon: 'text-rose-600',    bar: 'bg-rose-500',    tag: 'bg-rose-100 text-rose-700',    border: 'border-rose-100'    },
  amber:   { bg: 'bg-amber-50',   icon: 'text-amber-700',   bar: 'bg-amber-500',   tag: 'bg-amber-100 text-amber-700',  border: 'border-amber-100'   },
  blue:    { bg: 'bg-blue-50',    icon: 'text-blue-700',    bar: 'bg-blue-500',    tag: 'bg-blue-100 text-blue-700',    border: 'border-blue-100'    },
  violet:  { bg: 'bg-violet-50',  icon: 'text-violet-700',  bar: 'bg-violet-500',  tag: 'bg-violet-100 text-violet-700', border: 'border-violet-100' },
  indigo:  { bg: 'bg-indigo-50',  icon: 'text-indigo-700',  bar: 'bg-indigo-500',  tag: 'bg-indigo-100 text-indigo-700', border: 'border-indigo-100' },
};

export default function Services() {
  const [active, setActive] = useState('all');
  const individual    = services.filter(s => s.category === 'Individual');
  const occupational  = services.filter(s => s.category === 'Occupational');
  const displayed     = active === 'individual' ? individual : active === 'occupational' ? occupational : services;

  return (
    <div>
      <Helmet>
        <title>Our Services | Vitalis Care Karachi — Health Checkups & Corporate Wellness</title>
        <meta name="description" content="Explore Vitalis Care's full range of medical services in Karachi: general health checkups, occupational health assessments, corporate wellness programs, mental health, and specialist consultations." />
        <meta name="keywords" content="medical services karachi, health checkup karachi, corporate wellness karachi, occupational health karachi, mental health clinic karachi, specialist consultation karachi, pre-employment medical karachi, vitalis care services" />
        <link rel="canonical" href="https://vitaliscare.info/services" />
        <meta property="og:title" content="Medical Services | Vitalis Care Karachi" />
        <meta property="og:description" content="Full range of individual and corporate medical services in Karachi. Book online at Vitalis Care." />
        <meta property="og:url" content="https://vitaliscare.info/services" />
      </Helmet>

      {/* ── HERO ─── */}
      <section className="relative gradient-hero pt-28 pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-100/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <Badge>Our Services</Badge>
          <h1 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1c1917] leading-tight mb-6">
            Integrated Health Services<br />
            <span className="text-gradient">for Every Need</span>
          </h1>
          <p className="text-lg text-stone-500 max-w-2xl mx-auto leading-relaxed">
            From personal family medicine to comprehensive occupational health programmes — Vitalis Care delivers expert, evidence-based care for individuals and organisations across Karachi.
          </p>
        </div>
        <div className="absolute bottom-0 inset-x-0">
          <svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0,30 C480,60 960,0 1440,30 L1440,50 L0,50 Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* ── FILTER TABS ─── */}
      <section className="py-12 bg-white border-b border-stone-100 sticky top-16 z-30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex gap-2 bg-stone-100 rounded-xl p-1.5">
            {[
              { key: 'all',          label: 'All Services' },
              { key: 'individual',   label: 'Individual' },
              { key: 'occupational', label: 'Occupational Health' },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActive(tab.key)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                  active === tab.key
                    ? 'bg-white text-emerald-700 card-shadow'
                    : 'text-stone-500 hover:text-stone-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <Link to="/appointment" className="flex items-center gap-2 px-5 py-2.5 gradient-primary text-white text-sm font-semibold rounded-xl hover:opacity-95 transition-all">
            Book an appointment <ChevronRight size={14} />
          </Link>
        </div>
      </section>

      {/* ── INDIVIDUAL SERVICES ─── */}
      {(active === 'all' || active === 'individual') && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {active === 'all' && (
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <HeartPulse size={16} className="text-emerald-700" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[#1c1917]">Individual Medical Services</h2>
                </div>
                <p className="text-stone-500 max-w-xl pl-11">Personalised healthcare for individuals and families — compassionate, thorough, and evidence-based.</p>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {individual.map(sv => {
                const c = colorMap[sv.color] || colorMap.teal;
                const Icon = serviceIcons[sv.icon] || Stethoscope;
                return (
                  <div key={sv.id} className={`bg-white rounded-2xl border ${c.border} card-shadow hover:-translate-y-1 hover:card-shadow-hover transition-all duration-300 overflow-hidden`}>
                    <div className={`h-1.5 w-full ${c.bar}`}></div>
                    <div className="p-7">
                      <div className={`w-12 h-12 rounded-xl ${c.bg} flex items-center justify-center mb-5`}>
                        <Icon size={22} className={c.icon} />
                      </div>
                      <span className={`inline-block px-2.5 py-1 text-[10px] font-semibold rounded-full mb-3 ${c.tag}`}>{sv.category}</span>
                      <h3 className="font-bold text-[#1c1917] text-lg mb-1">{sv.title}</h3>
                      <p className="text-emerald-700 text-xs font-medium italic mb-3">{sv.tagline}</p>
                      <p className="text-stone-500 text-sm leading-relaxed mb-5">{sv.description}</p>
                      <div className="space-y-2 pt-4 border-t border-stone-50">
                        {sv.features.map(f => (
                          <div key={f} className="flex items-start gap-2 text-sm text-stone-600">
                            <CheckCircle2 size={14} className={`${c.icon} flex-shrink-0 mt-0.5`} />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── OCCUPATIONAL HEALTH SERVICES ─── */}
      {(active === 'all' || active === 'occupational') && (
        <section className={`py-20 ${active === 'all' ? 'gradient-soft' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {active === 'all' && (
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Briefcase size={16} className="text-amber-700" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[#1c1917]">Occupational Health Services</h2>
                </div>
                <p className="text-stone-500 max-w-xl pl-11">Specialist occupational health solutions — clinically robust, employer-focused, and delivered with independence and integrity.</p>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
              {occupational.map(sv => {
                const c = colorMap[sv.color] || colorMap.amber;
                const Icon = serviceIcons[sv.icon] || Briefcase;
                return (
                  <div key={sv.id} className={`bg-white rounded-2xl border ${c.border} card-shadow hover:-translate-y-1 hover:card-shadow-hover transition-all duration-300 overflow-hidden`}>
                    <div className={`h-1.5 w-full ${c.bar}`}></div>
                    <div className="p-6">
                      <div className={`w-11 h-11 rounded-xl ${c.bg} flex items-center justify-center mb-4`}>
                        <Icon size={19} className={c.icon} />
                      </div>
                      <span className={`inline-block px-2.5 py-0.5 text-[10px] font-semibold rounded-full mb-3 ${c.tag}`}>{sv.category}</span>
                      <h3 className="font-bold text-[#1c1917] mb-1">{sv.title}</h3>
                      <p className={`text-xs font-medium italic mb-3 ${c.icon}`}>{sv.tagline}</p>
                      <p className="text-stone-500 text-sm leading-relaxed mb-4">{sv.description}</p>
                      <div className="space-y-1.5 pt-3 border-t border-stone-50">
                        {sv.features.slice(0, 4).map(f => (
                          <div key={f} className="flex items-start gap-1.5 text-xs text-stone-600">
                            <CheckCircle2 size={12} className={`${c.icon} flex-shrink-0 mt-0.5`} />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="gradient-dark rounded-3xl p-10 md:p-14 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-56 h-56 bg-emerald-500/10 rounded-full -translate-y-1/3 translate-x-1/3 blur-2xl"></div>
            <div className="relative z-10">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-3">
                Not sure which service you need?
              </h2>
              <p className="text-white/60 text-sm mb-7 max-w-md mx-auto">
                Our clinicians are happy to advise. Book a general consultation and we will guide you to the right care pathway.
              </p>
              <Link to="/appointment" className="inline-flex items-center gap-2 px-7 py-4 bg-white text-emerald-800 font-bold rounded-xl hover:bg-emerald-50 transition-colors text-sm shadow-lg">
                Book an appointment <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
