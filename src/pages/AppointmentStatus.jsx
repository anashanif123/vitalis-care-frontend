import { useState } from 'react';
import { Search, CheckCircle2, Clock, XCircle, Calendar, Stethoscope, ChevronRight, AlertCircle, Loader2, Phone, Mail } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const STATUS_CONFIG = {
  pending:   { label: 'Pending Review',  icon: Clock,         color: 'text-amber-700',  bg: 'bg-amber-50',   border: 'border-amber-200',  dot: 'bg-amber-400' },
  confirmed: { label: 'Confirmed',       icon: CheckCircle2,  color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200', dot: 'bg-emerald-500' },
  cancelled: { label: 'Cancelled',       icon: XCircle,       color: 'text-red-700',    bg: 'bg-red-50',     border: 'border-red-200',    dot: 'bg-red-400' },
};

function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold border ${cfg.bg} ${cfg.color} ${cfg.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      <Icon size={13} />
      {cfg.label}
    </span>
  );
}

function AppointmentCard({ apt }) {
  return (
    <div className="bg-white rounded-2xl card-shadow border border-stone-100 p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <p className="font-bold text-stone-800 text-base">{apt.fullName}</p>
          <p className="text-xs text-stone-400 mt-0.5 capitalize">{apt.type} appointment</p>
        </div>
        <StatusBadge status={apt.status} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex items-center gap-2.5 text-sm text-stone-600">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
            <Stethoscope size={14} className="text-emerald-700" />
          </div>
          <div>
            <p className="text-xs text-stone-400 leading-tight">Service</p>
            <p className="font-medium text-stone-700">{apt.service}</p>
          </div>
        </div>

        {apt.preferredDate && (
          <div className="flex items-center gap-2.5 text-sm text-stone-600">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
              <Calendar size={14} className="text-emerald-700" />
            </div>
            <div>
              <p className="text-xs text-stone-400 leading-tight">Preferred Date</p>
              <p className="font-medium text-stone-700">
                {apt.preferredDate}
                {apt.preferredTime && <span className="text-stone-500 ml-1">· {apt.preferredTime}</span>}
              </p>
            </div>
          </div>
        )}
      </div>

      <p className="text-[11px] text-stone-400">
        Submitted: {new Date(apt.createdAt).toLocaleDateString('en-PK', { day: 'numeric', month: 'long', year: 'numeric' })}
      </p>
    </div>
  );
}

export default function AppointmentStatusPage() {
  const [query, setQuery]     = useState('');
  const [mode, setMode]       = useState('email'); // 'email' | 'phone'
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError]     = useState('');
  const [searched, setSearched] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError('');
    setResults(null);
    setSearched(true);
    try {
      const param = mode === 'email' ? `email=${encodeURIComponent(query.trim())}` : `phone=${encodeURIComponent(query.trim())}`;
      const res = await fetch(`${API_URL}/api/appointments/check?${param}`);
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setResults(data.data);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-hero pt-28 pb-20 px-4">
      <Helmet>
        <title>Check Appointment Status | Vitalis Care Karachi</title>
        <meta name="description" content="Check the status of your appointment at Vitalis Care Karachi. Enter your email or phone number to see if your booking is pending, confirmed, or cancelled." />
        <meta name="keywords" content="check appointment status karachi, vitalis care appointment status, appointment tracking karachi, medical appointment confirmation karachi" />
        <link rel="canonical" href="https://vitaliscare.info/appointment-status" />
      </Helmet>
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">Track Your Appointment</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-stone-900 leading-tight">
            Check <span className="text-gradient">Appointment</span> Status
          </h1>
          <p className="mt-3 text-stone-500 text-base max-w-md mx-auto">
            Enter your email address or phone number to view your appointment details and current status.
          </p>
        </div>

        {/* Search card */}
        <div className="bg-white rounded-3xl card-shadow border border-stone-100 p-6 md:p-8 mb-6">
          {/* Toggle */}
          <div className="flex rounded-xl bg-stone-100 p-1 mb-6 w-fit mx-auto">
            {[
              { key: 'email', icon: Mail,  label: 'Email' },
              { key: 'phone', icon: Phone, label: 'Phone' },
            ].map(({ key, icon: Icon, label }) => (
              <button
                key={key}
                onClick={() => { setMode(key); setQuery(''); setResults(null); setError(''); setSearched(false); }}
                className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                  mode === key
                    ? 'bg-white text-emerald-700 shadow-sm'
                    : 'text-stone-500 hover:text-stone-700'
                }`}
              >
                <Icon size={14} /> {label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              {mode === 'email'
                ? <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
                : <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
              }
              <input
                type={mode === 'email' ? 'email' : 'tel'}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                required
                placeholder={mode === 'email' ? 'Enter your email address' : 'Enter your phone (03XXXXXXXXX)'}
                className="w-full pl-11 pr-4 py-3.5 border border-stone-200 rounded-xl text-stone-800 text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition placeholder:text-stone-400"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="w-full flex items-center justify-center gap-2 py-3.5 gradient-primary text-white font-semibold rounded-xl disabled:opacity-60 transition hover:opacity-95 shadow-md"
            >
              {loading
                ? <><Loader2 size={16} className="animate-spin" /> Searching…</>
                : <><Search size={16} /> Check Status <ChevronRight size={14} /></>
              }
            </button>
          </form>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-2xl px-5 py-4 mb-4 text-sm">
            <AlertCircle size={18} className="shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        {/* Results */}
        {results && results.length > 0 && (
          <div className="space-y-4">
            <p className="text-sm font-semibold text-stone-500 px-1">
              {results.length} appointment{results.length > 1 ? 's' : ''} found
            </p>
            {results.map((apt) => (
              <AppointmentCard key={apt.id} apt={apt} />
            ))}
          </div>
        )}

        {/* Help text */}
        {!searched && !loading && (
          <div className="mt-8 text-center text-sm text-stone-400 space-y-1">
            <p>Can't find your appointment?</p>
            <p>
              Call us at{' '}
              <a href="tel:+922134521515" className="text-emerald-600 font-medium hover:underline">
                021-3452-1515
              </a>{' '}
              for assistance.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
