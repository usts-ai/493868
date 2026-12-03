import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS } from '../data/mock';

type HeaderProps = {
  active: string;
  onNavigate: (id: string) => void;
};

const Header: React.FC<HeaderProps> = ({ active, onNavigate }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_rgba(10,122,75,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 md:h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="flex items-center gap-3 group"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0A7A4B,#40E0D0)] shadow-lg shadow-emerald-500/30 overflow-hidden">
              <motion.span
                className="absolute inset-0 bg-white/30"
                animate={{ x: ['-100%', '120%'] }}
                transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
              />
              <span className="relative text-white font-bold text-lg tracking-tight">L</span>
            </span>
            <div className="text-left">
              <p className="font-[Syne] text-lg md:text-xl font-bold tracking-tight text-[#0B1F17] group-hover:text-[#0A7A4B] transition-colors">
                Lokalys
              </p>
              <p className="hidden sm:block text-[11px] uppercase tracking-[0.18em] text-[#5B7368]">
                Circuits courts
              </p>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-[#F3F8F5] border border-[#D7E8DE]">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="relative px-4 py-2 text-sm font-medium rounded-full transition-colors"
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,#0A7A4B,#007BFF)] shadow-md"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={`relative z-10 ${isActive ? 'text-white' : 'text-[#365245] hover:text-[#0A7A4B]'}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white bg-[linear-gradient(90deg,#007BFF,#7B1FA2)] shadow-lg shadow-blue-500/25"
            >
              Ouvrir la démo
            </motion.button>
            <button
              type="button"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden h-11 w-11 rounded-2xl border border-[#D7E8DE] bg-white flex flex-col items-center justify-center gap-1.5"
            >
              <motion.span
                animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block h-0.5 w-5 bg-[#0B1F17]"
              />
              <motion.span
                animate={open ? { opacity: 0 } : { opacity: 1 }}
                className="block h-0.5 w-5 bg-[#0B1F17]"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block h-0.5 w-5 bg-[#0B1F17]"
              />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-[#D7E8DE] bg-white/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item, index) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ x: -12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    onNavigate(item.id);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold transition-colors ${
                    active === item.id
                      ? 'bg-[linear-gradient(90deg,#0A7A4B,#40E0D0)] text-white'
                      : 'text-[#365245] hover:bg-[#F3F8F5]'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
