import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShieldCheck, TrendingUp } from 'lucide-react';
import { openDemoModal } from '../common/DemoModal';

export const RollupFinalCTA: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      className="pt-3 sm:pt-5 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-[60px] max-w-[1720px] 2xl:max-w-[1840px] mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#fffbf7] via-[#fff5ee] to-[#fef2e8] p-5 sm:p-8 md:p-10 border-2 border-brand-peach/80 shadow-warm-xl relative overflow-hidden text-center"
      >
        {/* Soft Ambient Floating Glow */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  scale: [1, 1.08, 1],
                  opacity: [0.3, 0.5, 0.3],
                }
          }
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-bl from-brand-orange-light via-brand-peach/20 to-transparent rounded-full blur-3xl pointer-events-none -z-10"
        />

        <div className="max-w-2xl mx-auto space-y-4 sm:space-y-5 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl min-[375px]:text-[26px] sm:text-3xl lg:text-4xl font-heading font-extrabold text-espresso tracking-tight leading-tight lg:whitespace-nowrap"
          >
            Let Progress Speak for <span className="text-brand-orange">Itself.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-terracotta leading-relaxed font-normal max-w-2xl mx-auto lg:whitespace-nowrap"
          >
            Keep your team aligned and see how everyday work moves your goals forward.
          </motion.p>

          {/* Primary CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="pt-1 flex items-center justify-center"
          >
            <button
              type="button"
              onClick={openDemoModal}
              className="group btn-brand-primary px-8 py-3.5 text-base font-heading font-bold shadow-md shadow-brand-orange/30 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-orange/35 active:translate-y-0 transition-all duration-300 inline-flex items-center gap-2.5 cursor-pointer"
            >
              <span>Book a Demo</span>
              <ArrowRight className="w-4.5 h-4.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </motion.div>

          {/* Trust Points */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-3.5 text-[13px] sm:text-sm font-heading font-semibold text-terracotta-muted border-t border-brand-peach/50 max-w-md mx-auto"
          >
            <span className="flex items-center gap-1.5 transition-colors duration-200 hover:text-espresso">
              <CheckCircle2 className="w-4 h-4 text-brand-green" /> Automatic Calculations
            </span>
            <span className="flex items-center gap-1.5 transition-colors duration-200 hover:text-espresso">
              <ShieldCheck className="w-4 h-4 text-brand-green" /> Team Visibility
            </span>
            <span className="flex items-center gap-1.5 transition-colors duration-200 hover:text-espresso">
              <TrendingUp className="w-4 h-4 text-brand-orange" /> Real-Time Goals
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
