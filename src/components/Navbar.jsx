import { LogOut, Search, UserRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useUser } from '../context/UserContext';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/categories', label: 'Categories' },
  { to: '/my-list', label: 'My List' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { logout } = useAuth();
  const { activeProfile, clearProfile } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    clearProfile();
    logout();
    navigate('/login');
  };

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled ? 'bg-black/95 shadow-lg shadow-black/30' : 'bg-gradient-to-b from-black/85 to-transparent'
      }`}
    >
      <div className="flex h-16 items-center justify-between px-4 md:px-10">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-xl font-black uppercase tracking-tight text-netflix-red md:text-2xl">
            StreamVault
          </Link>
          <div className="hidden items-center gap-4 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm transition hover:text-white ${isActive ? 'text-white' : 'text-neutral-300'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/search" className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10" aria-label="Search">
            <Search size={19} />
          </Link>
          <button
            type="button"
            onClick={() => navigate('/profiles')}
            className="hidden items-center gap-2 rounded px-2 py-1 text-sm hover:bg-white/10 sm:flex"
          >
            <img src={activeProfile?.avatar} alt="" className="h-8 w-8 rounded object-cover" />
            {activeProfile?.name}
          </button>
          <button onClick={handleLogout} className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10" aria-label="Log out">
            <LogOut size={18} />
          </button>
          <button onClick={() => navigate('/profiles')} className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10 sm:hidden" aria-label="Profiles">
            <UserRound size={18} />
          </button>
        </div>
      </div>
      <div className="scrollbar-hide flex gap-5 overflow-x-auto px-4 pb-3 text-sm md:hidden">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'text-white' : 'text-neutral-300')}>
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
