'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Wrench, ShieldCheck, Car, Check } from 'lucide-react';
import { BOOKING_STAGES } from '@/lib/constants';
import { formatDate } from '@/lib/utils';

export default function Timeline({ steps = [], currentStatus = 'WAITING' }) {
  const getStageIndex = (status) => {
    const idx = BOOKING_STAGES.findIndex((s) => s.id === status);
    return idx >= 0 ? idx : 0;
  };

  const currentIndex = getStageIndex(currentStatus);

  return (
    <div className="w-full space-y-6">
      <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 dark:border-slate-800 space-y-8">
        {BOOKING_STAGES.map((stage, idx) => {
          const isCompleted = idx <= currentIndex;
          const isCurrent = idx === currentIndex;
          const matchedStep = steps.find((s) => s.stage === stage.id);

          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Indicator Badge */}
              <div
                className={`absolute -left-[31px] sm:-left-[39px] top-0 w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isCurrent
                    ? 'bg-secondary text-white border-secondary ring-4 ring-secondary/20 shadow-glow-blue'
                    : isCompleted
                    ? 'bg-emerald-500 text-white border-emerald-500'
                    : 'bg-white dark:bg-slate-900 text-slate-400 border-slate-300 dark:border-slate-700'
                }`}
              >
                {isCompleted && !isCurrent ? (
                  <Check className="w-4 h-4 stroke-[3]" />
                ) : isCurrent ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                  >
                    <Wrench className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <span className="text-xs font-bold">{idx + 1}</span>
                )}
              </div>

              {/* Stage Content */}
              <div className="glass-card rounded-2xl p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h4
                    className={`font-semibold text-base ${
                      isCurrent
                        ? 'text-secondary dark:text-secondary-500 font-bold'
                        : isCompleted
                        ? 'text-slate-900 dark:text-slate-100'
                        : 'text-slate-400'
                    }`}
                  >
                    {stage.title}
                  </h4>
                  {matchedStep?.timestamp && (
                    <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDate(matchedStep.timestamp, 'dd MMM, HH:mm')}
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {matchedStep?.description || stage.desc}
                </p>
                {matchedStep?.completedBy && (
                  <div className="mt-2 text-xs text-slate-400 font-medium">
                    Diperbarui oleh: <span className="text-slate-700 dark:text-slate-300">{matchedStep.completedBy}</span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
