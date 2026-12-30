import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  Target,
  FolderKanban,
  Users,
  ListChecks,
  TrendingUp,
  CheckCircle2,
  Square,
  Sparkles,
  ArrowRight,
  Layers,
  Zap,
  RotateCcw,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { openDemoModal } from '../../../components/common/DemoModal';
import { IllustratedCardBadge } from '../../../components/common/IllustratedCardBadge';

interface SimTask {
  id: string;
  name: string;
  dept: string;
  weight: number;
  completed: boolean;
}

const CountingPercent: React.FC<{
  value: number;
  active: boolean;
  className?: string;
}> = ({ value, active, className = '' }) => {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);
  const currentRef = useRef(reduce ? value : 0);

  useEffect(() => {
    if (!active) return;
    if (reduce) {
      currentRef.current = value;
      setDisplay(value);
      return;
    }

    const from = currentRef.current;
    const to = value;
    if (from === to) return;

    let frame = 0;
    const start = performance.now();
    const duration = 550;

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

  return <span className={`tabular-nums ${className}`}>{display}%</span>;
};

export const HowItWorksPage: React.FC = () => {
  useEffect(() => {
    document.title = 'How It Works — Astrav';
    window.scrollTo(0, 0);
  }, []);

  const shouldReduceMotion = useReducedMotion();

  // Section A: Workflow Journey
  const sectionARef = useRef<HTMLElement>(null);
  const isSectionAInView = useInView(sectionARef, { once: true, amount: 0.12 });
  const [activeWorkflowStage, setActiveWorkflowStage] = useState<number>(0);

  // Section B: Interactive Progress Demonstration
  const sectionBRef = useRef<HTMLElement>(null);
  const rollupDisplayRef = useRef<HTMLDivElement>(null);
  const isSectionBInView = useInView(sectionBRef, { once: true, amount: 0.12 });
  const isRollupInView = useInView(rollupDisplayRef, { once: true, amount: 0.25 });
  const [hasInteracted, setHasInteracted] = useState(false);
  const [hoveredChart, setHoveredChart] = useState<'project' | 'goal' | null>(null);
  const [tasks, setTasks] = useState<SimTask[]>([
    { id: 'task-1', name: 'Finish user workflow design', dept: 'Design Pod', weight: 33, completed: true },
    { id: 'task-2', name: 'Review security compliance', dept: 'Governance Pod', weight: 33, completed: false },
    { id: 'task-3', name: 'Deploy verification engine', dept: 'Engineering Pod', weight: 34, completed: false },
  ]);
  const [pulsingNode, setPulsingNode] = useState<string | null>(null);

  // Section C: Hub and Spoke
  const sectionCRef = useRef<HTMLElement>(null);
  const isSectionCInView = useInView(sectionCRef, { once: true, amount: 0.12 });
  const [selectedSpoke, setSelectedSpoke] = useState<string>('goals');

  // Section D: Final CTA
  const sectionDRef = useRef<HTMLElement>(null);
  const isSectionDInView = useInView(sectionDRef, { once: true, amount: 0.15 });

  // Interactive Task Toggle
  const toggleTask = (id: string) => {
    setHasInteracted(true);
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
    setPulsingNode(id);
    setTimeout(() => setPulsingNode(null), 1000);
  };

  const resetTasks = () => {
    setHasInteracted(true);
    setTasks([
      { id: 'task-1', name: 'Finish user workflow design', dept: 'Design Pod', weight: 33, completed: true },
      { id: 'task-2', name: 'Review security compliance', dept: 'Governance Pod', weight: 33, completed: false },
      { id: 'task-3', name: 'Deploy verification engine', dept: 'Engineering Pod', weight: 34, completed: false },
    ]);
  };

  // Dynamic calculations
  const completedCount = tasks.filter((t) => t.completed).length;
  const taskPercentage = Math.round((completedCount / tasks.length) * 100);
  // Project base 40% + 20% per task
  const projectPercentage = 40 + completedCount * 20;
  // Goal base 65% + ~11.6% per task
  const goalPercentage = 65 + Math.round((completedCount / 3) * 35);

  // Goal donut ring calculation (radius 38, circumference 2 * PI * 38 ≈ 238.76)
  const ringRadius = 38;
  const circumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = circumference - (goalPercentage / 100) * circumference;

  // Data: Section A Stages
  const WORKFLOW_STAGES = [
    {
      id: 'stage-goal',
      step: '01',
      title: 'Set a Goal',
      subtitle: 'Define the North Star',
      example: 'e.g. Scale Customer Operations to $20M ARR',
      icon: Target,
      color: 'text-brand-orange',
      badgeBg: 'bg-brand-orange-light text-brand-orange border-brand-orange/30',
      activeRing: 'border-brand-orange ring-brand-orange/20',
    },
    {
      id: 'stage-projects',
      step: '02',
      title: 'Plan Projects',
      subtitle: 'Break into deliverables',
      example: 'e.g. Customer Onboarding Redesign & Automation',
      icon: FolderKanban,
      color: 'text-[#b45309]',
      badgeBg: 'bg-[#fef9c3] text-[#b45309] border-amber-200',
      activeRing: 'border-amber-400 ring-amber-200/40',
    },
    {
      id: 'stage-tasks',
      step: '03',
      title: 'Assign Tasks',
      subtitle: 'Single owner per task',
      example: 'e.g. Assigned to Sarah K. with verified deadline',
      icon: Users,
      color: 'text-espresso',
      badgeBg: 'bg-surface-tier1 text-espresso border-brand-peach/80',
      activeRing: 'border-espresso ring-brand-peach/40',
    },
    {
      id: 'stage-complete',
      step: '04',
      title: 'Complete Work',
      subtitle: 'Verify deliverable',
      example: 'e.g. Verification check passes with zero friction',
      icon: ListChecks,
      color: 'text-brand-green',
      badgeBg: 'bg-brand-green-light text-brand-green border-brand-green/30',
      activeRing: 'border-brand-green ring-brand-green/20',
    },
    {
      id: 'stage-progress',
      step: '05',
      title: 'See Progress',
      subtitle: 'Instant auto-rollup',
      example: 'e.g. Milestone & strategic goal roll up to 100%',
      icon: TrendingUp,
      color: 'text-brand-orange',
      badgeBg: 'bg-brand-orange-light text-brand-orange border-brand-orange/30',
      activeRing: 'border-brand-orange ring-brand-orange/20',
    },
  ];

  // Data: Section C Hub and Spoke details
  const SPOKES_DATA = {
    goals: {
      title: 'Strategic Goals',
      icon: Target,
      badge: 'Level 1: North Star',
      description: 'Goals define the strategic destinations of the entire company. Every goal connects down through projects, milestones, and everyday tasks with automated mathematical rollups.',
      benefit: 'Eliminates guesswork—leadership sees exact live completion status at any moment.',
    },
    projects: {
      title: 'Core Projects',
      icon: FolderKanban,
      badge: 'Level 2: Strategic Initiatives',
      description: 'Projects bridge high-level goals with departmental execution. Each project aggregates progress directly from completed tasks, calculating real-time milestone health.',
      benefit: 'Cross-functional dependencies stay visible with zero manual reporting.',
    },
    tasks: {
      title: 'Everyday Tasks',
      icon: ListChecks,
      badge: 'Level 3: Actionable Deliverables',
      description: 'Tasks are assigned to dedicated pods and individual owners with unambiguous acceptance criteria. Checking off a task triggers instantaneous progress updates upwards.',
      benefit: 'Zero ambiguity on who owns what deliverable and when it is due.',
    },
    team: {
      title: 'Team Progress',
      icon: Users,
      badge: 'Level 4: Pod Alignment',
      description: 'Autonomous departmental pods maintain transparent visibility. Everyone understands how their everyday output accelerates the broader company objectives.',
      benefit: 'Replaces status-chasing sync meetings with objective, live data rollups.',
    },
  };

  return (
    <div className="w-full max-w-[1720px] 2xl:max-w-[1840px] mx-auto px-4 sm:px-6 lg:px-[60px] pt-[80px] sm:pt-20 lg:pt-16 pb-6 sm:pb-10 flex flex-col space-y-6 sm:space-y-8 selection:bg-brand-orange selection:text-white">
      
      {/* ==================================================================== */}
      {/* HERO SECTION: Balanced two-column layout on desktop, stacked on mobile */}
      {/* ==================================================================== */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-7 lg:gap-8 xl:gap-12 w-full">
        {/* Left Column: Heading and Supporting Text */}
        <div className="w-full lg:w-[46%] xl:w-[44%] 2xl:w-[42%] text-left space-y-3 sm:space-y-4 shrink-0">
          <motion.h1
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="text-[25px] min-[360px]:text-[27px] min-[390px]:text-[30px] min-[430px]:text-[33px] sm:text-[42px] lg:text-[38px] xl:text-[46px] 2xl:text-[54px] font-extrabold text-espresso tracking-tight font-heading leading-[1.16] text-left"
          >
            <span className="block whitespace-nowrap">From Your First Goal</span>
            <span className="block whitespace-nowrap">
              to <span className="text-brand-orange">Visible Progress.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="text-base min-[375px]:text-lg sm:text-xl text-terracotta leading-relaxed font-normal max-w-lg text-left"
          >
            Organize your work, connect your tasks, and see how everything moves forward.
          </motion.p>
        </div>

        {/* Right Column: Prominent 3D Workflow Journey Supporting Visual */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-[54%] xl:w-[56%] 2xl:w-[58%] flex items-center justify-center lg:justify-end"
        >
          <picture className="block w-full max-w-[540px] sm:max-w-[620px] lg:max-w-[960px] 2xl:max-w-[1040px] rounded-2xl sm:rounded-3xl lg:rounded-none overflow-hidden lg:overflow-visible">
            {/* Desktop and Tablet: landscape 3D workflow visual with natural feathering */}
            <source
              media="(min-width: 640px)"
              srcSet="/assets/astrav_how_it_works_hero.webp"
              type="image/webp"
            />
            {/* Mobile: dedicated high-clarity mobile visual with rounded corners */}
            <source
              srcSet="/assets/astrav_how_it_works_mobile.webp"
              type="image/webp"
            />
            <img
              src="/assets/astrav_how_it_works_hero.png"
              alt="Astrav How It Works - 3D workflow journey from defining goals to getting it done and seeing automated progress"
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

      {/* ==================================================================== */}
      {/* SECTION A — The Astrav Workflow: 5-Stage Connected Flow Journey      */}
      {/* ==================================================================== */}
      <motion.section
        ref={sectionARef}
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        animate={isSectionAInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="w-full p-4 sm:p-6 lg:p-8 bg-white rounded-3xl border border-brand-peach/80 shadow-warm-sm hover:shadow-warm-md transition-shadow duration-300 relative overflow-hidden space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-brand-peach/40 pb-4">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            animate={isSectionAInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-[26px] min-[375px]:text-[28px] sm:text-3xl font-heading font-extrabold text-espresso">
              The 5-Stage Astrav Workflow
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
            animate={isSectionAInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-terracotta max-w-md"
          >
            Click on any stage to see real-world execution in motion.
          </motion.p>
        </div>

        {/* Connected Journey Visual */}
        <div className="relative pt-1">
          {/* Connecting Line on Desktop (lg+) */}
          <div className="hidden lg:block absolute top-[44px] left-[8%] right-[8%] h-[3px] -z-0">
            <svg className="w-full h-[6px] overflow-visible" preserveAspectRatio="none">
              <line
                x1="0"
                y1="3"
                x2="100%"
                y2="3"
                stroke="#f7d7b0"
                strokeWidth="3"
                strokeDasharray="6 6"
              />
              <motion.line
                x1="0"
                y1="3"
                x2="100%"
                y2="3"
                stroke="#f15e1c"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{
                  pathLength: isSectionAInView || shouldReduceMotion ? 1 : 0,
                }}
                transition={{ duration: shouldReduceMotion ? 0 : 1.1, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
          </div>

          {/* 5 Stages Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
            {WORKFLOW_STAGES.map((stage, idx) => {
              const isSelected = activeWorkflowStage === idx;
              const delay = shouldReduceMotion ? 0 : 0.08 * idx;
              const badgeVariant =
                stage.id === 'stage-goal'
                  ? 'goal'
                  : stage.id === 'stage-projects'
                  ? 'projects'
                  : stage.id === 'stage-tasks'
                  ? 'tasks'
                  : stage.id === 'stage-complete'
                  ? 'control'
                  : 'progress';

              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
                  animate={
                    isSectionAInView || shouldReduceMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: shouldReduceMotion ? 0 : 14 }
                  }
                  transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveWorkflowStage(idx)}
                  className={`cursor-pointer rounded-3xl p-4 sm:p-5 border transition-all duration-300 flex flex-col justify-between group ${
                    isSelected
                      ? `bg-white shadow-warm-md ring-2 scale-[1.01] ${stage.activeRing}`
                      : 'bg-white hover:bg-surface-ambient/50 border-brand-peach/80 hover:border-brand-orange/40 shadow-[0_4px_16px_-4px_rgba(241,94,28,0.06)] hover:-translate-y-1 hover:shadow-warm-md'
                  }`}
                >
                  <div className="space-y-3.5">
                    {/* Top Row: Illustrated Badge & Stage Tag */}
                    <div className="flex items-center justify-between">
                      <div className="transition-transform duration-200 group-hover:scale-105">
                        <IllustratedCardBadge
                          variant={badgeVariant}
                          size="sm"
                          stepNumber={stage.step}
                        />
                      </div>
                      <span className={`font-mono font-extrabold text-xs px-2 py-0.5 rounded-full transition-colors duration-200 ${
                        isSelected ? 'bg-brand-orange text-white' : 'bg-surface-tier1 text-terracotta-muted border border-brand-peach/50'
                      }`}>
                        STEP {stage.step}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-heading font-extrabold text-[18px] sm:text-base text-espresso group-hover:text-brand-orange transition-colors duration-200">
                        {stage.title}
                      </h3>
                      <span className="text-xs min-[375px]:text-sm font-medium text-terracotta-muted block mt-0.5">
                        {stage.subtitle}
                      </span>
                    </div>

                    {/* Stage Example Box */}
                    <div className="p-2.5 rounded-xl bg-surface-tier1 border border-brand-peach/50 text-xs text-terracotta leading-snug transition-colors duration-200 group-hover:bg-surface-tier1/80">
                      <span className="font-bold text-espresso block mb-0.5">Example:</span>
                      <span>{stage.example}</span>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-brand-peach/40 flex items-center text-xs min-[375px]:text-sm">
                    <span className={`font-mono font-bold transition-colors duration-200 ${isSelected ? 'text-brand-orange' : 'text-terracotta-muted group-hover:text-brand-orange'}`}>
                      {isSelected ? '● Active View' : 'Click to inspect'}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Selected Stage Detail Banner */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeWorkflowStage}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -4 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="p-3.5 sm:p-4 rounded-2xl bg-surface-tier1 border border-brand-peach/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-sm"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-orange shrink-0" />
              <span className="font-bold text-espresso font-heading text-sm sm:text-base">
                Current Focus: Stage {WORKFLOW_STAGES[activeWorkflowStage].step} — {WORKFLOW_STAGES[activeWorkflowStage].title}
              </span>
            </div>
            <span className="font-medium text-terracotta text-xs min-[375px]:text-sm">
              {WORKFLOW_STAGES[activeWorkflowStage].example}
            </span>
          </motion.div>
        </AnimatePresence>
      </motion.section>

      {/* ==================================================================== */}
      {/* SECTION B — Try It Yourself: Interactive Progress Demonstration      */}
      {/* ==================================================================== */}
      <motion.section
        ref={sectionBRef}
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="w-full p-4 sm:p-6 lg:p-8 bg-gradient-to-b from-white via-[#fffdfa] to-surface-ambient rounded-3xl border border-brand-peach/80 shadow-warm-sm hover:shadow-warm-md transition-shadow duration-300 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-brand-peach/40 pb-4">
          <div className="space-y-1">
            <motion.h2
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="text-[26px] min-[375px]:text-[28px] sm:text-3xl font-heading font-extrabold text-espresso"
            >
              See Progress Come Together.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
              animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base text-terracotta max-w-xl"
            >
              Check off tasks below. Watch how completing individual actions automatically rolls up into project and goal milestones.
            </motion.p>
          </div>
          <button
            type="button"
            onClick={resetTasks}
            className="group/reset inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-brand-peach/80 text-sm font-heading font-bold text-espresso hover:text-brand-orange hover:border-brand-orange hover:shadow-warm-xs transition-all duration-200 shadow-warm-2xs cursor-pointer self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5 text-brand-orange transition-transform duration-300 group-hover/reset:-rotate-45" />
            <span>Reset Demo</span>
          </button>
        </div>

        {/* 2-Column Demonstration Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
          
          {/* Left: 3 Checkable Tasks */}
          <div className="lg:col-span-6 space-y-3">
            <span className="text-xs min-[375px]:text-sm font-mono font-bold text-terracotta-muted uppercase tracking-wider block">
              Interactive Task Queue ({completedCount}/3 Completed)
            </span>

            {tasks.map((task, idx) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.35,
                  delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => toggleTask(task.id)}
                className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 group hover:-translate-y-0.5 hover:shadow-warm-sm ${
                  task.completed
                    ? 'bg-brand-green-light/40 border-brand-green/40 shadow-warm-2xs'
                    : 'bg-white border-brand-peach/80 hover:border-brand-orange/60 shadow-warm-2xs'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all duration-200 group-hover:scale-105 ${
                      task.completed
                        ? 'bg-brand-green text-white shadow-sm'
                        : 'border-2 border-brand-peach/80 bg-white group-hover:border-brand-orange'
                    }`}
                  >
                    {task.completed && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>
                  <div className="truncate">
                    <span
                      className={`text-sm min-[375px]:text-base font-heading font-bold block truncate transition-colors duration-200 ${
                        task.completed
                          ? 'line-through text-terracotta-muted'
                          : 'text-espresso group-hover:text-brand-orange'
                      }`}
                    >
                      {task.name}
                    </span>
                    <span className="text-xs min-[375px]:text-sm font-mono text-terracotta-muted">
                      {task.dept} • Weight: {task.weight}%
                    </span>
                  </div>
                </div>

                <motion.span
                  key={`${task.id}-${task.completed}`}
                  initial={{ opacity: 0.6, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold border shrink-0 transition-colors duration-200 ${
                    task.completed
                      ? 'bg-brand-green/10 text-brand-green border-brand-green/30'
                      : 'bg-surface-tier1 text-terracotta border-brand-peach/60'
                  }`}
                >
                  {task.completed ? 'Completed' : 'Pending'}
                </motion.span>
              </motion.div>
            ))}

            <p className="text-xs font-mono text-terracotta-muted italic pt-1">
              *All sample values are illustrative of the mathematical rollup engine.
            </p>
          </div>

          {/* Right: Connected Rollup Display */}
          <div
            ref={rollupDisplayRef}
            className="lg:col-span-6 space-y-4 p-5 sm:p-6 rounded-2xl bg-white border border-brand-peach/80 shadow-warm-sm hover:border-brand-orange/30 transition-colors duration-300"
          >
            
            {/* Project Progress Meter */}
            <div
              className="group/proj relative space-y-2"
              onMouseEnter={() => setHoveredChart('project')}
              onMouseLeave={() => setHoveredChart(null)}
              onClick={() => setHoveredChart((prev) => (prev === 'project' ? null : 'project'))}
            >
              <AnimatePresence>
                {hoveredChart === 'project' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: 4 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
                    className="pointer-events-none absolute -top-7 right-0 z-20 rounded-md bg-espresso px-2 py-1 text-[11px] font-mono font-bold text-white shadow-sm whitespace-nowrap"
                  >
                    {projectPercentage}% · Onboarding Engine
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <FolderKanban className="w-4 h-4 text-brand-orange stroke-[2]" />
                  <span className="font-heading font-extrabold text-espresso text-sm min-[375px]:text-base">
                    Connected Project: Onboarding Engine
                  </span>
                </div>
                <CountingPercent
                  value={projectPercentage}
                  active={isRollupInView}
                  className="font-mono font-extrabold text-brand-orange text-base"
                />
              </div>

              {/* Animated Progress Bar */}
              <div className="w-full h-3 rounded-full bg-brand-peach/40 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-brand-orange via-brand-yellow to-brand-green transition-[filter] duration-200 group-hover/proj:brightness-105"
                  initial={{ width: 0 }}
                  animate={isRollupInView ? { width: `${projectPercentage}%` } : { width: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : hasInteracted ? 0.5 : 0.95,
                    delay: shouldReduceMotion || hasInteracted ? 0 : 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </div>
            </div>

            {/* Strategic Goal Ring & Indicator */}
            <div className="pt-3 border-t border-brand-peach/40 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-brand-green" />
                  <span className="font-heading font-extrabold text-espresso text-base">
                    Company Goal Rollup
                  </span>
                </div>
                <p className="text-sm min-[375px]:text-base text-terracotta leading-relaxed max-w-xs font-normal">
                  Scale Operations to $20M ARR. Daily tasks feed directly into this North Star metric.
                </p>
                <div className="pt-1 flex items-center gap-2 text-xs min-[375px]:text-sm font-mono text-brand-green font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Deterministic Automated Rollup</span>
                </div>
              </div>

              {/* Circular Goal Ring */}
              <div
                className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center shrink-0 cursor-pointer"
                onMouseEnter={() => setHoveredChart('goal')}
                onMouseLeave={() => setHoveredChart(null)}
                onClick={() => setHoveredChart((prev) => (prev === 'goal' ? null : 'goal'))}
              >
                <AnimatePresence>
                  {hoveredChart === 'goal' && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.94, y: 4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94, y: 4 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
                      className="pointer-events-none absolute -top-7 right-0 z-20 rounded-md bg-espresso px-2 py-1 text-[11px] font-mono font-bold text-white shadow-sm whitespace-nowrap"
                    >
                      {goalPercentage}% · $20M ARR Goal
                    </motion.div>
                  )}
                </AnimatePresence>
                <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
                  <circle
                    cx="48"
                    cy="48"
                    r={ringRadius}
                    fill="none"
                    stroke="#f7d7b0"
                    strokeWidth="7"
                  />
                  <motion.circle
                    cx="48"
                    cy="48"
                    r={ringRadius}
                    fill="none"
                    stroke="#2e936f"
                    strokeWidth="7"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={isRollupInView ? { strokeDashoffset } : { strokeDashoffset: circumference }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : hasInteracted ? 0.55 : 1.0,
                      delay: shouldReduceMotion || hasInteracted ? 0 : 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <CountingPercent
                    value={goalPercentage}
                    active={isRollupInView}
                    className="font-heading font-extrabold text-base sm:text-lg text-espresso"
                  />
                  <span className="text-[11px] font-mono font-bold text-brand-green">
                    {goalPercentage === 100 ? 'Achieved' : 'On Track'}
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </motion.section>

      {/* ==================================================================== */}
      {/* SECTION C — One Connected View: Interactive Hub-and-Spoke Diagram   */}
      {/* ==================================================================== */}
      <motion.section
        ref={sectionCRef}
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        animate={isSectionCInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="w-full p-4 sm:p-6 lg:p-8 bg-white rounded-3xl border border-brand-peach/80 shadow-warm-sm hover:shadow-warm-md transition-shadow duration-300 space-y-5 sm:space-y-6"
      >
        <div className="border-b border-brand-peach/40 pb-4">
          <div className="space-y-1">
            <motion.h2
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              animate={isSectionCInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="text-[26px] min-[375px]:text-[28px] sm:text-3xl font-heading font-extrabold text-espresso"
            >
              Everything Works Together.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
              animate={isSectionCInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base text-terracotta"
            >
              Goals, projects, tasks, and team progress form one single source of organizational truth. Select any node to explore.
            </motion.p>
          </div>
        </div>

        {/* Hub-and-Spoke Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* Left/Center: Visual Spoke Nodes */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-2.5 min-[360px]:gap-3 sm:gap-4 relative p-2.5 min-[360px]:p-3 sm:p-4 rounded-2xl bg-surface-ambient border border-brand-peach/60">
            {[
              {
                id: 'goals',
                label: '1. Strategic Goals',
                icon: Target,
                tag: 'North Star',
                mobileTagLines: ['North', 'Star'],
                color: 'border-brand-orange text-brand-orange'
              },
              {
                id: 'projects',
                label: '2. Core Projects',
                icon: FolderKanban,
                tag: 'Deliverables',
                mobileTagLines: ['Deliver-', 'ables'],
                color: 'border-amber-400 text-amber-600'
              },
              {
                id: 'tasks',
                label: '3. Everyday Tasks',
                icon: ListChecks,
                tag: 'Actionable',
                mobileTagLines: ['Action-', 'able'],
                color: 'border-brand-green text-brand-green'
              },
              {
                id: 'team',
                label: '4. Team Progress',
                icon: Users,
                tag: 'Pods & Owners',
                mobileTagLines: ['Pods &', 'Owners'],
                color: 'border-brand-orange text-brand-orange'
              },
            ].map((spoke, idx) => {
              const Icon = spoke.icon;
              const isSelected = selectedSpoke === spoke.id;
              const delay = shouldReduceMotion ? 0 : 0.08 * idx;

              return (
                <motion.div
                  key={spoke.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                  animate={
                    isSectionCInView || shouldReduceMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }
                  }
                  transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setSelectedSpoke(spoke.id)}
                  className={`cursor-pointer rounded-2xl sm:rounded-3xl p-3.5 min-[360px]:p-4 sm:p-5 border transition-all duration-300 flex flex-col justify-between group h-full min-h-[148px] sm:min-h-[168px] ${
                    isSelected
                      ? 'bg-white border-brand-orange shadow-warm-md ring-2 ring-brand-orange/20 scale-[1.01]'
                      : 'bg-white hover:bg-surface-ambient/60 border-brand-peach/80 hover:border-brand-orange/40 shadow-[0_4px_16px_-4px_rgba(241,94,28,0.06)] hover:-translate-y-0.5 hover:shadow-warm-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5 min-[360px]:gap-2 sm:gap-3 mb-2.5 sm:mb-3 min-w-0">
                    <div className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center font-bold shrink-0 transition-transform duration-200 group-hover:scale-105 shadow-sm ${
                      isSelected ? 'bg-gradient-to-br from-brand-orange to-[#d94e10] text-white shadow-glow-orange' : 'bg-surface-tier1 text-brand-orange border border-brand-peach/60'
                    }`}>
                      <Icon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                    </div>
                    <span className="min-w-0 flex flex-col sm:inline-flex sm:flex-row items-center sm:items-baseline justify-center text-center text-[10px] min-[360px]:text-xs font-mono font-bold text-terracotta-muted px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-full bg-surface-tier1 border border-brand-peach/50 leading-tight">
                      <span className="sm:hidden">{spoke.mobileTagLines[0]}</span>
                      <span className="sm:hidden">{spoke.mobileTagLines[1]}</span>
                      <span className="hidden sm:inline">{spoke.tag}</span>
                    </span>
                  </div>
                  <div className="mt-auto">
                    <h4 className={`font-heading font-extrabold text-[15px] sm:text-lg transition-colors duration-200 leading-snug ${
                      isSelected ? 'text-brand-orange' : 'text-espresso group-hover:text-brand-orange'
                    }`}>
                      {spoke.label}
                    </h4>
                    <span className="text-xs sm:text-sm font-medium text-brand-orange mt-1 block">
                      {isSelected ? '● Currently Selected' : 'Click to inspect'}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Dynamic Explanation Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSpoke}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-brand-peach/80 shadow-warm-md space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs min-[375px]:text-sm font-mono font-extrabold text-brand-orange uppercase tracking-wider">
                    {SPOKES_DATA[selectedSpoke as keyof typeof SPOKES_DATA].badge}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-brand-orange-light text-brand-orange flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-espresso">
                  {SPOKES_DATA[selectedSpoke as keyof typeof SPOKES_DATA].title}
                </h3>

                <p className="text-base text-terracotta leading-relaxed font-normal">
                  {SPOKES_DATA[selectedSpoke as keyof typeof SPOKES_DATA].description}
                </p>

                <div className="p-3.5 rounded-xl bg-surface-tier1 border border-brand-peach/60 space-y-1">
                  <span className="text-xs min-[375px]:text-sm font-mono font-extrabold text-espresso uppercase tracking-wider block">
                    Core Benefit:
                  </span>
                  <p className="text-sm min-[375px]:text-base text-terracotta font-medium">
                    {SPOKES_DATA[selectedSpoke as keyof typeof SPOKES_DATA].benefit}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </motion.section>

      {/* ==================================================================== */}
      {/* FINAL CTA: See Astrav in Action. (Book a Demo button)                */}
      {/* ==================================================================== */}
      <motion.section
        ref={sectionDRef}
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        animate={isSectionDInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full rounded-3xl bg-gradient-to-r from-[#fffbf7] via-[#fff5ee] to-[#fef2e8] p-6 sm:p-8 lg:p-10 border-2 border-brand-peach/80 shadow-warm-md text-center space-y-4"
      >
        <div className="max-w-xl mx-auto space-y-2">
          <h2 className="text-[26px] min-[375px]:text-[28px] sm:text-3xl font-heading font-extrabold text-espresso">
            See Astrav in Action.
          </h2>
          <p className="text-base sm:text-lg text-terracotta">
            Book a quick 15-minute walkthrough to experience how automated rollups and aligned pods transform execution.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
          <button
            type="button"
            onClick={openDemoModal}
            className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-base font-heading font-bold text-white bg-brand-orange hover:bg-brand-orange-hover rounded-full shadow-lg shadow-brand-orange/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
          >
            <span>Book a Demo</span>
            <ArrowRight className="w-4.5 h-4.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
          <Link
            to="/product/automated-progress-rollups"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-heading font-bold text-espresso bg-white hover:bg-brand-orange-light rounded-full border border-brand-peach hover:border-brand-orange hover:text-brand-orange shadow-warm-sm hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            <span>Explore Rollup Engine</span>
          </Link>
        </div>
      </motion.section>

    </div>
  );
};

export default HowItWorksPage;
