import React from 'react';
import { motion } from 'framer-motion';
import { FOOTER_LINKS } from '../data/mock';

const socials = [
  { label: 'LinkedIn', hue: '#007BFF' },
  { label: 'X', hue: '#0B1F17' },
  { label: 'Instagram', hue: '#7B1FA2' },
  { label: 'YouTube', hue: '#E53935' },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-[#D7E8DE] bg-[#F7FBF8]">
      <div className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-[#40E0D0]/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-[#007BFF]/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-10 w-10 rounded-2xl bg-[linear-gradient(135deg,#0A7A4B,#40E0D0)] flex items-center justify-center text-white font-bold">
                L
              </span>
              <div>
                <p className="font-[Syne] text-xl font-bold text-[#0B1F17]">Lokalys</p>
                <p className="text-xs uppercase tracking-[0.16em] text-[#5B7368]">Marketplace SaaS</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#4A6358] max-w-xs">
              La plateforme multi-espaces qui relie producteurs, acheteurs et administrateurs autour des circuits courts.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href="#reseaux"
                  whileHover={{ y: -4, scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-3 py-2 rounded-full text-xs font-semibold text-white shadow-md"
                  style={{ background: s.hue }}
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </div>

          {(
            [
              ['Plateforme', FOOTER_LINKS.plateforme],
              ['Ressources', FOOTER_LINKS.ressources],
              ['Légal', FOOTER_LINKS.legal],
            ] as const
          ).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-[Syne] text-sm font-bold tracking-wide text-[#0B1F17] mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#lien"
                      whileHover={{ x: 6, color: '#0A7A4B' }}
                      className="inline-flex text-sm text-[#4A6358] transition-colors"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 pt-6 border-t border-[#D7E8DE] flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between"
        >
          <p className="text-xs text-[#5B7368]">© 2026 Lokalys — Démo visuelle circuits courts.</p>
          <div className="flex items-center gap-3 text-xs text-[#5B7368]">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 border border-[#D7E8DE]">
              <span className="h-2 w-2 rounded-full bg-[#0A7A4B] animate-pulse" />
              Hébergement maîtrisé
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 border border-[#D7E8DE]">
              RGPD prêt
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
