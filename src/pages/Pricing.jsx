import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Stethoscope, Briefcase, Info, CalendarX2, FileText,
  CheckCircle2, ChevronRight, Banknote, Building2, Clock,
  AlertCircle, ShieldCheck,
} from 'lucide-react';

function Badge({ children }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full mb-6">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
      <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">{children}</span>
    </div>
  );
}

/* ─── Exact client content ──────────────────────────── */
const plans = [
  {
    id: 1,
    icon: Stethoscope,
    tag: 'Individual / Family',
    tagColor: 'text-teal-700',
    accent: 'from-teal-500 to-emerald-500',
    border: 'border-teal-100',
    headerBg: 'bg-gradient-to-br from-teal-50 to-emerald-50',
    iconBg: 'bg-teal-100',
    iconColor: 'text-teal-700',
    priceColor: 'text-teal-700',
    noteBg: 'bg-teal-50/60',
    noteIcon: 'text-teal-600',
    title: 'General & Family Medicine',
    fees: [
      { label: 'In-Clinic Consultation', price: 'Rs 1,200', icon: Building2 },
      { label: 'Remote Consultation (Telemedicine)', price: 'Rs 800', icon: Clock },
    ],
    notes: [
      'Consultation duration: Approximately 30 minutes',
      'Longer consultations may be required depending on clinical needs',
      'Investigations, medications, and procedures are not included',
      'No additional fee for reviewing investigations prescribed by the clinic',
    ],
  },
  {
    id: 2,
    icon: Briefcase,
    tag: 'Corporate / Occupational',
    tagColor: 'text-amber-700',
    accent: 'from-amber-500 to-orange-400',
    border: 'border-amber-100',
    headerBg: 'bg-gradient-to-br from-amber-50 to-orange-50',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-700',
    priceColor: 'text-amber-700',
    noteBg: 'bg-amber-50/60',
    noteIcon: 'text-amber-600',
    title: 'Occupational Health Services',
    fees: [
      { label: 'In-Clinic Consultation', price: 'Rs 2,000', icon: Building2 },
      { label: 'Remote Consultation', price: 'Rs 1,500', icon: Clock },
      { label: 'Report Writing Fee', price: 'Rs 1,000', icon: FileText },
    ],
    notes: [
      'Consultation duration: Approximately 30 minutes',
      'Additional time may be required for complex assessments',
    ],
  },
];

const policies = [
  {
    icon: AlertCircle,
    color: 'blue',
    title: 'Additional Charges & Policies',
    items: [
      'Any investigations, procedures, or interventions are charged separately',
      'External referrals (specialists, hospitals, diagnostic centers) may incur additional costs',
      'Extended consultations beyond standard duration may be billed accordingly',
    ],
  },
  {
    icon: CalendarX2,
    color: 'rose',
    title: 'Appointment & Cancellation Policy',
    items: [
      'Consultation charges will apply for abandoned consultations, including those affected by technical, network, or other circumstances beyond the clinic\'s control',
      'Appointments must be cancelled at least 24 hours in advance',
      'Failure to provide 24-hour notice will result in full consultation charges',
      'Failure to attend the appointment will also result in full consultation charges',
    ],
  },
  {
    icon: Info,
    color: 'violet',
    title: 'General Terms',
    items: [
      'Fees are payable at the time of consultation unless otherwise agreed',
      'Prices are subject to revision with prior notice',
      'Teleconsultations are subject to clinical appropriateness and regulatory guidelines',
    ],
  },
];

const policyColor = {
  blue:   { bg: 'bg-blue-50',   icon: 'text-blue-700',   border: 'border-blue-100',   dot: 'bg-blue-500',   ring: 'ring-blue-100'   },
  rose:   { bg: 'bg-rose-50',   icon: 'text-rose-600',   border: 'border-rose-100',   dot: 'bg-rose-500',   ring: 'ring-rose-100'   },
  violet: { bg: 'bg-violet-50', icon: 'text-violet-700', border: 'border-violet-100', dot: 'bg-violet-500', ring: 'ring-violet-100' },
};

