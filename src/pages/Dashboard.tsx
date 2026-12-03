import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import { SalesChart, CategoryChart } from '../components/Charts';
import { KPIS, ORDERS, PRODUCERS, PRODUCTS, SPACES } from '../data/mock';

const statusColor = (status: string) => {
  if (status === 'Livrée') return 'bg-emerald-100 text-emerald-700';
  if (status === 'En cours') return 'bg-blue-100 text-blue-700';
  if (status === 'Préparation') return 'bg-amber-100 text-amber-700';
  return 'bg-purple-100 text-purple-700';
};

const sectionMotion = {
  initial: { opacity: 0, y: 28, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -18, filter: 'blur(6px)' },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
};

const Dashboard: React.FC = () => {
  const [active, setActive] = useState('overview');

  const onNavigate = (id: string) => {
    setActive(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F4F9F6] text-[#0B1F17] overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute top-[-10%] left-[-10%] h-[420px] w-[420px] rounded-full bg-[#40E0D0]/25 blur-3xl animate-float-slow" />
        <div className="absolute top-[20%] right-[-8%] h-[380px] w-[380px] rounded-full bg-[#007BFF]/15 blur-3xl animate-float-delayed" />
        <div className="absolute bottom-[10%] left-[30%] h-[320px] w-[320px] rounded-full bg-[#7B1FA2]/10 blur-3xl animate-float-slow" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #0B1F17 1px, transparent 0)',
            backgroundSize: '22px 22px',
          }}
        />
      </div>

      <Header active={active} onNavigate={onNavigate} />

      <main className="pt-24 md:pt-28 pb-8">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[32px] md:rounded-[40px] bg-[#0B1F17] text-white mb-8 md:mb-10">
            <img
              src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1600&q=80"
              alt="Marché de producteurs locaux"
              className="absolute inset-0 h-full w-full object-cover opacity-35 scale-105"
            />
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,31,23,0.92),rgba(10,122,75,0.72),rgba(0,123,255,0.45))]" />
            <motion.div
              className="absolute -left-10 top-10 h-40 w-40 rounded-full border border-white/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute right-8 bottom-8 h-24 w-24 rounded-full border border-[#40E0D0]/40"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />

            <div className="relative px-5 py-10 sm:px-8 sm:py-14 md:px-12 md:py-16 max-w-3xl">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-[#A8F0D8] mb-4"
              >
                SaaS marketplace multi-espaces
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="font-[Syne] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight"
              >
                Pilotez vos circuits courts
                <span className="block bg-[linear-gradient(90deg,#40E0D0,#92FE9D,#FFFFFF)] bg-clip-text text-transparent">
                  avec un cockpit vivant
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16 }}
                className="mt-4 sm:mt-5 text-sm sm:text-base text-white/80 max-w-xl leading-relaxed"
              >
                Tableau de bord immersif pour finaliser, sécuriser et faire évoluer la plateforme : producteurs, acheteurs, commandes et administration réunis.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24 }}
                className="mt-6 flex flex-wrap gap-3"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('spaces')}
                  className="rounded-full px-5 py-3 text-sm font-semibold bg-white text-[#0B1F17] hover:bg-[#E8F3EC] transition-colors"
                >
                  Explorer les espaces
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('orders')}
                  className="rounded-full px-5 py-3 text-sm font-semibold border border-white/30 bg-white/10 backdrop-blur hover:bg-white/20 transition-colors"
                >
                  Voir les commandes
                </button>
              </motion.div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {active === 'overview' && (
              <motion.div key="overview" {...sectionMotion} className="space-y-6 md:space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-5">
                  {KPIS.map((kpi, i) => (
                    <StatCard key={kpi.id} {...kpi} delay={i * 0.08} />
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 md:gap-5">
                  <div className="lg:col-span-3">
                    <SalesChart />
                  </div>
                  <div className="lg:col-span-2">
                    <CategoryChart />
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5">
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="rounded-[28px] overflow-hidden border border-[#D7E8DE] bg-white shadow-[0_18px_50px_rgba(11,31,23,0.06)]"
                  >
                    <div className="relative h-44 sm:h-52">
                      <img
                        src="https://images.unsplash.com/photo-1595475207225-428b62bda831?w=1200&q=80"
                        alt="Producteur local"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F17] via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="font-[Syne] text-xl font-bold text-white">Reprise & audit en cours</p>
                        <p className="text-sm text-white/80">Code, sécurité, migration Infomaniak</p>
                      </div>
                    </div>
                    <div className="p-5 grid grid-cols-3 gap-3 text-center">
                      {[
                        ['90%', 'Déjà construit'],
                        ['7', 'Étapes clés'],
                        ['3', 'Espaces users'],
                      ].map(([v, l]) => (
                        <div key={l} className="rounded-2xl bg-[#F3F8F5] px-2 py-3">
                          <p className="font-[Syne] text-lg font-bold text-[#0A7A4B]">{v}</p>
                          <p className="text-[11px] text-[#5B7368]">{l}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  <div className="rounded-[28px] border border-[#D7E8DE] bg-white p-5 sm:p-6 shadow-[0_18px_50px_rgba(11,31,23,0.06)]">
                    <h3 className="font-[Syne] text-xl font-bold mb-4">Flux de reprise</h3>
                    <ul className="space-y-3">
                      {[
                        'Audit technique front, back et base',
                        'État des lieux et devis commun',
                        'Transfert sécurisé des accès',
                        'Migration hors Infomaniak',
                        'Finalisation web & mobile',
                        'Mise en production publique',
                      ].map((step, index) => (
                        <motion.li
                          key={step}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.05 * index }}
                          className="flex items-start gap-3 rounded-2xl bg-[#F7FBF8] px-3 py-3 border border-[#E5F0E9]"
                        >
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0A7A4B,#40E0D0)] text-[11px] font-bold text-white">
                            {index + 1}
                          </span>
                          <span className="text-sm text-[#365245]">{step}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {active === 'orders' && (
              <motion.div key="orders" {...sectionMotion} className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                  <div>
                    <h2 className="font-[Syne] text-2xl sm:text-3xl font-bold">Commandes en direct</h2>
                    <p className="text-sm text-[#5B7368]">Suivi multi-espaces des paniers et livraisons</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Toutes', 'En cours', 'Livrées'].map((f) => (
                      <span key={f} className="rounded-full border border-[#D7E8DE] bg-white px-3 py-1.5 text-xs font-semibold text-[#365245]">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-[28px] overflow-hidden border border-[#D7E8DE] bg-white shadow-[0_18px_50px_rgba(11,31,23,0.06)]">
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-left text-sm">
                      <thead className="bg-[#F3F8F5] text-[#5B7368]">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Réf.</th>
                          <th className="px-4 py-3 font-semibold">Client</th>
                          <th className="px-4 py-3 font-semibold">Total</th>
                          <th className="px-4 py-3 font-semibold">Statut</th>
                          <th className="px-4 py-3 font-semibold">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ORDERS.map((order, i) => (
                          <motion.tr
                            key={order.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="border-t border-[#E8F3EC] hover:bg-[#F7FBF8] transition-colors"
                          >
                            <td className="px-4 py-3 font-semibold text-[#0A7A4B]">{order.id}</td>
                            <td className="px-4 py-3">{order.client}</td>
                            <td className="px-4 py-3 font-medium">{order.total.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</td>
                            <td className="px-4 py-3">
                              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusColor(order.status)}`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-[#5B7368]">{order.date}</td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {active === 'producers' && (
              <motion.div key="producers" {...sectionMotion} className="space-y-5">
                <div>
                  <h2 className="font-[Syne] text-2xl sm:text-3xl font-bold">Producteurs partenaires</h2>
                  <p className="text-sm text-[#5B7368]">Réseau local multi-régions, prêt à grandir</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-5">
                  {PRODUCERS.map((p, i) => (
                    <motion.article
                      key={p.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                      whileHover={{ y: -8 }}
                      className="group overflow-hidden rounded-[28px] border border-[#D7E8DE] bg-white shadow-[0_18px_50px_rgba(11,31,23,0.06)]"
                    >
                      <div className="relative h-40 overflow-hidden">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute top-3 right-3 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-xs font-bold text-[#0A7A4B]">
                          {p.rating.toFixed(1)}
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-[Syne] font-bold text-lg">{p.name}</h3>
                        <p className="text-sm text-[#5B7368]">{p.region}</p>
                        <div className="mt-3 flex items-center justify-between text-xs">
                          <span className="rounded-full bg-[#E8F3EC] px-2.5 py-1 font-semibold text-[#0A7A4B]">
                            {p.products} produits
                          </span>
                          <span className="font-semibold text-[#007BFF]">Vitrine</span>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            )}

            {active === 'products' && (
              <motion.div key="products" {...sectionMotion} className="space-y-5">
                <div>
                  <h2 className="font-[Syne] text-2xl sm:text-3xl font-bold">Catalogue frais</h2>
                  <p className="text-sm text-[#5B7368]">Produits mis en avant sur le web et le mobile</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                  {PRODUCTS.map((product, i) => (
                    <motion.article
                      key={product.id}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.06 }}
                      whileHover={{ y: -6 }}
                      className="overflow-hidden rounded-[28px] border border-[#D7E8DE] bg-white shadow-[0_18px_50px_rgba(11,31,23,0.06)]"
                    >
                      <div className="relative h-44 overflow-hidden">
                        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <p className="absolute bottom-3 left-3 right-3 font-[Syne] text-lg font-bold text-white">
                          {product.name}
                        </p>
                      </div>
                      <div className="p-4 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-[#5B7368]">{product.producer}</p>
                          <p className="font-bold text-[#0A7A4B]">
                            {product.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                          </p>
                        </div>
                        <span className="rounded-full bg-[#F3F8F5] px-3 py-1 text-xs font-semibold text-[#365245]">
                          Stock {product.stock}
                        </span>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            )}

            {active === 'spaces' && (
              <motion.div key="spaces" {...sectionMotion} className="space-y-5">
                <div>
                  <h2 className="font-[Syne] text-2xl sm:text-3xl font-bold">Espaces utilisateurs</h2>
                  <p className="text-sm text-[#5B7368]">Architecture multi-profils web & application mobile</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
                  {SPACES.map((space, i) => (
                    <motion.article
                      key={space.id}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ y: -8, scale: 1.01 }}
                      className="relative overflow-hidden rounded-[28px] border border-[#D7E8DE] bg-white p-6 shadow-[0_18px_50px_rgba(11,31,23,0.06)]"
                    >
                      <div
                        className="absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-30 blur-2xl"
                        style={{ background: space.color }}
                      />
                      <div
                        className="relative mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white font-bold shadow-lg"
                        style={{ background: space.color }}
                      >
                        {space.title.charAt(7).toUpperCase()}
                      </div>
                      <h3 className="relative font-[Syne] text-xl font-bold">{space.title}</h3>
                      <p className="relative mt-2 text-sm leading-relaxed text-[#4A6358]">{space.desc}</p>
                      <div className="relative mt-6 flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#5B7368]">Utilisateurs</span>
                        <span className="font-[Syne] text-2xl font-bold" style={{ color: space.color }}>
                          {space.users.toLocaleString('fr-FR')}
                        </span>
                      </div>
                    </motion.article>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="rounded-[28px] overflow-hidden border border-[#D7E8DE] bg-[#0B1F17] text-white"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    <div className="p-6 sm:p-8 md:p-10">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#40E0D0] mb-3">Stack & reprise</p>
                      <h3 className="font-[Syne] text-2xl sm:text-3xl font-bold leading-tight">
                        React, Node, migration sécurisée et ouverture publique
                      </h3>
                      <p className="mt-3 text-sm text-white/75 leading-relaxed">
                        Audit qualité, transfert des secrets, CI/CD, sauvegardes et monitoring pour une base durable.
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {['React + TS', 'React Native', 'Node API', 'RGPD', 'CI/CD'].map((tag) => (
                          <span key={tag} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="relative min-h-[220px]">
                      <img
                        src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&q=80"
                        alt="Produits frais du terroir"
                        className="absolute inset-0 h-full w-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0B1F17]/40 lg:bg-gradient-to-l lg:from-transparent lg:to-[#0B1F17]" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
