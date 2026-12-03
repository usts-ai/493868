import React from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { SALES_SERIES, CATEGORIES } from '../data/mock';

const tooltipStyle = {
  background: '#0B1F17',
  border: 'none',
  borderRadius: 14,
  color: '#fff',
  fontSize: 12,
  padding: '10px 12px',
};

export const SalesChart: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.55 }}
    className="rounded-[28px] bg-white border border-[#D7E8DE] p-4 sm:p-6 shadow-[0_18px_50px_rgba(11,31,23,0.06)] h-full"
  >
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-4">
      <div>
        <h3 className="font-[Syne] text-lg sm:text-xl font-bold text-[#0B1F17]">Performance commerciale</h3>
        <p className="text-sm text-[#5B7368]">Évolution du CA et des commandes</p>
      </div>
      <span className="self-start rounded-full bg-[#E8F3EC] px-3 py-1 text-xs font-semibold text-[#0A7A4B]">
        12 derniers mois
      </span>
    </div>
    <div className="h-56 sm:h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={SALES_SERIES} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="caFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0A7A4B" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#0A7A4B" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="cmdFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#007BFF" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#007BFF" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 6" stroke="#D7E8DE" vertical={false} />
          <XAxis dataKey="mois" tick={{ fill: '#5B7368', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#5B7368', fontSize: 11 }} axisLine={false} tickLine={false} width={42} />
          <Tooltip contentStyle={tooltipStyle} />
          <Area type="monotone" dataKey="ca" name="CA (€)" stroke="#0A7A4B" strokeWidth={3} fill="url(#caFill)" />
          <Area type="monotone" dataKey="commandes" name="Commandes" stroke="#007BFF" strokeWidth={2.5} fill="url(#cmdFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </motion.div>
);

export const CategoryChart: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.55, delay: 0.1 }}
    className="rounded-[28px] bg-white border border-[#D7E8DE] p-4 sm:p-6 shadow-[0_18px_50px_rgba(11,31,23,0.06)] h-full"
  >
    <div className="mb-4">
      <h3 className="font-[Syne] text-lg sm:text-xl font-bold text-[#0B1F17]">Répartition catalogue</h3>
      <p className="text-sm text-[#5B7368]">Parts par catégorie produit</p>
    </div>
    <div className="h-52 sm:h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={CATEGORIES}
            dataKey="value"
            nameKey="name"
            innerRadius="58%"
            outerRadius="82%"
            paddingAngle={4}
            stroke="none"
          >
            {CATEGORIES.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
        </PieChart>
      </ResponsiveContainer>
    </div>
    <div className="grid grid-cols-2 gap-2 mt-2">
      {CATEGORIES.map((c) => (
        <div key={c.name} className="flex items-center gap-2 text-xs text-[#365245]">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
          <span className="truncate">{c.name}</span>
          <span className="ml-auto font-semibold">{c.value}%</span>
        </div>
      ))}
    </div>
  </motion.div>
);
