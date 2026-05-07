import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: 'demo@streamvault.dev', password: 'password123' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form);
      navigate(location.state?.from?.pathname || '/profiles', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-4 py-12">
      <img
        src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1800&q=80"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-black/70" />
      <motion.form
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md rounded bg-black/80 p-8 shadow-glow backdrop-blur"
      >
        <div className="mb-8 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded bg-netflix-red">
            <Play fill="currentColor" />
          </span>
          <div>
            <p className="text-2xl font-black text-netflix-red">StreamVault</p>
            <p className="text-sm text-neutral-400">Advanced OTT portfolio build</p>
          </div>
        </div>
        <h1 className="mb-6 text-3xl font-bold">Sign In</h1>
        <label className="mb-4 block">
          <span className="mb-2 block text-sm text-neutral-300">Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            className="w-full rounded bg-neutral-800 px-4 py-3 text-white outline-none ring-1 ring-white/10 focus:ring-netflix-red"
            required
          />
        </label>
        <label className="mb-6 block">
          <span className="mb-2 block text-sm text-neutral-300">Password</span>
          <input
            type="password"
            value={form.password}
            onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            className="w-full rounded bg-neutral-800 px-4 py-3 text-white outline-none ring-1 ring-white/10 focus:ring-netflix-red"
            required
          />
        </label>
        {error ? <p className="mb-4 rounded bg-red-950 px-3 py-2 text-sm text-red-200">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-netflix-red py-3 font-bold transition hover:bg-red-700 disabled:cursor-wait disabled:opacity-70"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
        <p className="mt-5 text-sm text-neutral-400">
          Demo auth is localStorage-backed. Replace it with Firebase or the included JWT server for production.
        </p>
      </motion.form>
    </main>
  );
}
