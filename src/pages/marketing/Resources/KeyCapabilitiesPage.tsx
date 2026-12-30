import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  Target,
  Layers,
  TrendingUp,
  Users,
  ArrowRight,
  CheckCircle2,
  Zap,
  Activity,
  GitBranch,
  ShieldAlert,
  Clock,
  LayoutGrid,
  Check,
  AlertTriangle,
  HelpCircle,
} from 'lucide-react';
import { openDemoModal } from '../../../components/common/DemoModal';
import { IllustratedCardBadge } from '../../../components/common/IllustratedCardBadge';

interface CapabilityData {
  id: string;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  benefit: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  borderColor: string;
  bgLight: string;
}

const ReloadingPercent: React.FC<{
  value: number;
  active: boolean;
  suffix?: string;
  className?: string;
}> = ({ value, active, suffix = '%', className = '' }) => {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);
  const currentRef = useRef(reduce ? value : 0);

  useEffect(() => {
    if (reduce) {
      currentRef.current = value;
      setDisplay(value);
      return;
    }

    if (!active) {
      currentRef.current = 0;
      setDisplay(0);
      return;
    }

    const from = currentRef.current;
    const to = value;
    if (from === to) return;

    let frame = 0;
    const start = performance.now();
    const duration = 650;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(from + (to - from) * eased);
      currentRef.current = next;
      setDisplay(next);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        currentRef.current = to;
        setDisplay(to);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, active, reduce]);

  return <span className={`tabular-nums ${className}`}>{display}{suffix}</span>;
};

