import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function Profile() {
  const { profiles, selectProfile, addProfile } = useUser();
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const chooseProfile = (profile) => {
    selectProfile(profile);
    navigate('/');
  };

  const createProfile = (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    addProfile({
      name: name.trim(),
      avatar: `https://api.dicebear.com/8.x/thumbs/svg?seed=${encodeURIComponent(name.trim())}`
    });
    setName('');
  };

  return (
    <main className="grid min-h-screen place-items-center bg-netflix-dark px-4 py-16">
      <section className="w-full max-w-5xl text-center">
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-semibold md:text-5xl">
          Who is watching?
        </motion.h1>
        <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
          {profiles.map((profile, index) => (
            <motion.button
              key={profile.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              type="button"
              onClick={() => chooseProfile(profile)}
              className="group"
            >
              <img
                src={profile.avatar}
                alt={profile.name}
                className="aspect-square w-full rounded bg-neutral-800 object-cover ring-2 ring-transparent transition group-hover:ring-white"
              />
              <span className="mt-3 block text-neutral-400 transition group-hover:text-white">{profile.name}</span>
            </motion.button>
          ))}
          <form onSubmit={createProfile} className="flex flex-col items-center justify-center rounded border border-dashed border-white/20 p-4">
            <button type="submit" className="grid h-16 w-16 place-items-center rounded-full bg-neutral-800 text-neutral-300 hover:text-white">
              <Plus size={28} />
            </button>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="New profile"
              className="mt-4 w-full rounded bg-neutral-900 px-3 py-2 text-center text-sm outline-none ring-1 ring-white/10 focus:ring-netflix-red"
            />
          </form>
        </div>
      </section>
    </main>
  );
}
