import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion';
import { CheckSquare, FolderGit2, Flag, Target, ArrowRight, Sparkles } from 'lucide-react';
import { AnimatedNumber } from '../common/FeatureMotion';

interface RollupStep {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  example: string;
  progress: number;
  icon: React.ElementType;
  badgeBg: string;
  badgeText: string;
  barColor: string;
  hoverBorder: string;
  hoverTitle: string;
}

const ROLLUP_STEPS: RollupStep[] = [
  {
    id: 'tasks',
    step: '1',
    title: 'Tasks',
    subtitle: 'Everyday Work',
    example: 'Finish homepage layout',
    progress: 100,
    icon: CheckSquare,
    badgeBg: 'bg-brand-green-light',
    badgeText: 'text-brand-green',
    barColor: 'bg-brand-green',
    hoverBorder: 'hover:border-brand-green/50',
    hoverTitle: 'group-hover:text-brand-green',
  },
  {
    id: 'project',
    step: '2',
    title: 'Project',
    subtitle: 'Active Initiative',
    example: 'Website Redesign',
    progress: 80,
    icon: FolderGit2,
    badgeBg: 'bg-brand-orange-light',
    badgeText: 'text-brand-orange',
    barColor: 'bg-brand-orange',
    hoverBorder: 'hover:border-brand-orange/50',
    hoverTitle: 'group-hover:text-brand-orange',
  },
  {
    id: 'milestone',
    step: '3',
    title: 'Milestone',
    subtitle: 'Key Checkpoint',
    example: 'Q4 Brand Launch',
    progress: 85,
    icon: Flag,
    badgeBg: 'bg-amber-50',
    badgeText: 'text-brand-yellow',
    barColor: 'bg-brand-yellow',
    hoverBorder: 'hover:border-brand-yellow/70',
    hoverTitle: 'group-hover:text-amber-700',
  },
  {
    id: 'goal',
    step: '4',
    title: 'Goal',
    subtitle: 'Company Target',
    example: 'Market Expansion',
    progress: 90,
    icon: Target,
    badgeBg: 'bg-brand-orange-light',
    badgeText: 'text-brand-orange',
    barColor: 'bg-brand-orange',
    hoverBorder: 'hover:border-brand-orange/50',
    hoverTitle: 'group-hover:text-brand-orange',
  },
];

