import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  const linkClass = ({ isActive }) =>
    `font-medium text-sm transition-colors hover:text-primary ${
      isActive ? 'text-primary' : scrolled || !isHome ? 'text-gray-700' : 'text-gray-700'
    }`;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${scrolled ? 'shadow-md' : 'shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="font-bold text-gray-900 text-lg">
              Perla<sup className="text-primary text-xs">™</sup>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" end className={linkClass}>Home</NavLink>
            <NavLink to="/tours" className={linkClass}>Tours</NavLink>
            <NavLink to="/testimonials" className={linkClass}>Testimonials</NavLink>
            <NavLink to="/contact-us" className={linkClass}>Contact us</NavLink>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/tours" className="btn-primary text-xs px-5 py-2">
              Đặt phòng
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded text-gray-700 hover:text-primary"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t py-4 space-y-3 px-2">
            <NavLink to="/" end className="block px-3 py-2 text-gray-700 hover:text-primary font-medium text-sm">Home</NavLink>
            <NavLink to="/tours" className="block px-3 py-2 text-gray-700 hover:text-primary font-medium text-sm">Tours</NavLink>
            <NavLink to="/testimonials" className="block px-3 py-2 text-gray-700 hover:text-primary font-medium text-sm">Testimonials</NavLink>
            <NavLink to="/contact-us" className="block px-3 py-2 text-gray-700 hover:text-primary font-medium text-sm">Contact us</NavLink>
            <Link to="/tours" className="block mx-3 btn-primary text-center">Đặt phòng</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