export const KeyCapabilitiesPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Key Capabilities — Astrav';
    window.scrollTo(0, 0);
  }, []);

  const shouldReduceMotion = useReducedMotion();

  // Section A: 4 Core Capabilities
  const sectionARef = useRef<HTMLElement>(null);
  const isSectionAInView = useInView(sectionARef, { once: true, amount: 0.12 });
  const card3BarRef = useRef<HTMLDivElement>(null);
  const isCard3BarInView = useInView(card3BarRef, { once: false, amount: 0.35 });
  const card4RadarRef = useRef<HTMLDivElement>(null);
  const isCard4RadarInView = useInView(card4RadarRef, { once: false, amount: 0.35 });
  const [hoveredCard3Bar, setHoveredCard3Bar] = useState(false);

  // Section B: Capability Map (Hub & Spokes)
  const sectionBRef = useRef<HTMLElement>(null);
  const isSectionBInView = useInView(sectionBRef, { once: true, amount: 0.15 });
  const [selectedCapability, setSelectedCapability] = useState<string>('planning');

  // Section C: Before & After Diagram
  const sectionCRef = useRef<HTMLElement>(null);
  const isSectionCInView = useInView(sectionCRef, { once: true, amount: 0.15 });
  const [activeTab, setActiveTab] = useState<'both' | 'before' | 'after'>('both');

  // Interactive Card 3 state (Automatic Progress demo)
  const [autoTasks, setAutoTasks] = useState([
    { id: 1, name: 'Scope Definition', done: true, weight: 25 },
    { id: 2, name: 'Core Engine Build', done: true, weight: 35 },
    { id: 3, name: 'Security Verification', done: false, weight: 40 },
  ]);

  const toggleAutoTask = (id: number) => {
    setAutoTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const calculatedProgress = autoTasks.reduce(
    (acc, t) => acc + (t.done ? t.weight : 0),
    0
  );

  // 4 Core Capabilities metadata
  const CAPABILITIES: CapabilityData[] = [
    {
      id: 'planning',
      number: '01',
      title: 'Goal Planning',
      tagline: 'Set clear goals and turn them into manageable work.',
      summary:
        'Define overarching strategic goals and decompose them seamlessly into concrete milestones, projects, and daily tasks that every team member understands.',
      benefit: 'Eliminates ambiguity so everyone works toward the same North Star.',
      icon: Target,
      accentColor: '#f15e1c',
      borderColor: 'border-brand-orange/30',
      bgLight: 'bg-brand-orange-light',
    },
    {
      id: 'connected',
      number: '02',
      title: 'Connected Work',
      tagline: 'Keep projects, milestones, and tasks linked together.',
      summary:
        'No isolated tasks or disconnected spreadsheets. Every daily commit and subtask is linked directly up to a milestone and an active strategic goal.',
      benefit: 'No piece of work gets forgotten or decoupled from core outcomes.',
      icon: Layers,
      accentColor: '#2e936f',
      borderColor: 'border-brand-green/30',
      bgLight: 'bg-brand-green-light',
    },
    {
      id: 'rollups',
      number: '03',
      title: 'Automatic Progress',
      tagline: 'See overall progress update as work gets completed.',
      summary:
        'When tasks are checked off, progress rolls up deterministically through milestones and projects to your highest-level goal. Zero manual spreadsheets required.',
      benefit: 'Saves 3+ hours per week of manual status reporting across teams.',
      icon: TrendingUp,
      accentColor: '#fab60a',
      borderColor: 'border-amber-400/40',
      bgLight: 'bg-amber-50',
    },
    {
      id: 'visibility',
      number: '04',
      title: 'Team Visibility',
      tagline: 'Understand what is moving forward and what needs attention.',
      summary:
        'Give leaders and team members an honest, real-time pulse of execution. Spot bottlenecks and delays early before they affect your launch date.',
      benefit: 'Replaces guessing and status meetings with live, verified data.',
      icon: Users,
      accentColor: '#f15e1c',
      borderColor: 'border-brand-peach',
      bgLight: 'bg-surface-tier1',
    },
  ];

  const currentCap =
    CAPABILITIES.find((c) => c.id === selectedCapability) || CAPABILITIES[0];

  return (
    <div className="w-full min-h-screen bg-surface-ambient text-espresso flex flex-col">
      {/* 1. HERO SECTION: Two-column layout on desktop, stacked on mobile */}
      <section className="relative pt-[88px] sm:pt-24 lg:pt-20 pb-4 sm:pb-6 lg:pb-8 px-4 sm:px-6 lg:px-8 xl:px-10 max-w-[1520px] 2xl:max-w-[1600px] mx-auto w-full text-left">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-8 xl:gap-12 w-full">
          {/* Left Column: Heading and Supporting Text */}
          <div className="w-full lg:w-[46%] xl:w-[44%] 2xl:w-[42%] text-left space-y-3 sm:space-y-4 shrink-0">
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: 'easeOut' }}
              className="font-heading font-extrabold text-3xl min-[360px]:text-[32px] min-[390px]:text-[36px] min-[430px]:text-[40px] sm:text-5xl lg:text-[42px] xl:text-[48px] 2xl:text-[54px] text-espresso tracking-tight text-left leading-[1.14]"
            >
              Everything You Need to Keep{' '}
              <span className="text-brand-orange whitespace-nowrap">Work Moving.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: 'easeOut' }}
              className="text-terracotta text-base min-[375px]:text-lg sm:text-xl max-w-lg text-left font-normal leading-relaxed"
            >
              Bring goals, projects, tasks, and progress together in one clear workspace.
            </motion.p>
          </div>

          {/* Right Column: Prominent 3D Command Hub Supporting Visual */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            className="w-full lg:w-[54%] xl:w-[56%] 2xl:w-[58%] flex items-center justify-center lg:justify-end"
          >
            <picture className="block w-full max-w-[540px] sm:max-w-[620px] lg:max-w-[960px] 2xl:max-w-[1040px] overflow-hidden lg:overflow-visible">
              {/* Desktop and Tablet: landscape 3D command hub visual with natural feathering */}
              <source
                media="(min-width: 640px)"
                srcSet="/assets/astrav_key_capabilities_hero.webp"
                type="image/webp"
              />
              {/* Mobile: dedicated high-clarity mobile visual with natural edge blending */}
              <source
                srcSet="/assets/astrav_key_capabilities_mobile.webp"
                type="image/webp"
              />
              <img
                src="/assets/astrav_key_capabilities_hero.png"
                alt="Astrav Key Capabilities - 3D Command Hub centralizing goals, projects, tasks, timelines, team visibility, and progress rollups"
                width={1920}
                height={1080}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="w-full h-auto object-contain select-none"
              />
            </picture>
          </motion.div>
        </div>
      </section>

      {/* 2. SECTION A: FOUR CORE CAPABILITIES */}
      <section
        ref={sectionARef}
        className="pt-4 sm:pt-6 pb-4 sm:pb-6 px-4 sm:px-6 lg:px-8 xl:px-10 max-w-[1520px] 2xl:max-w-[1600px] mx-auto w-full text-left"
      >
        <div className="text-left w-full max-w-4xl mb-6 sm:mb-8 space-y-1.5 sm:space-y-2">
          <motion.h2
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={isSectionAInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading font-extrabold text-[26px] min-[375px]:text-[28px] sm:text-3xl text-espresso text-left"
          >
            Four Core Capabilities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            animate={isSectionAInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-terracotta text-left"
          >
            Designed to bridge the gap between high-level ambition and ground-level execution.
          </motion.p>
        </div>

        {/* 4 Balanced Cards with Unique Animated Visuals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 items-stretch w-full">
          {/* CARD 1: Goal Planning */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={
              isSectionAInView || shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: shouldReduceMotion ? 0 : 16 }
            }
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            className="w-full bg-white rounded-3xl p-4.5 min-[375px]:p-5 sm:p-7 border border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-brand-orange/40 transition-all duration-300 flex flex-col justify-between group min-w-0 cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3.5 sm:mb-4 min-w-0">
                <div className="transition-transform duration-200 group-hover:scale-105">
                  <IllustratedCardBadge variant="goal" size="md" stepNumber="01" />
                </div>
                <span className="text-xs font-mono font-bold text-brand-orange bg-brand-orange-light px-2.5 sm:px-3 py-1 rounded-full border border-brand-orange/30 shrink-0 max-w-[65%] truncate sm:max-w-none sm:whitespace-nowrap">
                  PILLAR 01
                </span>
              </div>

              <h3 className="font-heading font-extrabold text-[19px] sm:text-2xl text-espresso mb-1 group-hover:text-brand-orange transition-colors duration-200">
                Goal Planning
              </h3>
              <p className="text-sm sm:text-base font-semibold text-brand-orange mb-2 sm:mb-3">
                Set clear goals and turn them into manageable work.
              </p>
              <p className="text-sm sm:text-base text-terracotta leading-relaxed mb-4 sm:mb-6">
                Break complex quarterly strategies into actionable milestones with clear ownership and measurable deliverables.
              </p>

              {/* Unique Visual 1: Goal Hierarchy & Decomposition */}
              <div className="bg-surface-ambient rounded-2xl p-3 sm:p-4 border border-brand-peach/60 space-y-2.5 transition-colors duration-200 group-hover:bg-surface-tier1/60">
                <div className="text-xs font-mono font-bold text-terracotta-muted uppercase tracking-wider mb-1 flex items-center justify-between">
                  <span>Goal Decomposition</span>
                  <span className="text-brand-orange font-semibold">Active</span>
                </div>

                {/* Top Node: North Star */}
                <div className="p-2.5 sm:p-3 bg-white rounded-xl border border-brand-orange/40 shadow-xs flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-orange shrink-0" />
                    <span className="text-xs min-[375px]:text-sm font-heading font-bold text-espresso truncate">
                      Q3 North Star: Enterprise Expansion
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-brand-orange bg-brand-orange-light px-2 py-0.5 rounded-md shrink-0 ml-2">
                    Top Goal
                  </span>
                </div>

                {/* Animated Connector Stems */}
                <div className="relative pl-4 sm:pl-5 space-y-2 border-l-2 border-dashed border-brand-orange/40 ml-2.5 sm:ml-3 py-1">
                  <motion.div
                    initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -8 }}
                    animate={
                      isSectionAInView ? { opacity: 1, x: 0 } : { opacity: 0, x: shouldReduceMotion ? 0 : -8 }
                    }
                    transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="p-2 sm:p-2.5 bg-white rounded-lg border border-brand-peach/60 text-xs min-[375px]:text-sm flex items-center justify-between gap-2"
                  >
                    <span className="text-espresso font-medium truncate">
                      Deliverable A: Rollup Engine
                    </span>
                    <span className="text-xs font-mono text-brand-green font-bold bg-brand-green-light px-1.5 py-0.5 rounded shrink-0">
                      On Track
                    </span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -8 }}
                    animate={
                      isSectionAInView ? { opacity: 1, x: 0 } : { opacity: 0, x: shouldReduceMotion ? 0 : -8 }
                    }
                    transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="p-2 sm:p-2.5 bg-white rounded-lg border border-brand-peach/60 text-xs min-[375px]:text-sm flex items-center justify-between gap-2"
                  >
                    <span className="text-espresso font-medium truncate">
                      Deliverable B: SOC2 Security Audit
                    </span>
                    <span className="text-xs font-mono text-amber-700 font-bold bg-amber-50 px-1.5 py-0.5 rounded shrink-0">
                      Review
                    </span>
                  </motion.div>
                </div>
              </div>
            </div>

            <div className="mt-4 sm:mt-5 pt-3 border-t border-brand-peach/40 flex items-center justify-between text-xs min-[375px]:text-sm text-terracotta">
              <span>Clarity across all tiers</span>
              <span className="font-bold text-brand-orange">Deterministic</span>
            </div>
          </motion.div>

          {/* CARD 2: Connected Work */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={
              isSectionAInView || shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: shouldReduceMotion ? 0 : 16 }
            }
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            className="w-full bg-white rounded-3xl p-4.5 min-[375px]:p-5 sm:p-7 border border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-brand-green/40 transition-all duration-300 flex flex-col justify-between group min-w-0 cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3.5 sm:mb-4 min-w-0">
                <div className="transition-transform duration-200 group-hover:scale-105">
                  <IllustratedCardBadge variant="projects" size="md" stepNumber="02" />
                </div>
                <span className="text-xs font-mono font-bold text-brand-green bg-brand-green-light px-2.5 sm:px-3 py-1 rounded-full border border-brand-green/30 shrink-0 max-w-[65%] truncate sm:max-w-none sm:whitespace-nowrap">
                  PILLAR 02
                </span>
              </div>

              <h3 className="font-heading font-extrabold text-[19px] sm:text-2xl text-espresso mb-1 group-hover:text-brand-green transition-colors duration-200">
                Connected Work
              </h3>
              <p className="text-sm sm:text-base font-semibold text-brand-green mb-2 sm:mb-3">
                Keep projects, milestones, and tasks linked together.
              </p>
              <p className="text-sm sm:text-base text-terracotta leading-relaxed mb-4 sm:mb-6">
                Prevent work from becoming isolated. When every daily task is linked to a project and goal, momentum stays continuous.
              </p>

              {/* Unique Visual 2: Connected Chain of 3 Linked Elements */}
              <div className="bg-surface-ambient rounded-2xl p-3 sm:p-4 border border-brand-peach/60 space-y-3 transition-colors duration-200 group-hover:bg-surface-tier1/60">
                <div className="text-xs font-mono font-bold text-terracotta-muted uppercase tracking-wider mb-1 flex items-center justify-between">
                  <span>Linked Execution Chain</span>
                  <span className="text-brand-green font-semibold">100% Linked</span>
                </div>

                <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-center relative">
                  {/* Connector line behind */}
                  <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-brand-green/30 -translate-y-1/2 z-0" />

                  {/* Node 1: Goal */}
                  <div className="relative z-10 bg-white p-2 min-[375px]:p-2.5 rounded-xl border border-brand-green/40 shadow-xs flex flex-col items-center">
                    <span className="text-[11px] sm:text-xs font-mono font-bold text-brand-green uppercase">Goal</span>
                    <span className="text-xs min-[375px]:text-sm font-bold text-espresso mt-0.5 truncate">Scale Q3</span>
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-brand-green mt-1.5" />
                  </div>

                  {/* Node 2: Milestone */}
                  <div className="relative z-10 bg-white p-2 min-[375px]:p-2.5 rounded-xl border border-brand-green/40 shadow-xs flex flex-col items-center">
                    <span className="text-[11px] sm:text-xs font-mono font-bold text-brand-green uppercase">Milestone</span>
                    <span className="text-xs min-[375px]:text-sm font-bold text-espresso mt-0.5 truncate">Core Engine</span>
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-brand-green mt-1.5" />
                  </div>

                  {/* Node 3: Daily Task */}
                  <div className="relative z-10 bg-white p-2 min-[375px]:p-2.5 rounded-xl border border-brand-green/40 shadow-xs flex flex-col items-center">
                    <span className="text-[11px] sm:text-xs font-mono font-bold text-brand-green uppercase">Task</span>
                    <span className="text-xs min-[375px]:text-sm font-bold text-espresso mt-0.5 truncate">API Tests</span>
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-brand-green mt-1.5" />
                  </div>
                </div>

                {/* Animated Signal Traveling along connection */}
                <div className="w-full bg-white rounded-lg p-2 sm:p-2.5 border border-brand-peach/60 flex items-center justify-between text-xs min-[375px]:text-sm gap-2">
                  <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <Zap className="w-3.5 h-3.5 text-brand-green shrink-0" />
                    <span className="text-terracotta text-xs min-[375px]:text-sm truncate">
                      Task update triggers parent refresh
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-brand-green bg-brand-green-light px-1.5 py-0.5 rounded shrink-0">
                    Live
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 sm:mt-5 pt-3 border-t border-brand-peach/40 flex items-center justify-between text-xs min-[375px]:text-sm text-terracotta">
              <span>No orphaned tasks</span>
              <span className="font-bold text-brand-green">Always Linked</span>
            </div>
          </motion.div>

          {/* CARD 3: Automatic Progress */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={
              isSectionAInView || shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: shouldReduceMotion ? 0 : 16 }
            }
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            className="w-full bg-white rounded-3xl p-4.5 min-[375px]:p-5 sm:p-7 border border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-amber-400/50 transition-all duration-300 flex flex-col justify-between group min-w-0 cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3.5 sm:mb-4 min-w-0">
                <div className="transition-transform duration-200 group-hover:scale-105">
                  <IllustratedCardBadge variant="progress" size="md" stepNumber="03" />
                </div>
                <span className="text-xs font-mono font-bold text-amber-700 bg-amber-50 px-2.5 sm:px-3 py-1 rounded-full border border-amber-200 shrink-0 max-w-[65%] truncate sm:max-w-none sm:whitespace-nowrap">
                  PILLAR 03
                </span>
              </div>

              <h3 className="font-heading font-extrabold text-[19px] sm:text-2xl text-espresso mb-1 group-hover:text-amber-700 transition-colors duration-200">
                Automatic Progress
              </h3>
              <p className="text-sm sm:text-base font-semibold text-amber-600 mb-2 sm:mb-3">
                See overall progress update as work gets completed.
              </p>
              <p className="text-sm sm:text-base text-terracotta leading-relaxed mb-4 sm:mb-6">
                Never ask "What is our status?" again. Click tasks below to test live automatic progress calculation.
              </p>

              {/* Unique Visual 3: Live Interactive Progress Rollup Widget */}
              <div
                ref={card3BarRef}
                className="bg-surface-ambient rounded-2xl p-3 sm:p-4 border border-brand-peach/60 space-y-3 transition-colors duration-200 group-hover:bg-surface-tier1/60"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-terracotta-muted uppercase tracking-wider">
                    Interactive Progress Rollup
                  </span>
                  <div className="flex items-center gap-1.5">
                    <ReloadingPercent
                      value={calculatedProgress}
                      active={isCard3BarInView}
                      className="text-sm sm:text-base font-heading font-extrabold text-espresso"
                    />
                    <span className="text-xs font-mono font-bold text-brand-orange bg-brand-orange-light px-1.5 py-0.5 rounded">
                      Calculated
                    </span>
                  </div>
                </div>

                {/* Animated Progress Bar (Resets & reloads on scroll) */}
                <div
                  className="relative"
                  onMouseEnter={() => setHoveredCard3Bar(true)}
                  onMouseLeave={() => setHoveredCard3Bar(false)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setHoveredCard3Bar((prev) => !prev);
                  }}
                >
                  <AnimatePresence>
                    {hoveredCard3Bar && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.94, y: 4 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.94, y: 4 }}
                        transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
                        className="pointer-events-none absolute -top-7 right-0 z-20 rounded-md bg-espresso px-2 py-1 text-[11px] font-mono font-bold text-white shadow-sm whitespace-nowrap"
                      >
                        {calculatedProgress}% · {autoTasks.filter((t) => t.done).length}/3 Tasks
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="h-2.5 sm:h-3 w-full bg-brand-peach/40 rounded-full overflow-hidden p-0.5">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 via-brand-orange to-brand-green transition-[filter] duration-200 hover:brightness-105"
                      initial={{ width: 0 }}
                      animate={{ width: isCard3BarInView || shouldReduceMotion ? `${calculatedProgress}%` : 0 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>

                {/* Interactive Task Checkboxes */}
                <div className="space-y-1.5 pt-1">
                  {autoTasks.map((t) => (
                    <motion.button
                      key={t.id}
                      type="button"
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleAutoTask(t.id);
                      }}
                      className={`w-full text-left p-2 rounded-lg border text-xs sm:text-sm flex items-center justify-between transition-colors cursor-pointer ${
                        t.done
                          ? 'bg-brand-green-light/40 border-brand-green/30 text-espresso'
                          : 'bg-white border-brand-peach/60 text-terracotta hover:border-brand-orange/40'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center transition-colors shrink-0 ${
                            t.done
                              ? 'bg-brand-green text-white'
                              : 'border border-terracotta-muted'
                          }`}
                        >
                          {t.done && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className={`truncate ${t.done ? 'line-through text-terracotta-muted' : 'font-medium'}`}>
                          {t.name}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-terracotta-muted shrink-0 ml-2">
                        +{t.weight}%
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 sm:mt-5 pt-3 border-t border-brand-peach/40 flex items-center justify-between text-xs min-[375px]:text-sm text-terracotta">
              <span>Click tasks to test live math</span>
              <span className="font-bold text-amber-600">Zero Manual Math</span>
            </div>
          </motion.div>

          {/* CARD 4: Team Visibility */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={
              isSectionAInView || shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: shouldReduceMotion ? 0 : 16 }
            }
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            className="w-full bg-white rounded-3xl p-4.5 min-[375px]:p-5 sm:p-7 border border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-brand-orange/40 transition-all duration-300 flex flex-col justify-between group min-w-0 cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3.5 sm:mb-4 min-w-0">
                <div className="transition-transform duration-200 group-hover:scale-105">
                  <IllustratedCardBadge variant="teams" size="md" stepNumber="04" />
                </div>
                <span className="text-xs font-mono font-bold text-espresso bg-surface-tier1 px-2.5 sm:px-3 py-1 rounded-full border border-brand-peach/50 shrink-0 max-w-[65%] truncate sm:max-w-none sm:whitespace-nowrap">
                  PILLAR 04
                </span>
              </div>

              <h3 className="font-heading font-extrabold text-[19px] sm:text-2xl text-espresso mb-1 group-hover:text-brand-orange transition-colors duration-200">
                Team Visibility
              </h3>
              <p className="text-sm sm:text-base font-semibold text-brand-orange mb-2 sm:mb-3">
                Understand what is moving forward and what needs attention.
              </p>
              <p className="text-sm sm:text-base text-terracotta leading-relaxed mb-4 sm:mb-6">
                Empower managers and individual contributors with a real-time view into task velocity, roadblocks, and workload distribution.
              </p>

              {/* Unique Visual 4: Team Pulse Matrix */}
              <div
                ref={card4RadarRef}
                className="bg-surface-ambient rounded-2xl p-3 sm:p-4 border border-brand-peach/60 space-y-2.5 transition-colors duration-200 group-hover:bg-surface-tier1/60"
              >
                <div className="text-xs font-mono font-bold text-terracotta-muted uppercase tracking-wider mb-1 flex items-center justify-between">
                  <span>Department Pulse Radar</span>
                  <span className="text-brand-green font-semibold">Updated 1m ago</span>
                </div>

                {/* Team Pod 1 */}
                <div className="p-2 sm:p-2.5 bg-white rounded-xl border border-brand-peach/60 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-brand-green-light text-brand-green font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      ENG
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-heading font-bold text-espresso truncate">
                        Core Engineering Pod
                      </div>
                      <div className="text-[11px] sm:text-xs text-terracotta-muted truncate">
                        14 active tasks · 0 roadblocks
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2 h-2 rounded-full bg-brand-green" />
                    <ReloadingPercent
                      value={92}
                      active={isCard4RadarInView}
                      suffix="% Done"
                      className="text-xs font-mono font-bold text-brand-green"
                    />
                  </div>
                </div>

                {/* Team Pod 2 */}
                <div className="p-2 sm:p-2.5 bg-white rounded-xl border border-brand-peach/60 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-brand-orange-light text-brand-orange font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      DES
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-heading font-bold text-espresso truncate">
                        Product & Design Pod
                      </div>
                      <div className="text-[11px] sm:text-xs text-terracotta-muted truncate">
                        8 active tasks · 1 review
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span className="text-xs font-mono font-bold text-amber-700">
                      78% Done
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 sm:mt-5 pt-3 border-t border-brand-peach/40 flex items-center justify-between text-xs min-[375px]:text-sm text-terracotta">
              <span>Cross-department sync</span>
              <span className="font-bold text-brand-orange">Always In View</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. SECTION B: SHOW HOW THEY CONNECT (INTERACTIVE CAPABILITY MAP) */}
      <section
        ref={sectionBRef}
        className="pt-4 sm:pt-6 pb-4 sm:pb-6 px-4 sm:px-6 lg:px-8 xl:px-10 max-w-[1520px] mx-auto w-full"
      >
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-1.5 sm:space-y-2">
          <motion.span
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs min-[375px]:text-sm font-mono font-bold text-brand-orange uppercase tracking-wider inline-block"
          >
            Interactive Ecosystem
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading font-extrabold text-[26px] min-[375px]:text-[28px] sm:text-3xl lg:text-4xl text-espresso"
          >
            One Workspace. Connected Work.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-terracotta"
          >
            Select any capability around the Astrav core to see how they work together in real-time.
          </motion.p>
        </div>

        {/* Interactive Capability Map Container */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-3xl p-4 sm:p-8 lg:p-10 border border-brand-peach/80 shadow-warm-lg"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">
            {/* Visual Map (7 Cols on LG) */}
            <div className="lg:col-span-7 flex items-center justify-center">
              <div className="relative w-full max-w-[580px] min-h-[370px] min-[360px]:min-h-[390px] sm:min-h-[420px] flex items-center justify-center">
                {/* Outer Decorative Ambient Glow */}
                <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-brand-orange/5 blur-3xl pointer-events-none" />

                {/* Central Astrav Core Node - Transparent/Seamlessly Blended */}
                <motion.div
                  initial={{ scale: shouldReduceMotion ? 1 : 0.85, opacity: 0 }}
                  animate={
                    isSectionBInView || shouldReduceMotion
                      ? { scale: 1, opacity: 1 }
                      : { scale: shouldReduceMotion ? 1 : 0.85, opacity: 0 }
                  }
                  transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-20 w-24 h-24 min-[360px]:w-28 min-[360px]:h-28 sm:w-36 sm:h-36 rounded-full bg-white text-espresso flex flex-col items-center justify-center border-2 border-brand-peach/70 shadow-warm-sm"
                >
                  <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-brand-orange flex items-center justify-center mb-0.5 sm:mb-1 shadow-md">
                    <Activity className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <span className="font-heading font-extrabold text-xs sm:text-base tracking-tight text-espresso leading-tight">
                    Astrav
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider sm:tracking-widest text-brand-orange font-bold">
                    Core Engine
                  </span>
                </motion.div>

                {/* 4 Connected Capability Nodes Positioned Around Astrav */}
                {/* Node 1: Goal Planning (Top-Left) */}
                <div className="absolute top-1 left-1 min-[360px]:top-2 min-[360px]:left-2 sm:top-6 sm:left-6 z-30 w-[calc(50%-8px)] min-[360px]:w-[calc(50%-10px)] sm:w-auto sm:max-w-[210px]">
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                    animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    onClick={() => setSelectedCapability('planning')}
                    className={`w-full p-2 min-[360px]:p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between min-h-[64px] min-[360px]:min-h-[68px] sm:min-h-0 cursor-pointer ${
                      selectedCapability === 'planning'
                        ? 'bg-brand-orange-light border-brand-orange shadow-warm-md scale-[1.01] sm:scale-[1.03]'
                        : 'bg-white border-brand-peach/80 hover:border-brand-orange/40 hover:bg-surface-tier1 hover:-translate-y-0.5 shadow-xs'
                    }`}
                  >
                    <div className="flex items-start sm:items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1 min-w-0">
                      <div className="shrink-0 mt-0.5 sm:mt-0">
                        <Target className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-orange" />
                      </div>
                      <span className="text-[12px] min-[360px]:text-[13px] sm:text-sm font-heading font-bold text-espresso leading-tight sm:leading-snug break-words">
                        Goal Planning
                      </span>
                    </div>
                    <span className="text-[10px] min-[360px]:text-[10.5px] sm:text-xs font-mono text-terracotta block leading-tight">
                      Strategic alignment
                    </span>
                  </motion.button>
                </div>

                {/* Node 2: Connected Work (Top-Right) */}
                <div className="absolute top-1 right-1 min-[360px]:top-2 min-[360px]:right-2 sm:top-6 sm:right-6 z-30 w-[calc(50%-8px)] min-[360px]:w-[calc(50%-10px)] sm:w-auto sm:max-w-[210px]">
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                    animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    onClick={() => setSelectedCapability('connected')}
                    className={`w-full p-2 min-[360px]:p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between min-h-[64px] min-[360px]:min-h-[68px] sm:min-h-0 cursor-pointer ${
                      selectedCapability === 'connected'
                        ? 'bg-brand-green-light border-brand-green shadow-warm-md scale-[1.01] sm:scale-[1.03]'
                        : 'bg-white border-brand-peach/80 hover:border-brand-green/40 hover:bg-surface-tier1 hover:-translate-y-0.5 shadow-xs'
                    }`}
                  >
                    <div className="flex items-start sm:items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1 min-w-0">
                      <div className="shrink-0 mt-0.5 sm:mt-0">
                        <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-green" />
                      </div>
                      <span className="text-[12px] min-[360px]:text-[13px] sm:text-sm font-heading font-bold text-espresso leading-tight sm:leading-snug break-words">
                        Connected Work
                      </span>
                    </div>
                    <span className="text-[10px] min-[360px]:text-[10.5px] sm:text-xs font-mono text-terracotta block leading-tight">
                      Linked execution
                    </span>
                  </motion.button>
                </div>

                {/* Node 3: Automatic Progress (Bottom-Left) */}
                <div className="absolute bottom-1 left-1 min-[360px]:bottom-2 min-[360px]:left-2 sm:bottom-6 sm:left-6 z-30 w-[calc(50%-8px)] min-[360px]:w-[calc(50%-10px)] sm:w-auto sm:max-w-[210px]">
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                    animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    onClick={() => setSelectedCapability('rollups')}
                    className={`w-full p-2 min-[360px]:p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between min-h-[64px] min-[360px]:min-h-[68px] sm:min-h-0 cursor-pointer ${
                      selectedCapability === 'rollups'
                        ? 'bg-amber-50 border-amber-400 shadow-warm-md scale-[1.01] sm:scale-[1.03]'
                        : 'bg-white border-brand-peach/80 hover:border-amber-400/40 hover:bg-surface-tier1 hover:-translate-y-0.5 shadow-xs'
                    }`}
                  >
                    <div className="flex items-start sm:items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1 min-w-0">
                      <div className="shrink-0 mt-0.5 sm:mt-0">
                        <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600" />
                      </div>
                      <span className="text-[12px] min-[360px]:text-[13px] sm:text-sm font-heading font-bold text-espresso leading-tight sm:leading-snug break-words">
                        Automatic Progress
                      </span>
                    </div>
                    <span className="text-[10px] min-[360px]:text-[10.5px] sm:text-xs font-mono text-terracotta block leading-tight">
                      Real-time rollups
                    </span>
                  </motion.button>
                </div>

                {/* Node 4: Team Visibility (Bottom-Right) */}
                <div className="absolute bottom-1 right-1 min-[360px]:bottom-2 min-[360px]:right-2 sm:bottom-6 sm:right-6 z-30 w-[calc(50%-8px)] min-[360px]:w-[calc(50%-10px)] sm:w-auto sm:max-w-[210px]">
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                    animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    onClick={() => setSelectedCapability('visibility')}
                    className={`w-full p-2 min-[360px]:p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between min-h-[64px] min-[360px]:min-h-[68px] sm:min-h-0 cursor-pointer ${
                      selectedCapability === 'visibility'
                        ? 'bg-brand-orange-light border-brand-orange shadow-warm-md scale-[1.01] sm:scale-[1.03]'
                        : 'bg-white border-brand-peach/80 hover:border-brand-orange/40 hover:bg-surface-tier1 hover:-translate-y-0.5 shadow-xs'
                    }`}
                  >
                    <div className="flex items-start sm:items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1 min-w-0">
                      <div className="shrink-0 mt-0.5 sm:mt-0">
                        <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-orange" />
                      </div>
                      <span className="text-[12px] min-[360px]:text-[13px] sm:text-sm font-heading font-bold text-espresso leading-tight sm:leading-snug break-words">
                        Team Visibility
                      </span>
                    </div>
                    <span className="text-[10px] min-[360px]:text-[10.5px] sm:text-xs font-mono text-terracotta block leading-tight">
                      Shared momentum
                    </span>
                  </motion.button>
                </div>

                {/* SVG Connecting Spoke Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" aria-hidden="true">
                  {/* Spoke 1: Center to Top-Left */}
                  <motion.line
                    x1="50%"
                    y1="50%"
                    x2="24%"
                    y2="16%"
                    stroke="#f15e1c"
                    strokeWidth={selectedCapability === 'planning' ? '3' : '1.5'}
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    animate={isSectionBInView ? { pathLength: 1 } : { pathLength: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    opacity={selectedCapability === 'planning' ? 1 : 0.55}
                  />
                  {/* Spoke 2: Center to Top-Right */}
                  <motion.line
                    x1="50%"
                    y1="50%"
                    x2="76%"
                    y2="16%"
                    stroke="#2e936f"
                    strokeWidth={selectedCapability === 'connected' ? '3' : '1.5'}
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    animate={isSectionBInView ? { pathLength: 1 } : { pathLength: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    opacity={selectedCapability === 'connected' ? 1 : 0.55}
                  />
                  {/* Spoke 3: Center to Bottom-Left */}
                  <motion.line
                    x1="50%"
                    y1="50%"
                    x2="24%"
                    y2="84%"
                    stroke="#fab60a"
                    strokeWidth={selectedCapability === 'rollups' ? '3' : '1.5'}
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    animate={isSectionBInView ? { pathLength: 1 } : { pathLength: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    opacity={selectedCapability === 'rollups' ? 1 : 0.55}
                  />
                  {/* Spoke 4: Center to Bottom-Right */}
                  <motion.line
                    x1="50%"
                    y1="50%"
                    x2="76%"
                    y2="84%"
                    stroke="#f15e1c"
                    strokeWidth={selectedCapability === 'visibility' ? '3' : '1.5'}
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    animate={isSectionBInView ? { pathLength: 1 } : { pathLength: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    opacity={selectedCapability === 'visibility' ? 1 : 0.55}
                  />
                </svg>
              </div>
            </div>

            {/* Explanation Detail Card (5 Cols on LG) */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCap.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className={`p-6 sm:p-7 rounded-3xl border ${currentCap.borderColor} bg-surface-ambient shadow-xs flex flex-col justify-between`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl ${currentCap.bgLight} flex items-center justify-center`}
                          style={{ color: currentCap.accentColor }}
                        >
                          <currentCap.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-xs font-mono font-bold text-terracotta-muted uppercase tracking-wider block">
                            Capability {currentCap.number}
                          </span>
                          <h4 className="font-heading font-extrabold text-xl sm:text-2xl text-espresso">
                            {currentCap.title}
                          </h4>
                        </div>
                      </div>
                    </div>

                    <p className="text-base font-semibold text-espresso leading-snug">
                      "{currentCap.tagline}"
                    </p>

                    <div className="p-3.5 bg-white rounded-2xl border border-brand-peach/60 space-y-2">
                      <span className="text-xs font-mono font-bold text-terracotta-muted uppercase tracking-wider block">
                        How It Works in Astrav
                      </span>
                      <p className="text-base text-terracotta leading-relaxed">
                        {currentCap.summary}
                      </p>
                    </div>

                    <div className="p-3.5 bg-brand-green-light/40 rounded-2xl border border-brand-green/30 space-y-1">
                      <div className="flex items-center gap-1.5 text-brand-green text-sm font-bold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Benefit for Your Team</span>
                      </div>
                      <p className="text-sm text-espresso font-medium pl-5">
                        {currentCap.benefit}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-brand-peach/60 flex items-center justify-between">
                    <button
                      onClick={openDemoModal}
                      className="text-sm font-heading font-bold text-brand-orange hover:text-brand-orange-hover inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>See live walkthrough</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-mono text-terracotta-muted">
                      Deterministic Engine
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 4. SECTION C: FROM EVERYDAY WORK TO CLEAR RESULTS (BEFORE & AFTER DIAGRAM) */}
      <section
        ref={sectionCRef}
        className="pt-4 sm:pt-6 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-8 xl:px-10 max-w-[1520px] 2xl:max-w-[1600px] mx-auto w-full text-left"
      >
        <div className="text-left w-full max-w-4xl mb-6 sm:mb-8 space-y-1.5 sm:space-y-2">
          <motion.h2
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={isSectionCInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading font-extrabold text-[26px] min-[375px]:text-[28px] sm:text-3xl lg:text-4xl text-espresso text-left"
          >
            From Everyday Work to Clear Results
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            animate={isSectionCInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-terracotta text-left"
          >
            See the difference between disconnected manual tracking and Astrav's automated execution system.
          </motion.p>

          {/* View Toggle on Mobile/Tablet */}
          <div className="inline-flex sm:hidden p-1 bg-white rounded-xl border border-brand-peach mt-2.5">
            <motion.button
              type="button"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              onClick={() => setActiveTab('both')}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                activeTab === 'both' ? 'bg-brand-orange text-white' : 'text-terracotta'
              }`}
            >
              Both
            </motion.button>
            <motion.button
              type="button"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              onClick={() => setActiveTab('before')}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                activeTab === 'before' ? 'bg-brand-orange text-white' : 'text-terracotta'
              }`}
            >
              Before
            </motion.button>
            <motion.button
              type="button"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              onClick={() => setActiveTab('after')}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                activeTab === 'after' ? 'bg-brand-orange text-white' : 'text-terracotta'
              }`}
            >
              With Astrav
            </motion.button>
          </div>
        </div>

        {/* Compact Before and After Side-by-Side Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch w-full">
          {/* PANEL 1: BEFORE ASTRAV */}
          {(activeTab === 'both' || activeTab === 'before') && (
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.98 }}
              animate={
                isSectionCInView || shouldReduceMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.98 }
              }
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full bg-white/80 rounded-3xl p-6 sm:p-8 border border-brand-peach/80 shadow-warm-sm hover:-translate-y-1 hover:shadow-warm-md transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Top Pill */}
              <div className="flex items-center justify-between mb-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-mono font-bold uppercase tracking-wider shrink-0">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Before Astrav</span>
                </div>
                <span className="text-xs min-[375px]:text-sm font-mono text-terracotta-muted shrink-0">
                  Fragmented Workflow
                </span>
              </div>

              {/* 3 Step Flow */}
              <div className="space-y-4">
                {/* Step 1 */}
                <div className="p-4 rounded-2xl bg-surface-ambient border border-brand-peach/60 flex items-start gap-3 w-full">
                  <div className="w-8 h-8 rounded-xl bg-red-100 text-red-700 flex items-center justify-center shrink-0 font-bold text-xs">
                    ✕
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-bold text-base text-espresso">
                      Disconnected Tasks
                    </h4>
                    <p className="text-sm min-[375px]:text-base text-terracotta leading-relaxed mt-0.5">
                      Work lives scattered across Slack threads, Jira tickets, and local todo lists with zero direct link to high-level goals.
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center">
                  <ArrowRight className="w-4 h-4 text-terracotta-muted rotate-90" />
                </div>

                {/* Step 2 */}
                <div className="p-4 rounded-2xl bg-surface-ambient border border-brand-peach/60 flex items-start gap-3 w-full">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 font-bold text-xs">
                    ⏳
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-bold text-base text-espresso">
                      Manual Updates & Chasing
                    </h4>
                    <p className="text-sm min-[375px]:text-base text-terracotta leading-relaxed mt-0.5">
                      Managers spend hours weekly messaging "Any update on this?", pasting outdated numbers into manual spreadsheet rollups.
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center">
                  <ArrowRight className="w-4 h-4 text-terracotta-muted rotate-90" />
                </div>

                {/* Step 3 */}
                <div className="p-4 rounded-2xl bg-surface-ambient border border-brand-peach/60 flex items-start gap-3 w-full">
                  <div className="w-8 h-8 rounded-xl bg-red-100 text-red-700 flex items-center justify-center shrink-0 font-bold text-xs">
                    ❓
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-bold text-base text-espresso">
                      Unclear Progress & Guesswork
                    </h4>
                    <p className="text-sm min-[375px]:text-base text-terracotta leading-relaxed mt-0.5">
                      Nobody knows if the release date is realistic until the last week, resulting in sudden fire-drills and delayed launches.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Result Summary */}
              <div className="mt-6 pt-4 border-t border-brand-peach/60 flex items-center justify-between text-xs min-[375px]:text-sm text-red-700 font-medium">
                <span>Result: Blind spots and delayed launches</span>
                <span className="font-mono font-bold shrink-0">Low Confidence</span>
              </div>
            </motion.div>
          )}

          {/* PANEL 2: WITH ASTRAV */}
          {(activeTab === 'both' || activeTab === 'after') && (
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.98 }}
              animate={
                isSectionCInView || shouldReduceMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: shouldReduceMotion ? 1 : 0.98 }
              }
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full bg-white rounded-3xl p-6 sm:p-8 border-2 border-brand-orange/40 shadow-warm-lg hover:-translate-y-1 hover:shadow-warm-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Subtle Brand Ambient Glow */}
              <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-brand-orange-light/60 blur-2xl pointer-events-none" />

              {/* Top Pill */}
              <div className="flex items-center justify-between mb-6 relative z-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-green-light border border-brand-green/30 text-brand-green text-xs font-mono font-bold uppercase tracking-wider shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>With Astrav</span>
                </div>
                <span className="text-xs min-[375px]:text-sm font-mono font-bold text-brand-orange shrink-0">
                  Deterministic System
                </span>
              </div>

              {/* 3 Step Flow */}
              <div className="space-y-4 relative z-10">
                {/* Step 1 */}
                <div className="p-4 rounded-2xl bg-brand-green-light/30 border border-brand-green/40 flex items-start gap-3 w-full">
                  <div className="w-8 h-8 rounded-xl bg-brand-green text-white flex items-center justify-center shrink-0 font-bold text-xs shadow-xs">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-bold text-base text-espresso">
                      Connected Work
                    </h4>
                    <p className="text-sm min-[375px]:text-base text-terracotta leading-relaxed mt-0.5">
                      Every daily task is explicitly linked to milestones and strategic goals. Nothing exists in isolation.
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center">
                  <ArrowRight className="w-4 h-4 text-brand-green rotate-90" />
                </div>

                {/* Step 2 */}
                <div className="p-4 rounded-2xl bg-brand-orange-light/30 border border-brand-orange/40 flex items-start gap-3 w-full">
                  <div className="w-8 h-8 rounded-xl bg-brand-orange text-white flex items-center justify-center shrink-0 font-bold text-xs shadow-xs">
                    <Zap className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-bold text-base text-espresso">
                      Automatic Rollups
                    </h4>
                    <p className="text-sm min-[375px]:text-base text-terracotta leading-relaxed mt-0.5">
                      Completing daily work automatically recalculates project and goal percentages in real-time. Zero status meetings needed.
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center">
                  <ArrowRight className="w-4 h-4 text-brand-green rotate-90" />
                </div>

                {/* Step 3 */}
                <div className="p-4 rounded-2xl bg-brand-green-light/30 border border-brand-green/40 flex items-start gap-3 w-full">
                  <div className="w-8 h-8 rounded-xl bg-brand-green text-white flex items-center justify-center shrink-0 font-bold text-xs shadow-xs">
                    <TrendingUp className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-bold text-base text-espresso">
                      Clear Visibility
                    </h4>
                    <p className="text-sm min-[375px]:text-base text-terracotta leading-relaxed mt-0.5">
                      Leaders and pods see instant, verified progress. Risks are detected weeks before they threaten your roadmap.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Result Summary */}
              <div className="mt-6 pt-4 border-t border-brand-peach/60 flex items-center justify-between text-xs min-[375px]:text-sm text-brand-green font-bold relative z-10">
                <span>Result: Continuous momentum & alignment</span>
                <span className="font-mono shrink-0">100% Verified</span>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* 5. FINAL CTA SECTION */}
      <section className="pt-4 sm:pt-6 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-12 max-w-5xl mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="p-8 sm:p-12 rounded-3xl bg-white border border-brand-peach/80 shadow-warm-xl flex flex-col items-center space-y-5"
        >
          <div className="w-14 h-14 rounded-2xl bg-brand-orange-light border border-brand-orange/30 flex items-center justify-center text-brand-orange">
            <Target className="w-7 h-7" />
          </div>

          <h2 className="font-heading font-extrabold text-[26px] min-[375px]:text-[28px] sm:text-4xl text-espresso tracking-tight">
            Bring Your Work Into Focus.
          </h2>

          <p className="text-terracotta text-base sm:text-lg max-w-xl mx-auto">
            Experience how connected goals, projects, and automatic progress rollups transform execution across your entire organization.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={openDemoModal}
              className="group btn-brand-primary px-7 py-3.5 text-base font-heading font-bold shadow-md shadow-brand-orange/30 hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Book a Demo</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default KeyCapabilitiesPage;