export const RollupHeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.05 });
  const stepsInView = useInView(stepsRef, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  // Staggered node animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.09,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative pt-[80px] sm:pt-[86px] lg:pt-16 pb-4 sm:pb-6 lg:pb-7 px-4 sm:px-6 lg:px-[60px] max-w-[1720px] 2xl:max-w-[1840px] mx-auto overflow-hidden w-full"
    >
      {/* Subtle Ambient Decorative Glow */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.06, 1],
                opacity: [0.35, 0.5, 0.35],
              }
        }
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[360px] bg-gradient-to-br from-brand-peach/30 via-brand-orange-light/20 to-transparent rounded-full blur-3xl pointer-events-none -z-10"
      />

      {/* Main Hero Area: Balanced 42:58 layout on desktop, stacked on mobile */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-7 lg:gap-8 xl:gap-10 mb-6 sm:mb-8 lg:mb-10 w-full">
        {/* Left Column: Heading and Supporting Text (42% on desktop) */}
        <div className="w-full lg:w-[42%] text-left space-y-3 sm:space-y-4 shrink-0">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.4, delay: 0.05, ease: 'easeOut' }}
            className="text-3xl min-[360px]:text-[34px] min-[390px]:text-4xl sm:text-5xl lg:text-[46px] xl:text-[54px] 2xl:text-6xl font-extrabold text-espresso tracking-tight font-heading leading-tight text-left"
          >
            Automated <br className="hidden sm:inline" />
            <span className="text-brand-orange whitespace-nowrap">Progress Rollups</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.4, delay: 0.12, ease: 'easeOut' }}
            className="text-base min-[375px]:text-lg sm:text-xl text-terracotta leading-relaxed font-normal max-w-lg text-left"
          >
            Turn daily task updates into real progress, automatically.
          </motion.p>
        </div>

        {/* Right Column: Live Progress Monitoring Supporting Visual (58% on desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
          className="w-full lg:w-[58%] flex items-center justify-center lg:justify-end"
        >
          <picture className="block w-full max-w-[540px] sm:max-w-[620px] lg:max-w-[960px] 2xl:max-w-[1040px] overflow-hidden lg:overflow-visible">
            <source
              srcSet="/assets/astrav_automated_rollup_hero_480.avif 480w, /assets/astrav_automated_rollup_hero_768.avif 768w, /assets/astrav_automated_rollup_hero_960.avif 960w, /assets/astrav_automated_rollup_hero_1280.avif 1280w, /assets/astrav_automated_rollup_hero.avif 1590w"
              sizes="(min-width: 1840px) 1040px, (min-width: 1024px) min(960px, calc((100vw - 120px) * 0.58)), (min-width: 640px) min(620px, calc(100vw - 48px)), min(540px, calc(100vw - 32px))"
              type="image/avif"
            />
            <source
              srcSet="/assets/astrav_automated_rollup_hero_480.webp 480w, /assets/astrav_automated_rollup_hero_768.webp 768w, /assets/astrav_automated_rollup_hero_960.webp 960w, /assets/astrav_automated_rollup_hero_1280.webp 1280w, /assets/astrav_automated_rollup_hero.webp 1590w"
              sizes="(min-width: 1840px) 1040px, (min-width: 1024px) min(960px, calc((100vw - 120px) * 0.58)), (min-width: 640px) min(620px, calc(100vw - 48px)), min(540px, calc(100vw - 32px))"
              type="image/webp"
            />
            <img
              src="/assets/astrav_automated_rollup_hero.webp"
              alt="Astrav Automated Progress Rollups - Live progress monitoring across tasks, projects, and goals"
              width={1590}
              height={989}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="w-full h-auto object-contain select-none [mask-image:linear-gradient(to_right,transparent_0%,black_5%,black_95%,transparent_100%),linear-gradient(to_bottom,transparent_0%,black_5%,black_95%,transparent_100%)] [mask-composite:intersect] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_5%,black_95%,transparent_100%),linear-gradient(to_bottom,transparent_0%,black_5%,black_95%,transparent_100%)] [-webkit-mask-composite:source-in]"
            />
          </picture>
        </motion.div>
      </div>

      {/* Section Divider & Step Flow Header */}
      <div ref={stepsRef} className="text-left w-full max-w-5xl 2xl:max-w-6xl space-y-1 sm:space-y-1.5 mb-4 sm:mb-5 pt-5 sm:pt-6 border-t border-brand-peach/60">
        <motion.h2
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
          animate={stepsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          className="text-2xl min-[375px]:text-3xl sm:text-4xl lg:text-5xl font-extrabold text-espresso tracking-tight font-heading leading-tight text-left break-words"
        >
          Every Task Moves the Bigger Goal <span className="text-brand-orange">Forward.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
          animate={stepsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base lg:text-lg text-terracotta leading-relaxed font-normal max-w-4xl text-left"
        >
          Complete everyday work and watch project and goal progress update automatically.
        </motion.p>
      </div>

      {/* 4 Connected Elements: Tasks → Project → Milestone → Goal (Expanded 1720px Width) */}
      <div className="w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={stepsInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 relative"
        >
          {ROLLUP_STEPS.map((item, index) => {
            const Icon = item.icon;
            const isLast = index === ROLLUP_STEPS.length - 1;

            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className={`relative bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 lg:p-6 min-h-[150px] sm:min-h-[180px] lg:min-h-[205px] border-2 border-brand-peach/80 shadow-warm-md ${item.hoverBorder} hover:shadow-warm-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group`}
              >
                {/* Connector Arrow for Desktop */}
                {!isLast && (
                  <div className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-white border-2 border-brand-peach shadow-warm-md items-center justify-center text-brand-orange group-hover:border-brand-orange/50 transition-colors duration-200">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                )}

                <div>
                  {/* Top row: step, prominent icon, & badge */}
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <div
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center shrink-0 border shadow-2xs transition-all duration-200 group-hover:scale-105 group-hover:shadow-sm ${item.badgeBg} ${item.badgeText}`}
                      >
                        <Icon className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={2} />
                      </div>
                      <span className="text-[11px] sm:text-xs font-mono font-bold text-terracotta-muted/90 bg-surface-tier1 px-2.5 py-1 rounded-full border border-brand-peach/50">
                        STEP 0{item.step}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center font-heading font-extrabold text-[11px] sm:text-xs px-2.5 py-1 rounded-lg transition-colors duration-200 ${item.badgeBg} ${item.badgeText}`}
                    >
                      {item.title}
                    </span>
                  </div>

                  {/* Title and subtitle */}
                  <h3 className={`font-heading font-extrabold text-base sm:text-lg lg:text-xl text-espresso leading-snug ${item.hoverTitle} transition-colors duration-200`}>
                    {item.example}
                  </h3>
                  <p className="text-xs sm:text-sm text-terracotta-muted font-normal mt-0.5 sm:mt-1">
                    {item.subtitle}
                  </p>
                </div>

                {/* Progress bar visual indicator */}
                <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-brand-peach/50">
                  <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5 font-medium">
                    <span className="text-terracotta-muted text-[11px] sm:text-sm font-semibold">Rollup Progress</span>
                    <AnimatedNumber
                      value={item.progress}
                      suffix="%"
                      className="font-heading font-extrabold text-sm sm:text-lg text-espresso tabular-nums"
                    />
                  </div>
                  <div
                    className="relative w-full h-2.5 sm:h-3 overflow-hidden rounded-full bg-surface-tier1 border border-brand-peach/50 p-0.5"
                    role="progressbar"
                    aria-label={`${item.title} Rollup Progress`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={item.progress}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={stepsInView ? { width: `${item.progress}%` } : { width: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.95,
                        delay: shouldReduceMotion ? 0 : 0.16 + index * 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`h-full rounded-full transition-[filter] duration-200 group-hover:brightness-105 ${item.barColor}`}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Informative Flow Indicator Underneath */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
          animate={stepsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.38 }}
          className="mt-3 sm:mt-4 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/90 border border-brand-peach/80 shadow-warm-xs hover:border-brand-orange/40 hover:shadow-warm-sm transition-all duration-200 text-xs sm:text-sm font-semibold text-terracotta">
            <Sparkles className="w-3.5 h-3.5 text-brand-orange shrink-0" />
            <span>Zero manual status reports — every completed item automatically rolls up</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