export default function Pricing() {
  return (
    <div>
      <Helmet>
        <title>Pricing | Vitalis Care Karachi — Transparent Medical Consultation Fees</title>
        <meta name="description" content="View transparent consultation fees at Vitalis Care Karachi. General & family medicine from Rs 1,200. Occupational health from Rs 2,000. In-clinic and remote consultations available." />
        <meta name="keywords" content="vitalis care pricing, doctor consultation fee karachi, medical consultation charges karachi, occupational health fee karachi, telemedicine fee pakistan, vitalis care fees" />
        <link rel="canonical" href="https://vitaliscare.info/pricing" />
        <meta property="og:title" content="Pricing | Vitalis Care Karachi" />
        <meta property="og:description" content="Transparent consultation fees at Vitalis Care Karachi. General medicine, family care, and occupational health services." />
        <meta property="og:url" content="https://vitaliscare.info/pricing" />
      </Helmet>

      {/* ── HERO ── */}
      <section className="relative gradient-hero pt-28 pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-100/25 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-100/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/3 pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <Badge>Transparent Pricing</Badge>
          <h1 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1c1917] leading-tight mb-5">
            Simple, Honest<br />
            <span className="text-gradient">Consultation Fees</span>
          </h1>
          <p className="text-stone-500 max-w-2xl mx-auto text-base lg:text-lg leading-relaxed mb-10">
            We believe in complete transparency — no hidden charges, no surprises. Below are our standard fees for all services at Vitalis Care.
          </p>

          {/* Payment badges */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-2.5 px-5 py-3 bg-white border border-stone-200 rounded-2xl shadow-sm text-sm font-semibold text-stone-700">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center">
                <Banknote size={15} className="text-emerald-600" />
              </div>
              Cash Accepted
            </div>
            <div className="flex items-center gap-2.5 px-5 py-3 bg-white border border-stone-200 rounded-2xl shadow-sm text-sm font-semibold text-stone-700">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center">
                <Building2 size={15} className="text-emerald-600" />
              </div>
              Bank Transfer Available
            </div>
            <div className="flex items-center gap-2.5 px-5 py-3 bg-white border border-stone-200 rounded-2xl shadow-sm text-sm font-semibold text-stone-700">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center">
                <ShieldCheck size={15} className="text-emerald-600" />
              </div>
              No Hidden Charges
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0">
          <svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0,30 C480,60 960,0 1440,30 L1440,50 L0,50 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── PRICING CARDS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          {/* Section label */}
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#1c1917] mb-3">
              Consultation <span className="text-gradient">Fee Structure</span>
            </h2>
            <p className="text-stone-400 text-sm max-w-lg mx-auto">Fees apply per consultation session. Please review applicable notes for each service.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {plans.map(plan => {
              const Icon = plan.icon;
              return (
                <div key={plan.id} className={`rounded-3xl border ${plan.border} bg-white card-shadow overflow-hidden flex flex-col`}>

                  {/* Gradient top bar */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${plan.accent}`} />

                  {/* Header */}
                  <div className={`${plan.headerBg} px-8 pt-7 pb-6`}>
                    <div className="flex items-center gap-4 mb-3">
                      <div className={`w-12 h-12 rounded-2xl ${plan.iconBg} flex items-center justify-center shadow-sm`}>
                        <Icon size={22} className={plan.iconColor} />
                      </div>
                      <div>
                        <span className={`text-[11px] font-bold uppercase tracking-widest ${plan.tagColor}`}>{plan.tag}</span>
                        <h2 className="font-serif text-xl font-bold text-[#1c1917] leading-snug">{plan.title}</h2>
                      </div>
                    </div>
                  </div>

                  {/* Fee rows */}
                  <div className="px-8 py-6 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-5">Consultation Fees</p>
                    <div className="space-y-1">
                      {plan.fees.map(fee => {
                        const FeeIcon = fee.icon;
                        return (
                          <div key={fee.label} className="flex items-center justify-between py-3.5 border-b border-stone-100 last:border-0">
                            <div className="flex items-center gap-2.5">
                              <FeeIcon size={14} className="text-stone-400 flex-shrink-0" />
                              <span className="text-sm text-stone-600">{fee.label}</span>
                            </div>
                            <span className={`text-lg font-extrabold ${plan.priceColor} tabular-nums`}>{fee.price}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="px-8 pb-8">
                    <div className={`${plan.noteBg} border border-stone-100 rounded-2xl p-5`}>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-3.5">Notes</p>
                      <ul className="space-y-2.5">
                        {plan.notes.map((n, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs text-stone-600 leading-relaxed">
                            <CheckCircle2 size={13} className={`${plan.noteIcon} flex-shrink-0 mt-0.5`} />
                            {n}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── POLICIES ── */}
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#1c1917] mb-3">
              Policies & <span className="text-gradient">Terms</span>
            </h2>
            <p className="text-stone-400 text-sm max-w-lg mx-auto">Please review the following policies prior to booking your appointment.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {policies.map((policy, idx) => {
              const c = policyColor[policy.color];
              const Icon = policy.icon;
              return (
                <div key={policy.title} className={`rounded-2xl border ${c.border} bg-white card-shadow p-6 flex flex-col`}>
                  <div className={`w-11 h-11 rounded-2xl ${c.bg} ring-4 ${c.ring} flex items-center justify-center mb-5`}>
                    <Icon size={19} className={c.icon} />
                  </div>
                  <h3 className="font-bold text-stone-800 text-sm mb-4 leading-snug">{policy.title}</h3>
                  <ul className="space-y-3 flex-1">
                    {policy.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-stone-500 leading-relaxed">
                        <span className={`w-1.5 h-1.5 rounded-full ${c.dot} flex-shrink-0 mt-1.5`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* ── CTA ── */}
          <div className="relative overflow-hidden bg-gradient-to-br from-emerald-800 to-teal-900 rounded-3xl p-8 md:p-14 text-center">
            {/* decorative circles */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 border border-white/20 rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
                <span className="text-xs font-semibold text-emerald-200 uppercase tracking-wider">Book Now</span>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
                Ready to book your consultation?
              </h2>
              <p className="text-white/60 mb-10 max-w-lg mx-auto text-sm leading-relaxed">
                Our team will confirm your booking within one business day. Payment is collected at the time of consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/appointment"
                  className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-emerald-800 font-bold rounded-xl text-sm shadow-lg hover:bg-emerald-50 transition-all"
                >
                  Book an Appointment <ChevronRight size={14} />
                </Link>
                <Link
                  to="/appointment-status"
                  className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 border border-white/20 text-white font-semibold rounded-xl text-sm hover:bg-white/20 transition-all"
                >
                  Check Appointment Status
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
