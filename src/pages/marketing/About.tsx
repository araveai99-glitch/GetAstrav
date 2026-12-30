import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  Target,
  FolderKanban,
  ListChecks,
  TrendingUp,
  Layers,
  ArrowRight,
  Sparkles,
  Link2,
  Eye,
  Zap,
  CheckCircle2,
  AlertCircle,
  FileQuestion,
  ShieldCheck,
  Check,
  Building2,
  Users,
  Cpu,
} from 'lucide-react';
import { openDemoModal } from '../../components/common/DemoModal';
import { IllustratedCardBadge } from '../../components/common/IllustratedCardBadge';

interface StepRelation {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  example: string;
  icon: React.ElementType;
  accent: string;
  lightBg: string;
  borderColor: string;
  description: string;
}

const STEP_RELATIONS: StepRelation[] = [
  {
    id: 'goals',
    stepNumber: '01',
    title: 'Goals',
    subtitle: 'Strategic Targets',
    example: 'Expand Enterprise Market Reach',
    icon: Target,
    accent: 'text-brand-orange',
    lightBg: 'bg-gradient-to-br from-[#fff4ed] to-[#ffe5d6]',
    borderColor: 'border-brand-orange/25',
    description: 'High-level company objectives defined by executive leadership that anchor organizational purpose.',
  },
  {
    id: 'projects',
    stepNumber: '02',
    title: 'Projects',
    subtitle: 'Dedicated Containers',
    example: 'Q4 Enterprise Security Suite',
    icon: FolderKanban,
    accent: 'text-amber-700',
    lightBg: 'bg-gradient-to-br from-[#fefbf0] via-[#fef6dc] to-[#fdeec0]',
    borderColor: 'border-brand-yellow/35',
    description: 'Cross-functional project containers that bundle milestones, deliverable specs, and pod assets.',
  },
  {
    id: 'tasks',
    stepNumber: '03',
    title: 'Tasks',
    subtitle: 'Everyday Work',
    example: 'Build SAML SSO & RBAC Gateway',
    icon: ListChecks,
    accent: 'text-brand-green',
    lightBg: 'bg-gradient-to-br from-[#edf7f3] to-[#daf1e7]',
    borderColor: 'border-brand-green/25',
    description: 'Action items assigned to pod specialists with deterministic ownership and clear SLA countdowns.',
  },
  {
    id: 'progress',
    stepNumber: '04',
    title: 'Progress',
    subtitle: 'Verifiable Rollup',
    example: '85% Mathematical Rollup',
    icon: TrendingUp,
    accent: 'text-brand-orange',
    lightBg: 'bg-gradient-to-br from-[#fff4ed] to-[#ffe5d6]',
    borderColor: 'border-brand-orange/25',
    description: 'Automatic calculations update company goals as daily deliverables finish, eliminating status meetings.',
  },
];

