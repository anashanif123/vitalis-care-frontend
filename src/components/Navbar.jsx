import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronRight } from 'lucide-react';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/pricing', label: 'Pricing' },
  { path: '/contact', label: 'Contact' },
  { path: '/appointment-status', label: 'Check Status' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${open ? 'bg-white shadow-md' : (scrolled ? 'glass-nav shadow-sm' : 'bg-transparent')}`}>
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="Vitalis Care"
              className="h-28 w-auto object-contain flex-shrink-0"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <div className="leading-none">
              <div className="text-[17px] font-extrabold tracking-tight text-[#1c1917]">
                Vitalis<span className="text-gradient"> Care</span>
              </div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#6b7280]">
                Medical Services
              </div>
            </div>
          </Link>

          {/* ── Desktop nav ── */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-emerald-700 bg-emerald-50'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* ── Desktop right ── */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+922134521515" className="flex items-center gap-1.5 text-xs text-stone-500 hover:text-emerald-700 transition-colors font-medium">
              <Phone size={13} />
              021-3452-1515
            </a>
            <Link
              to="/appointment"
              className="flex items-center gap-1.5 px-5 py-2.5 gradient-primary text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg hover:opacity-95 transition-all duration-200"
            >
              Book an appointment
              <ChevronRight size={13} />
            </Link>
          </div>

          {/* ── Mobile toggle ── */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg text-stone-600 hover:bg-stone-100 transition-colors"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* ── Mobile drawer ── */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="pb-5 pt-2 border-t border-stone-100 space-y-1">
            {navLinks.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive ? 'text-emerald-700 bg-emerald-50' : 'text-stone-600 hover:bg-stone-50'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <div className="pt-2 px-1 space-y-2">
              <Link
                to="/appointment"
                className="flex items-center justify-center gap-2 w-full py-3 gradient-primary text-white text-sm font-semibold rounded-xl"
              >
                Book an appointment <ChevronRight size={13} />
              </Link>
              <Link
                to="/appointment-status"
                className="flex items-center justify-center gap-2 w-full py-2.5 border border-stone-200 text-stone-700 text-sm font-medium rounded-xl hover:border-emerald-300 hover:text-emerald-700 transition-colors"
              >
                Check Appointment Status
              </Link>
              <a href="tel:+922134521515" className="flex items-center justify-center gap-2 py-2 text-xs text-stone-500">
                <Phone size={12} /> 021-3452-1515
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
