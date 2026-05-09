import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';

function Badge({ children }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full mb-6">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
      <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">{children}</span>
    </div>
  );
}

export default function About() {
  return (
    <div>
      <Helmet>
        <title>About Vitalis Care | Expert Clinicians in Karachi</title>
        <meta name="description" content="Learn about Vitalis Care — a premier medical clinic in Karachi staffed by expert clinicians delivering personalised individual and corporate healthcare." />
        <meta name="keywords" content="about vitalis care, karachi medical clinic, expert doctors karachi, who we are vitalis care, private clinic karachi, occupational health karachi" />
        <link rel="canonical" href="https://vitaliscare.info/about" />
        <meta property="og:title" content="About Vitalis Care | Expert Clinicians in Karachi" />
        <meta property="og:description" content="Premier medical clinic in Karachi. Expert clinicians. Personalised care for individuals and corporations." />
        <meta property="og:url" content="https://vitaliscare.info/about" />
      </Helmet>

      {/* ── HERO ─── */}
      <section className="relative gradient-hero pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-100/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
        </div>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <Badge>About Vitalis Care</Badge>
          <h1 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1c1917] leading-tight mb-6">
            Expert Clinicians.<br />
            <span className="text-gradient">Genuine People.</span>
          </h1>
          <p className="text-lg text-stone-500 max-w-2xl mx-auto leading-relaxed">
            Bridging the gap between high-quality, personalised medical care and the factors shaping health.
          </p>
        </div>
        <div className="absolute bottom-0 inset-x-0">
          <svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0,30 C480,60 960,0 1440,30 L1440,50 L0,50 Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* ── MISSION & FOUNDER ─── */}
      <section className="py-24 bg-gradient-to-b from-stone-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#1c1917] mb-6">
              Our Mission &amp; Leadership
            </h2>
            <div className="max-w-3xl mx-auto space-y-4 text-stone-600 leading-relaxed">
              <p>
                Vitalis Care was established to bridge the gap between high-quality, personalised medical care and the broader factors shaping health—including lifestyle, occupation, and family environment—empowering individuals to lead healthier, more balanced & fulfilling lives.
              </p>
              <p>
                Vitalis Care also addresses the growing need for specialised occupational health services, delivering integrated solutions that tackle work-related health challenges affecting millions across the region while supporting both individual wellbeing and organisational performance.
              </p>
            </div>
          </div>

          {/* Featured Founder */}
          <div className="bg-white rounded-3xl border border-stone-100 card-shadow overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-10 p-10 lg:p-14">
              <div className="flex items-center justify-center">
                <div className="w-48 h-48 rounded-3xl bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center text-6xl font-bold text-emerald-700">
                  SJA
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-3">Chief Medical Officer</p>
                <h3 className="font-serif text-2xl lg:text-3xl font-bold text-[#1c1917] mb-2">
                  Dr Syed Junaid Alam
                </h3>
                <p className="text-stone-500 font-medium mb-5">Consultant Physician | Integrated & Occupational Medicine</p>
                <div className="space-y-4 text-stone-600 leading-relaxed text-sm">
                  <p>
                    Dr Junaid is an internationally recognised healthcare leader, having received awards for Outstanding and Visionary Leadership in Healthcare in Dubai, UAE. He has extensive clinical experience across the UK, Saudi Arabia, and Pakistan, and was trained in the UK in both Family Medicine and Occupational Medicine.
                  </p>
                  <p>
                    He is a Fellow of the American College of Occupational and Environmental Medicine. His expertise lies in delivering holistic, integrated care grounded in the biopsychosocial model, alongside providing specialist, comprehensive occupational health advice to both employees and organisations.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mt-6">
                  <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full">20+ Years Experience</span>
                  <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full">UK & USA Trained</span>
                  <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full">ACOEM Fellow</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-[#1c1917] mb-4">
            Ready to experience <span className="text-gradient">Vitalis Care?</span>
          </h2>
          <p className="text-stone-500 mb-8">
            Book an appointment and discover why thousands of patients and organisations in Karachi trust us with their health.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/appointment" className="flex items-center justify-center gap-2 px-7 py-4 gradient-primary text-white font-semibold rounded-xl text-sm shadow-lg hover:opacity-95 transition-all">
              Book an appointment <ArrowRight size={14} />
            </Link>
            <Link to="/services" className="flex items-center justify-center gap-2 px-7 py-4 border-2 border-stone-200 text-stone-700 font-semibold rounded-xl text-sm hover:border-emerald-300 hover:text-emerald-700 transition-all">
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