export const About: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeRelationIndex, setActiveRelationIndex] = useState<number>(0);

  useEffect(() => {
    document.title = 'About Astrav — A Clearer Way to Move Work Forward';
    window.scrollTo(0, 0);
  }, []);

  const activeRelation = STEP_RELATIONS[activeRelationIndex];

  return (
    <div className="w-full max-w-[1720px] 2xl:max-w-[1840px] mx-auto px-4 sm:px-6 lg:px-[60px] pt-[80px] sm:pt-20 lg:pt-16 pb-6 sm:pb-10 flex flex-col space-y-6 sm:space-y-8 selection:bg-brand-orange selection:text-white">
      {/* ==================================================================== */}
      {/* HERO SECTION: Balanced two-column split layout on desktop, stacked on mobile */}
      {/* ==================================================================== */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-7 lg:gap-8 xl:gap-12 w-full">
        {/* Left Column: Heading and Supporting Text */}
        <div className="w-full lg:w-[46%] xl:w-[44%] 2xl:w-[42%] text-left space-y-3 sm:space-y-4 shrink-0">
          <motion.h1
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl min-[360px]:text-[32px] min-[390px]:text-[36px] min-[430px]:text-[40px] sm:text-5xl lg:text-[42px] xl:text-[48px] 2xl:text-[54px] font-extrabold text-espresso tracking-tight font-heading leading-[1.14] text-left"
          >
            A Clearer Way to <br className="hidden sm:inline" />
            <span className="text-brand-orange whitespace-nowrap">Move Work Forward.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-base min-[375px]:text-lg sm:text-xl text-terracotta leading-relaxed font-normal max-w-lg text-left"
          >
            Astrav connects high-level company goals directly to daily team execution, giving founders and teams clear, mathematical progress rather than subjective status reports.
          </motion.p>
        </div>

        {/* Right Column: Prominent About Astrav Supporting Visual */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12, scale: shouldReduceMotion ? 1 : 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="w-full lg:w-[54%] xl:w-[56%] 2xl:w-[58%] flex items-center justify-center lg:justify-end"
        >
          <picture className="block w-full max-w-[540px] sm:max-w-[620px] lg:max-w-[960px] 2xl:max-w-[1040px] overflow-hidden lg:overflow-visible">
            {/* Desktop and Tablet: landscape visual with natural feathering */}
            <source
              media="(min-width: 640px)"
              srcSet="/assets/astrav_about_hero.webp"
              type="image/webp"
            />
            {/* Mobile: dedicated high-clarity mobile visual with natural edge blending */}
            <source
              srcSet="/assets/astrav_about_mobile.webp"
              type="image/webp"
            />
            <img
              src="/assets/astrav_about_hero.png"
              alt="About Astrav - Central company emblem with mission, vision, values, journey panels, and collaborative team scene"
              width={1024}
              height={576}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="w-full h-auto object-contain select-none"
            />
          </picture>
        </motion.div>
      </div>

      {/* Relevant Hero Visual: Goals, Projects, Teams, and Progress in One Connected Workspace */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.99 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="p-4 sm:p-6 lg:p-8 bg-white rounded-3xl border-2 border-brand-peach/80 shadow-warm-md relative overflow-hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6 border-b border-brand-peach/50">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-[24px] min-[375px]:text-[26px] sm:text-2xl font-heading font-extrabold text-espresso"
            >
              The Four Pillars of Connected Execution
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm sm:text-base text-terracotta mt-1"
            >
              Every level in Astrav maps directly to the next, forming an unbroken bridge from vision to deliverable.
            </motion.p>
          </div>
          <span className="text-xs font-mono font-bold text-brand-orange bg-brand-orange-light px-3 py-1 rounded-full border border-brand-orange/30 self-start sm:self-auto">
            Single Source of Truth
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Card 1: Goals */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            className="p-4.5 min-[375px]:p-5 sm:p-6 rounded-2xl bg-surface-ambient/50 border border-brand-peach/80 hover:bg-white shadow-[0_4px_16px_-4px_rgba(241,94,28,0.06)] hover:shadow-warm-md hover:-translate-y-1 hover:border-brand-orange/40 transition-all duration-300 flex flex-col justify-between group min-w-0 cursor-pointer"
          >
            <div className="space-y-3.5 sm:space-y-4">
              <div className="flex items-center justify-between gap-3 min-w-0">
                <div className="transition-transform duration-200 group-hover:scale-105">
                  <IllustratedCardBadge variant="goal" size="md" stepNumber="01" />
                </div>
                <span className="text-xs font-mono font-bold text-terracotta-muted px-2.5 py-0.5 rounded-full bg-surface-tier1 border border-brand-peach/50 shrink-0 max-w-[65%] truncate sm:max-w-none sm:whitespace-nowrap">
                  STRATEGY
                </span>
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-[18px] sm:text-xl text-espresso mb-1.5 group-hover:text-brand-orange transition-colors duration-200">
                  Company Goals
                </h3>
                <p className="text-sm sm:text-base text-terracotta leading-relaxed">
                  Strategic targets set by executive leadership give every initiative a clear purpose and measurable weight.
                </p>
              </div>
            </div>
            <div className="mt-4 sm:mt-5 pt-3 border-t border-brand-peach/40 flex items-center justify-between text-xs font-mono text-terracotta-muted">
              <span>Cascade Weight</span>
              <span className="font-bold text-brand-orange">Top Level</span>
            </div>
          </motion.div>

          {/* Card 2: Project Containers */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            className="p-4.5 min-[375px]:p-5 sm:p-6 rounded-2xl bg-surface-ambient/50 border border-brand-peach/80 hover:bg-white shadow-[0_4px_16px_-4px_rgba(241,94,28,0.06)] hover:shadow-warm-md hover:-translate-y-1 hover:border-amber-400/40 transition-all duration-300 flex flex-col justify-between group min-w-0 cursor-pointer"
          >
            <div className="space-y-3.5 sm:space-y-4">
              <div className="flex items-center justify-between gap-3 min-w-0">
                <div className="transition-transform duration-200 group-hover:scale-105">
                  <IllustratedCardBadge variant="projects" size="md" stepNumber="02" />
                </div>
                <span className="text-xs font-mono font-bold text-terracotta-muted px-2.5 py-0.5 rounded-full bg-surface-tier1 border border-brand-peach/50 shrink-0 max-w-[65%] truncate sm:max-w-none sm:whitespace-nowrap">
                  CONTAINER
                </span>
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-[18px] sm:text-xl text-espresso mb-1.5 group-hover:text-amber-800 transition-colors duration-200">
                  Project Containers
                </h3>
                <p className="text-sm sm:text-base text-terracotta leading-relaxed">
                  Dedicated workspaces group milestones, architectural specs, and deliverables into one unified home.
                </p>
              </div>
            </div>
            <div className="mt-4 sm:mt-5 pt-3 border-t border-brand-peach/40 flex items-center justify-between text-xs font-mono text-terracotta-muted">
              <span>Scoped Assets</span>
              <span className="font-bold text-amber-700">All-in-One</span>
            </div>
          </motion.div>

          {/* Card 3: Autonomous Pods */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            className="p-4.5 min-[375px]:p-5 sm:p-6 rounded-2xl bg-surface-ambient/50 border border-brand-peach/80 hover:bg-white shadow-[0_4px_16px_-4px_rgba(241,94,28,0.06)] hover:shadow-warm-md hover:-translate-y-1 hover:border-brand-green/40 transition-all duration-300 flex flex-col justify-between group min-w-0 cursor-pointer"
          >
            <div className="space-y-3.5 sm:space-y-4">
              <div className="flex items-center justify-between gap-3 min-w-0">
                <div className="transition-transform duration-200 group-hover:scale-105">
                  <IllustratedCardBadge variant="teams" size="md" stepNumber="03" />
                </div>
                <span className="text-xs font-mono font-bold text-terracotta-muted px-2.5 py-0.5 rounded-full bg-surface-tier1 border border-brand-peach/50 shrink-0 max-w-[65%] truncate sm:max-w-none sm:whitespace-nowrap">
                  EXECUTION
                </span>
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-[18px] sm:text-xl text-espresso mb-1.5 group-hover:text-brand-green transition-colors duration-200">
                  Autonomous Pods
                </h3>
                <p className="text-sm sm:text-base text-terracotta leading-relaxed">
                  Designers and engineers focus on everyday deliverables with deterministic ownership and clear SLA countdowns.
                </p>
              </div>
            </div>
            <div className="mt-4 sm:mt-5 pt-3 border-t border-brand-peach/40 flex items-center justify-between text-xs font-mono text-terracotta-muted">
              <span>Handoff Latency</span>
              <span className="font-bold text-brand-green">Zero Friction</span>
            </div>
          </motion.div>

          {/* Card 4: Live Rollups */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            className="p-4.5 min-[375px]:p-5 sm:p-6 rounded-2xl bg-surface-ambient/50 border border-brand-peach/80 hover:bg-white shadow-[0_4px_16px_-4px_rgba(241,94,28,0.06)] hover:shadow-warm-md hover:-translate-y-1 hover:border-brand-orange/40 transition-all duration-300 flex flex-col justify-between group min-w-0 cursor-pointer"
          >
            <div className="space-y-3.5 sm:space-y-4">
              <div className="flex items-center justify-between gap-3 min-w-0">
                <div className="transition-transform duration-200 group-hover:scale-105">
                  <IllustratedCardBadge variant="progress" size="md" stepNumber="04" />
                </div>
                <span className="text-xs font-mono font-bold text-terracotta-muted px-2.5 py-0.5 rounded-full bg-surface-tier1 border border-brand-peach/50 shrink-0 max-w-[65%] truncate sm:max-w-none sm:whitespace-nowrap">
                  FEEDBACK
                </span>
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-[18px] sm:text-xl text-espresso mb-1.5 group-hover:text-brand-orange transition-colors duration-200">
                  Live Rollups
                </h3>
                <p className="text-sm sm:text-base text-terracotta leading-relaxed">
                  Completed work calculates progress automatically, bubbling up to company goals without manual status chase.
                </p>
              </div>
            </div>
            <div className="mt-4 sm:mt-5 pt-3 border-t border-brand-peach/40 flex items-center justify-between text-xs font-mono text-terracotta-muted">
              <span>Status Calculation</span>
              <span className="font-bold text-brand-orange">100% Automated</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
      {/* Section 2: The Problem We Solve */}
      <div className="space-y-4 sm:space-y-5">
        <div className="text-left w-full max-w-5xl space-y-1.5 sm:space-y-2">
          <motion.h2
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-[26px] min-[375px]:text-[28px] sm:text-3xl lg:text-4xl font-heading font-extrabold text-espresso tracking-tight text-left"
          >
            The Problem <span className="text-brand-orange">We Solve.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-terracotta leading-relaxed max-w-3xl text-left"
          >
            Modern high-growth teams struggle when everyday execution becomes separated from high-level company goals.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {/* Problem Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            className="p-5 sm:p-6 bg-white rounded-3xl border-2 border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-amber-400/50 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
          >
            <div>
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#fefbf0] via-[#fef6dc] to-[#fdeec0] border border-brand-yellow/40 text-amber-700 flex items-center justify-center mb-4 shadow-xs transition-transform duration-200 group-hover:scale-105">
                <FileQuestion className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
              </div>
              <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 uppercase mb-2.5 inline-block">
                Context Scattering
              </span>
              <h3 className="font-heading font-extrabold text-[19px] sm:text-xl text-espresso mb-2 group-hover:text-amber-800 transition-colors duration-200">
                Work Scattered Across Disconnected Tools
              </h3>
              <p className="text-base text-terracotta leading-relaxed">
                Critical context gets lost between isolated wikis, scattered chat threads, and ticket queues, leaving builders constantly guessing what to prioritize next.
              </p>
            </div>
            <div className="mt-5 pt-3.5 border-t border-brand-peach/40 flex items-center justify-between text-xs font-mono text-amber-700 font-bold">
              <span>Astrav Remedy:</span>
              <span className="text-brand-green">Unified Project Containers</span>
            </div>
          </motion.div>

          {/* Problem Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            className="p-5 sm:p-6 bg-white rounded-3xl border-2 border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-brand-orange/50 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
          >
            <div>
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#fff4ed] to-[#ffe5d6] border border-brand-orange/30 text-brand-orange flex items-center justify-center mb-4 shadow-xs transition-transform duration-200 group-hover:scale-105">
                <AlertCircle className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
              </div>
              <span className="text-xs font-mono font-bold text-brand-orange bg-brand-orange-light px-2.5 py-0.5 rounded-full border border-brand-orange/30 uppercase mb-2.5 inline-block">
                Phantom Progress
              </span>
              <h3 className="font-heading font-extrabold text-[19px] sm:text-xl text-espresso mb-2 group-hover:text-brand-orange transition-colors duration-200">
                Subjective Estimates Masking Delays
              </h3>
              <p className="text-base text-terracotta leading-relaxed">
                Self-reported completion percentages create phantom velocity, resulting in sudden panic and missed milestones when deliverables near launch dates.
              </p>
            </div>
            <div className="mt-5 pt-3.5 border-t border-brand-peach/40 flex items-center justify-between text-xs font-mono text-brand-orange font-bold">
              <span>Astrav Remedy:</span>
              <span className="text-brand-green">Automated Mathematical Rollups</span>
            </div>
          </motion.div>

          {/* Problem Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.19, ease: [0.22, 1, 0.36, 1] }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            className="p-5 sm:p-6 bg-white rounded-3xl border-2 border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-brand-green/50 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
          >
            <div>
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#edf7f3] to-[#daf1e7] border border-brand-green/30 text-brand-green flex items-center justify-center mb-4 shadow-xs transition-transform duration-200 group-hover:scale-105">
                <Eye className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
              </div>
              <span className="text-xs font-mono font-bold text-brand-green bg-brand-green-light px-2.5 py-0.5 rounded-full border border-brand-green/30 uppercase mb-2.5 inline-block">
                Status Meeting Overhead
              </span>
              <h3 className="font-heading font-extrabold text-[19px] sm:text-xl text-espresso mb-2 group-hover:text-brand-green transition-colors duration-200">
                Leaders Chasing Constant Status Updates
              </h3>
              <p className="text-base text-terracotta leading-relaxed">
                Founders and executives burn valuable hours in recurring alignment syncs instead of glancing at verified ground truth across every department.
              </p>
            </div>
            <div className="mt-5 pt-3.5 border-t border-brand-peach/40 flex items-center justify-between text-xs font-mono text-brand-green font-bold">
              <span>Astrav Remedy:</span>
              <span className="text-brand-green">Live Executive Telemetry</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Section 3: How Astrav Helps (Interactive Alignment Hierarchy) */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.99 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="p-4 sm:p-6 lg:p-8 bg-white rounded-3xl border-2 border-brand-peach/80 shadow-warm-md space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-brand-peach/50">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-[26px] min-[375px]:text-[28px] sm:text-3xl font-heading font-extrabold text-espresso"
            >
              The Alignment Hierarchy: Vision to Execution
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm sm:text-base text-terracotta mt-1 max-w-2xl"
            >
              Tap any level below to inspect how company targets decompose into deliverables and mathematically bubble back up into verified progress.
            </motion.p>
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm font-heading font-bold text-brand-orange bg-surface-ambient px-4 py-2 rounded-full border border-brand-peach/60 shrink-0 self-start lg:self-auto">
            <Sparkles className="w-4 h-4 text-brand-orange" />
            <span>Mathematical Ground Truth</span>
          </div>
        </div>

        {/* 4 Interactive Sequence Cards: Goals → Projects → Tasks → Progress */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEP_RELATIONS.map((rel, idx) => {
            const isActive = activeRelationIndex === idx;
            const badgeVariant = rel.id === 'goals' ? 'goal' : rel.id === 'projects' ? 'projects' : rel.id === 'tasks' ? 'tasks' : 'progress';

            return (
              <motion.button
                key={rel.id}
                type="button"
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12, scale: shouldReduceMotion ? 1 : 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.12 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                onClick={() => setActiveRelationIndex(idx)}
                className={`p-4 sm:p-5 rounded-2xl border-2 text-left transition-all duration-300 cursor-pointer select-none flex flex-col justify-between group ${
                  isActive
                    ? 'bg-brand-orange-light/40 border-brand-orange shadow-warm-md scale-[1.01]'
                    : 'bg-surface-ambient/40 border-brand-peach/60 hover:border-brand-peach hover:bg-white shadow-2xs hover:-translate-y-0.5 hover:shadow-warm-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-3.5">
                  <div className="transition-transform duration-200 group-hover:scale-105">
                    <IllustratedCardBadge variant={badgeVariant as any} size="md" stepNumber={rel.stepNumber} />
                  </div>
                  <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full transition-colors duration-200 ${isActive ? 'bg-brand-orange text-white' : 'bg-surface-tier1 text-terracotta-muted border border-brand-peach/50'}`}>
                    {isActive ? 'ACTIVE' : `L-${rel.stepNumber}`}
                  </span>
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-lg sm:text-xl text-espresso mb-1 group-hover:text-brand-orange transition-colors duration-200">
                    {rel.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-terracotta-muted leading-snug">
                    {rel.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Dynamic Context Canvas */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRelation.id}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8, scale: shouldReduceMotion ? 1 : 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8, scale: shouldReduceMotion ? 1 : 0.99 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="p-5 sm:p-6 bg-surface-ambient rounded-2xl border border-brand-peach/60 space-y-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-3.5 border-b border-brand-peach/50">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white border border-brand-peach/60 flex items-center justify-center text-brand-orange shadow-warm-2xs shrink-0">
                  <activeRelation.icon className="w-5.5 h-5.5 sm:w-6 sm:h-6 stroke-[2]" />
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-lg sm:text-xl text-espresso">
                    Level {activeRelation.stepNumber}: {activeRelation.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-terracotta font-mono font-semibold">
                    Example Anchor: {activeRelation.example}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-heading font-bold text-brand-green bg-brand-green-light px-3.5 py-1 rounded-full border border-brand-green/30">
                <CheckCircle2 className="w-4 h-4" />
                Connected Ground Truth Link
              </span>
            </div>

            <p className="text-base sm:text-lg text-terracotta leading-relaxed font-normal">
              {activeRelation.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Section 4: Operating Architecture (How Modern Companies Execute with Astrav) */}
      <div className="space-y-4 sm:space-y-5">
        <div className="text-left w-full max-w-5xl space-y-1.5 sm:space-y-2">
          <motion.h2
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-[26px] min-[375px]:text-[28px] sm:text-3xl lg:text-4xl font-heading font-extrabold text-espresso tracking-tight text-left"
          >
            Built for Engineering & Executive <span className="text-brand-orange">Harmony.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-terracotta leading-relaxed max-w-3xl text-left"
          >
            Astrav replaces chaotic handoffs and fragmented spreadsheets with deterministic architecture that scales from seed-stage founders to multi-pod enterprises.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {/* Pillar 1 */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            className="p-5 sm:p-6 lg:p-7 bg-white rounded-3xl border-2 border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-brand-orange/40 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
          >
            <div>
              <div className="mb-4 transition-transform duration-200 group-hover:scale-105 origin-left">
                <IllustratedCardBadge variant="projects" size="md" />
              </div>
              <h3 className="font-heading font-extrabold text-[19px] sm:text-xl text-espresso mb-2 group-hover:text-brand-orange transition-colors duration-200">
                Deterministic Pod Workspaces
              </h3>
              <p className="text-base text-terracotta leading-relaxed mb-4">
                Engineers, product designers, and leads collaborate directly inside project containers. Work moves from spec to pull request with zero handoff latency.
              </p>
            </div>
            <div className="pt-4 border-t border-brand-peach/40 flex items-center gap-2 text-xs font-mono text-terracotta-muted font-bold">
              <Check className="w-4 h-4 text-brand-green" /> Single Mission Team Containers
            </div>
          </motion.div>

          {/* Pillar 2 */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            className="p-5 sm:p-6 lg:p-7 bg-white rounded-3xl border-2 border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-brand-green/40 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
          >
            <div>
              <div className="mb-4 transition-transform duration-200 group-hover:scale-105 origin-left">
                <IllustratedCardBadge variant="progress" size="md" />
              </div>
              <h3 className="font-heading font-extrabold text-[19px] sm:text-xl text-espresso mb-2 group-hover:text-brand-green transition-colors duration-200">
                Mathematical Rollup Engine
              </h3>
              <p className="text-base text-terracotta leading-relaxed mb-4">
                Completed deliverables instantly recalculate project completion and milestone health. Company OKRs reflect real progress without manual status decks.
              </p>
            </div>
            <div className="pt-4 border-t border-brand-peach/40 flex items-center gap-2 text-xs font-mono text-terracotta-muted font-bold">
              <Check className="w-4 h-4 text-brand-green" /> Automated Mathematical Precision
            </div>
          </motion.div>

          {/* Pillar 3 */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.19, ease: [0.22, 1, 0.36, 1] }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            className="p-5 sm:p-6 lg:p-7 bg-white rounded-3xl border-2 border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-brand-yellow/40 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
          >
            <div>
              <div className="mb-4 transition-transform duration-200 group-hover:scale-105 origin-left">
                <IllustratedCardBadge variant="governance" size="md" />
              </div>
              <h3 className="font-heading font-extrabold text-[19px] sm:text-xl text-espresso mb-2 group-hover:text-amber-800 transition-colors duration-200">
                Enterprise Trust & Governance
              </h3>
              <p className="text-base text-terracotta leading-relaxed mb-4">
                Least-privilege RBAC, SOC2-aligned audit logging, and row-level security isolate sensitive strategic targets while giving contractors clean container scopes.
              </p>
            </div>
            <div className="pt-4 border-t border-brand-peach/40 flex items-center gap-2 text-xs font-mono text-terracotta-muted font-bold">
              <ShieldCheck className="w-4 h-4 text-brand-green" /> Composable Enterprise RBAC
            </div>
          </motion.div>
        </div>
      </div>

      {/* Section 5: Final CTA */}
      <section className="pt-0">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl bg-gradient-to-r from-[#fffbf7] via-[#fff5ee] to-[#fef2e8] p-6 sm:p-8 md:p-10 border-2 border-brand-peach/80 shadow-warm-lg text-center relative overflow-hidden"
        >
          <div className="max-w-3xl mx-auto space-y-5 relative z-10">
            <span className="text-xs font-mono font-bold text-brand-orange bg-brand-orange-light px-3 py-1 rounded-full border border-brand-orange/30 inline-block">
              ALIGN YOUR ENTIRE COMPANY
            </span>
            <h2 className="text-[28px] min-[375px]:text-[32px] sm:text-4xl lg:text-5xl font-heading font-extrabold text-espresso tracking-tight leading-tight">
              Bring Your Work Together <span className="text-brand-orange">with Astrav.</span>
            </h2>
            <p className="text-base sm:text-lg text-terracotta leading-relaxed font-normal max-w-2xl mx-auto">
              Connect high-level strategy to daily team execution and experience clear, mathematical progress without status meetings.
            </p>
            <div className="pt-1 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
              <motion.button
                type="button"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                onClick={openDemoModal}
                className="group btn-brand-primary px-8 py-3.5 text-base font-heading font-bold shadow-md shadow-brand-orange/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span>Book an Executive Demo</span>
                <ArrowRight className="w-4.5 h-4.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </motion.button>
              <motion.div whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}>
                <Link
                  to="/contact"
                  className="btn-brand-secondary px-7 py-3.5 text-base font-heading font-bold shadow-warm-xs hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 inline-flex items-center gap-2"
                >
                  <span>Contact Enterprise Team</span>
                </Link>
              </motion.div>
            </div>
            <div className="pt-3 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-mono text-terracotta-muted">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-brand-green" /> SOC2 Type II Aligned</span>
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-brand-green" /> Automated Rollup Telemetry</span>
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-brand-green" /> Guided Enterprise Onboarding</span>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
