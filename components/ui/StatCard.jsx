'use client';

import { motion } from 'framer-motion';

export default function StatCard({ title, value, icon: Icon, trend, color = 'blue' }) {
  const colorMap = {
    blue: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    orange: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    purple: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-luxury dark:shadow-luxury-dark"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            {title}
          </p>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {value}
          </h3>
          {trend && (
            <p className="text-xs font-medium text-emerald-500 mt-2 flex items-center gap-1">
              <span>{trend}</span> dibanding bulan lalu
            </p>
          )}
        </div>
        <div className={`p-4 rounded-2xl border ${colorMap[color] || colorMap.blue}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </motion.div>
  );
}
