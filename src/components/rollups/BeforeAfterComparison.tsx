import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  XCircle,
  CheckCircle2,
  Clock,
  Sparkles,
  RefreshCw,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';

export const BeforeAfterComparison: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });
  const shouldReduceMotion = useReducedMotion();

  const withoutPoints = [
    'Update progress manually.',
    'Chase project updates.',
    'Recalculate overall status.',
  ];

  const withPoints = [
    'Complete the task.',
    'Progress updates automatically.',
    'See the bigger goal at a glance.',
  ];

  return (
    <section
      ref={sectionRef}
      className="py-4 sm:py-6 px-4 sm:px-6 lg:px-[60px] max-w-[1720px] 2xl:max-w-[1840px] mx-auto relative overflow-hidden"
    >
      {/* Section Header */}
      <div className="text-left w-full max-w-5xl space-y-1 sm:space-y-1.5 mb-4 sm:mb-5">
        <motion.h2
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          className="text-2xl min-[375px]:text-[26px] sm:text-3xl lg:text-4xl font-heading font-extrabold text-espresso tracking-tight leading-tight text-left lg:whitespace-nowrap"
        >
          Less Manual Tracking. <span className="text-brand-orange">More Clarity.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base lg:text-lg text-terracotta leading-relaxed font-normal max-w-4xl text-left"
        >
          Stop spending time managing spreadsheets. Let your real work keep everyone in sync.
        </motion.p>
      </div>

      {/* Two Large Comparison Panels (Full 1720px Width) */}
      <div className="w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 items-stretch">
        {/* Panel 1: Without automatic rollups */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="group bg-surface-tier1/70 rounded-2xl sm:rounded-3xl p-4 min-[375px]:p-5 sm:p-6 lg:p-8 border-2 border-brand-peach/70 shadow-warm-sm hover:border-brand-peach hover:shadow-warm-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[280px] sm:min-h-[340px] w-full max-w-full"
        >
          <div>
            <div className="flex items-center justify-end pb-3.5 mb-4 border-b border-brand-peach/40">
              <span className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                <AlertCircle className="w-3.5 h-3.5" />
                Manual Overhead
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl lg:text-3xl font-heading font-extrabold text-espresso mb-4 sm:mb-5">
              Without automatic rollups
            </h3>

            <div className="space-y-3.5 sm:space-y-4">
              {withoutPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.3,
                    delay: shouldReduceMotion ? 0 : 0.18 + index * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-start gap-3.5"
                >
                  <div className="w-8 h-8 rounded-xl bg-amber-100/80 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs transition-transform duration-200 group-hover:scale-105">
                    <XCircle className="w-5 h-5" />
                  </div>
                  <span className="text-base sm:text-lg font-medium text-terracotta leading-relaxed pt-0.5">
                    {point}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Visual Card */}
          <div className="mt-6 pt-4 border-t border-brand-peach/40">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/80 border border-brand-peach/50 flex items-center justify-between text-xs sm:text-sm text-terracotta-muted transition-colors duration-200 group-hover:bg-white">
              <span className="flex items-center gap-2.5 font-medium">
                <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-600 shrink-0">
                  <Clock className="w-4.5 h-4.5" />
                </div>
                Weekly Status Reports
              </span>
              <span className="font-heading font-bold text-amber-800">
                Often Out of Date
              </span>
            </div>
          </div>
        </motion.div>

        {/* Panel 2: With Astrav */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-2xl sm:rounded-3xl p-4 min-[375px]:p-5 sm:p-6 lg:p-8 border-2 border-brand-orange/50 shadow-warm-lg hover:border-brand-orange/70 hover:shadow-warm-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group min-h-[280px] sm:min-h-[340px] w-full max-w-full"
        >
          {/* Subtle Ambient Sheen */}
          <div className="absolute top-0 right-0 w-56 h-56 bg-brand-orange-light/40 rounded-full blur-2xl pointer-events-none -z-10" />

          <div>
            <div className="flex items-center justify-end pb-3.5 mb-4 border-b border-brand-peach/40">
              <span className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-brand-green bg-brand-green-light px-3 py-1 rounded-full border border-brand-green/30">
                <Sparkles className="w-3.5 h-3.5" />
                Always Live
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl lg:text-3xl font-heading font-extrabold text-espresso mb-4 sm:mb-5">
              With Astrav
            </h3>

            <div className="space-y-3.5 sm:space-y-4">
              {withPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.3,
                    delay: shouldReduceMotion ? 0 : 0.26 + index * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-start gap-3.5"
                >
                  <div className="w-8 h-8 rounded-xl bg-brand-green-light border border-brand-green/30 text-brand-green flex items-center justify-center shrink-0 mt-0.5 shadow-2xs transition-transform duration-200 group-hover:scale-105">
                    <CheckCircle2 className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <span className="text-base sm:text-lg font-heading font-bold text-espresso leading-relaxed pt-0.5">
                    {point}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Visual Card */}
          <div className="mt-6 pt-4 border-t border-brand-peach/40">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-brand-orange-light/50 border border-brand-orange/30 flex items-center justify-between text-xs sm:text-sm transition-colors duration-200 group-hover:bg-brand-orange-light/70">
              <span className="flex items-center gap-2.5 font-heading font-bold text-espresso">
                <div className="w-8 h-8 rounded-xl bg-white border border-brand-orange/30 flex items-center justify-center text-brand-orange shrink-0">
                  <TrendingUp className="w-4.5 h-4.5" />
                </div>
                Live Goal Alignment
              </span>
              <span className="font-heading font-extrabold text-brand-orange">
                Zero Friction
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
