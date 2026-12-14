import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion';
import { CheckSquare, FolderGit2, Flag, Target, ArrowRight, Sparkles } from 'lucide-react';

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
  },
];

export const RollupHeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.05 });
  const shouldReduceMotion = useReducedMotion();

  // Staggered node animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 12, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative pt-[86px] sm:pt-[92px] lg:pt-20 pb-6 sm:pb-8 lg:pb-10 px-4 sm:px-6 lg:px-[60px] max-w-[1720px] 2xl:max-w-[1840px] mx-auto overflow-hidden w-full"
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
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-8 xl:gap-12 mb-8 sm:mb-12 lg:mb-16 w-full">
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
          <picture className="block w-full max-w-[540px] sm:max-w-[620px] lg:max-w-[960px] 2xl:max-w-[1040px] rounded-2xl sm:rounded-3xl lg:rounded-none overflow-hidden lg:overflow-visible">
            {/* Desktop & Tablet: landscape composition with natural edge blending */}
            <source
              media="(min-width: 640px)"
              srcSet="/assets/astrav_automated_rollup_hero_768.webp 768w, /assets/astrav_automated_rollup_hero_960.webp 960w, /assets/astrav_automated_rollup_hero_1280.webp 1280w, /assets/astrav_automated_rollup_hero.webp 1920w"
              sizes="(min-width: 1840px) 998px, (min-width: 1024px) calc((100vw - 120px) * 0.58), (min-width: 668px) 620px, calc(100vw - 48px)"
              type="image/webp"
            />
            {/* Mobile: dedicated high-clarity retina mobile visual with rounded corners */}
            <source
              srcSet="/assets/astrav_automated_rollup_mobile_480.webp 480w, /assets/astrav_automated_rollup_mobile_768.webp 768w, /assets/astrav_automated_rollup_mobile.webp 1200w"
              sizes="(min-width: 572px) 540px, calc(100vw - 32px)"
              type="image/webp"
            />
            <img
              src="/assets/astrav_automated_rollup_hero.png"
              srcSet="/assets/astrav_automated_rollup_hero.png 1920w"
              sizes="(min-width: 1840px) 998px, (min-width: 1024px) calc((100vw - 120px) * 0.58), (min-width: 668px) 620px, calc(100vw - 48px)"
              alt="Astrav Automated Progress Rollups - Live progress monitoring across tasks, projects, and goals"
              width={1920}
              height={1223}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="w-full h-auto object-contain select-none"
            />
          </picture>
        </motion.div>
      </div>

      {/* Section Divider & Step Flow Header */}
      <div className="text-left w-full max-w-5xl 2xl:max-w-6xl space-y-1 sm:space-y-2 mb-4 sm:mb-6 pt-6 sm:pt-8 border-t border-brand-peach/60">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="text-2xl min-[375px]:text-3xl sm:text-4xl lg:text-5xl font-extrabold text-espresso tracking-tight font-heading leading-tight text-left break-words"
        >
          Every Task Moves the Bigger Goal <span className="text-brand-orange">Forward.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.35, delay: 0.12 }}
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
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-7 relative"
        >
          {ROLLUP_STEPS.map((item, index) => {
            const Icon = item.icon;
            const isLast = index === ROLLUP_STEPS.length - 1;

            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="relative bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 min-h-[160px] sm:min-h-[200px] lg:min-h-[240px] border-2 border-brand-peach/80 shadow-warm-md hover:shadow-warm-xl transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Connector Arrow for Desktop */}
                {!isLast && (
                  <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white border-2 border-brand-peach shadow-warm-md items-center justify-center text-brand-orange hover:scale-110 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}

                <div>
                  {/* Top row: step, prominent icon, & badge */}
                  <div className="flex items-center justify-between mb-3.5 sm:mb-5">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <div
                        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 border shadow-2xs ${item.badgeBg} ${item.badgeText}`}
                      >
                        <Icon className="w-5.5 h-5.5 sm:w-6 sm:h-6" strokeWidth={2} />
                      </div>
                      <span className="text-[11px] sm:text-xs font-mono font-bold text-terracotta-muted/90 bg-surface-tier1 px-2.5 py-1 rounded-full border border-brand-peach/50">
                        STEP 0{item.step}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center font-heading font-extrabold text-[11px] sm:text-xs px-2.5 py-1 rounded-lg ${item.badgeBg} ${item.badgeText}`}
                    >
                      {item.title}
                    </span>
                  </div>

                  {/* Title and subtitle */}
                  <h3 className="font-heading font-extrabold text-base sm:text-xl lg:text-2xl text-espresso leading-snug group-hover:text-brand-orange transition-colors">
                    {item.example}
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-base text-terracotta-muted font-normal mt-0.5 sm:mt-1.5">
                    {item.subtitle}
                  </p>
                </div>

                {/* Progress bar visual indicator */}
                <div className="mt-3.5 sm:mt-6 pt-2.5 sm:pt-4 border-t border-brand-peach/50">
                  <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5 sm:mb-2 font-medium">
                    <span className="text-terracotta-muted text-[11px] sm:text-sm font-semibold">Rollup Progress</span>
                    <span className="font-heading font-extrabold text-sm sm:text-lg text-espresso">
                      {item.progress}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 sm:h-3.5 rounded-full bg-surface-tier1 overflow-hidden border border-brand-peach/50 p-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={
                        isInView
                          ? { width: `${item.progress}%` }
                          : { width: 0 }
                      }
                      transition={{
                        duration: 0.65,
                        delay: 0.15 + index * 0.1,
                        ease: 'easeOut',
                      }}
                      className={`h-full rounded-full ${item.barColor}`}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Informative Flow Indicator Underneath */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.35, delay: 0.5 }}
          className="mt-3 sm:mt-4 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/90 border border-brand-peach/80 shadow-warm-xs text-xs sm:text-sm font-semibold text-terracotta">
            <Sparkles className="w-3.5 h-3.5 text-brand-orange shrink-0" />
            <span>Zero manual status reports — every completed item automatically rolls up</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
