import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  Users,
  CheckSquare,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Activity,
  Calendar,
  ShieldCheck,
  Check,
  Target,
  FolderKanban,
  ListChecks,
} from 'lucide-react';
import { CTASection } from '../../../components/common/CTASection';
import { IllustratedCardBadge, type IllustratedBadgeVariant } from '../../../components/common/IllustratedCardBadge';
import { AnimatedNumber } from '../../../components/common/FeatureMotion';

const TEAMWORK_STAGES = [
  {
    id: 'stage-1',
    stepNumber: '1',
    stageNumber: 'Stage 1',
    title: 'Team Goals',
    status: 'Planned',
    badgeClass: 'bg-brand-orange-light text-brand-orange border-brand-orange/30',
    stepBadgeClass: 'bg-[#fff4ed] text-brand-orange border border-brand-orange/30',
    desc: 'Set sprint priorities from high-level company targets.',
    sampleCard: 'Q3 Security Sprint',
    illustrationVariant: 'goal' as IllustratedBadgeVariant,
    icon: Target,
    iconContainer: 'bg-gradient-to-br from-[#fff4ed] to-[#ffe5d6] text-brand-orange border border-brand-orange/30 shadow-sm shadow-brand-orange/10',
  },
  {
    id: 'stage-2',
    stepNumber: '2',
    stageNumber: 'Stage 2',
    title: 'Assigned Work',
    status: 'Scoped',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    stepBadgeClass: 'bg-[#fefbf0] text-amber-800 border border-amber-200',
    desc: 'Break goals into clear tasks and assign team owners.',
    sampleCard: '14 Tasks • Core Pod',
    illustrationVariant: 'projects' as IllustratedBadgeVariant,
    icon: FolderKanban,
    iconContainer: 'bg-gradient-to-br from-[#fefbf0] via-[#fef6dc] to-[#fdeec0] text-amber-700 border border-brand-yellow/35 shadow-sm shadow-brand-yellow/10',
  },
  {
    id: 'stage-3',
    stepNumber: '3',
    stageNumber: 'Stage 3',
    title: 'Daily Tasks',
    status: 'In Progress',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    stepBadgeClass: 'bg-[#edf7f3] text-brand-green border border-brand-green/30',
    desc: 'Engineers and designers complete assigned deliverables.',
    sampleCard: 'API Gateway Review #402',
    illustrationVariant: 'tasks' as IllustratedBadgeVariant,
    icon: ListChecks,
    iconContainer: 'bg-gradient-to-br from-[#fff4ed] to-[#ffe5d6] text-brand-orange border border-brand-orange/30 shadow-sm shadow-brand-orange/10',
  },
  {
    id: 'stage-4',
    stepNumber: '4',
    stageNumber: 'Stage 4',
    title: 'Completed Results',
    status: 'Completed',
    badgeClass: 'bg-brand-green-light text-brand-green border-brand-green/30',
    stepBadgeClass: 'bg-[#edf7f3] text-brand-green border border-brand-green/30',
    desc: 'Completed work updates overall project progress automatically.',
    sampleCard: '100% Verified & Live',
    illustrationVariant: 'progress' as IllustratedBadgeVariant,
    icon: TrendingUp,
    iconContainer: 'bg-gradient-to-br from-[#edf7f3] to-[#daf1e7] text-brand-green border border-brand-green/30 shadow-sm shadow-brand-green/10',
  },
];

interface ManagerTask {
  id: string;
  title: string;
  pod: string;
  progress: number;
  status: 'In Progress' | 'Blocked' | 'Completed';
  blockerDetail?: string;
  nextAction: string;
  owner: string;
}

const SAMPLE_TASKS: ManagerTask[] = [
  {
    id: 'task-1',
    title: 'Payment Webhook Integration',
    pod: 'Billing Pod',
    progress: 45,
    status: 'Blocked',
    blockerDetail: 'Waiting on third-party credentials for more than 48 hours.',
    nextAction: 'Reassign credential review to team lead to unblock progress.',
    owner: 'Priya K.',
  },
  {
    id: 'task-2',
    title: 'Login & Authentication Setup',
    pod: 'Identity Pod',
    progress: 85,
    status: 'In Progress',
    nextAction: 'Final code review queued for peer check before release.',
    owner: 'Marcus T.',
  },
  {
    id: 'task-3',
    title: 'Database Performance Upgrade',
    pod: 'Platform Pod',
    progress: 100,
    status: 'Completed',
    nextAction: 'Migration finished with zero downtime. Project status updated.',
    owner: 'Elena R.',
  },
  {
    id: 'task-4',
    title: 'Settings Page Redesign',
    pod: 'Frontend Pod',
    progress: 70,
    status: 'In Progress',
    nextAction: 'Component tests complete; ready for visual review.',
    owner: 'David S.',
  },
];

export const Managers: React.FC = () => {
  useEffect(() => {
    document.title = 'Astrav for Managers — Keep Your Team Moving Together';
    window.scrollTo(0, 0);
  }, []);

  const shouldReduceMotion = useReducedMotion();

  // Section A: Turn Plans Into Teamwork
  const sectionARef = useRef<HTMLDivElement>(null);
  const isSectionAInView = useInView(sectionARef, { once: true, amount: 0.15 });

  // Section B: Spot Delays Earlier
  const sectionBRef = useRef<HTMLDivElement>(null);
  const isSectionBInView = useInView(sectionBRef, { once: true, amount: 0.15 });
  const [selectedTaskId, setSelectedTaskId] = useState<string>('task-1');

  // Section C: Team's Progress, At a Glance
  const sectionCRef = useRef<HTMLDivElement>(null);
  const isSectionCInView = useInView(sectionCRef, { once: true, amount: 0.18 });
  const [hoveredMetric, setHoveredMetric] = useState<string | null>(null);

  const activeTask = SAMPLE_TASKS.find((t) => t.id === selectedTaskId) || SAMPLE_TASKS[0];

  return (
    <div className="w-full max-w-[1720px] 2xl:max-w-[1840px] mx-auto px-4 sm:px-6 lg:px-[60px] pt-[80px] sm:pt-20 lg:pt-16 pb-6 sm:pb-8 flex flex-col space-y-6 sm:space-y-8">
      {/* ==================================================================== */}
      {/* HERO SECTION: Balanced two-column layout on desktop, stacked on mobile */}
      {/* ==================================================================== */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-7 lg:gap-8 xl:gap-12 w-full">
        {/* Left Column: Heading and Supporting Text */}
        <div className="w-full lg:w-[46%] xl:w-[44%] 2xl:w-[42%] text-left space-y-3 sm:space-y-4 shrink-0">
          <motion.h1
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl min-[360px]:text-[32px] min-[390px]:text-[36px] min-[430px]:text-[40px] sm:text-5xl lg:text-[42px] xl:text-[48px] 2xl:text-[54px] font-extrabold text-espresso tracking-tight font-heading leading-[1.14] text-left"
          >
            Keep Your Team <br className="hidden sm:inline" />
            <span className="text-brand-orange whitespace-nowrap">Moving Together.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-base min-[375px]:text-lg sm:text-xl text-terracotta leading-relaxed font-normal max-w-lg text-left"
          >
            Organize everyday work, track progress automatically, and spot delays before they become bigger problems.
          </motion.p>
        </div>

        {/* Right Column: Prominent Manager Command Center Supporting Visual */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="w-full lg:w-[54%] xl:w-[56%] 2xl:w-[58%] flex items-center justify-center lg:justify-end"
        >
          <picture className="block w-full max-w-[540px] sm:max-w-[620px] lg:max-w-[960px] 2xl:max-w-[1040px] overflow-hidden lg:overflow-visible">
            {/* Desktop and Tablet: landscape manager oversight visual with natural feathering */}
            <source
              media="(min-width: 640px)"
              srcSet="/assets/astrav_managers_hero.webp"
              type="image/webp"
            />
            {/* Mobile: dedicated high-clarity mobile visual with natural edge blending */}
            <source
              srcSet="/assets/astrav_managers_mobile.webp"
              type="image/webp"
            />
            <img
              src="/assets/astrav_managers_hero.png"
              alt="Astrav for Managers - Oversight of team workload, urgent approvals, resource allocation, and milestone delivery"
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
      {/* SECTION A — Turn Plans Into Teamwork (Stages & Animated Connectors)  */}
      {/* ==================================================================== */}
      <motion.section
        ref={sectionARef}
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        animate={isSectionAInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-full p-4 sm:p-6 lg:p-8 bg-white rounded-3xl border border-brand-peach/80 shadow-warm-sm hover:shadow-warm-md transition-shadow duration-300 relative overflow-hidden space-y-5"
      >
        <div className="max-w-2xl space-y-1 text-left">
          <motion.h2
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            animate={isSectionAInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="text-[26px] min-[375px]:text-[28px] sm:text-3xl font-heading font-extrabold text-espresso"
          >
            Turn Plans Into Teamwork
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
            animate={isSectionAInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-base text-terracotta mt-1 leading-relaxed"
          >
            Organize work in 4 simple stages, from high-level planning down to finished results.
          </motion.p>
        </div>

        {/* 4 Connected Stages */}
        <div className="relative pt-1">
          {/* Animated Connecting Track Line on Desktop */}
          <div className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-[3px] bg-brand-peach/40 -z-0">
            <motion.div
              initial={{ width: '0%' }}
              animate={{
                width: isSectionAInView || shouldReduceMotion ? '100%' : '0%',
              }}
              transition={{ duration: shouldReduceMotion ? 0 : 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-gradient-to-r from-brand-orange via-brand-yellow to-brand-green"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {TEAMWORK_STAGES.map((stage, idx) => {
              const delay = shouldReduceMotion ? 0 : 0.08 * idx;

              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
                  animate={
                    isSectionAInView || shouldReduceMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: shouldReduceMotion ? 0 : 14 }
                  }
                  transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl sm:rounded-3xl p-4 sm:p-5 lg:p-6 bg-white border border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-brand-orange/40 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="flex flex-col space-y-2.5 sm:space-y-3 lg:space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span
                        className={`w-7 h-7 rounded-full text-xs font-mono font-bold flex items-center justify-center ${stage.stepBadgeClass}`}
                      >
                        {stage.stepNumber}
                      </span>
                      <span
                        className={`text-[11px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full border ${stage.badgeClass}`}
                      >
                        {stage.status}
                      </span>
                    </div>

                    <div className="flex items-center justify-start transition-transform duration-200 group-hover:scale-105 origin-left">
                      <IllustratedCardBadge variant={stage.illustrationVariant} size="md" />
                    </div>

                    <div>
                      <h3 className="font-heading font-extrabold text-[17px] sm:text-lg text-espresso mb-1 group-hover:text-brand-orange transition-colors duration-200">
                        {stage.title}
                      </h3>
                      <p className="text-sm text-terracotta leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 sm:mt-4 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-surface-tier1 border border-brand-peach/60 shadow-warm-2xs flex items-center justify-between text-[13px] sm:text-sm font-heading font-bold text-espresso transition-colors duration-200 group-hover:bg-surface-tier1/80">
                    <span className="truncate pr-2">{stage.sampleCard}</span>
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${
                        idx === 3 ? 'text-brand-green' : 'text-terracotta-muted'
                      }`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* ==================================================================== */}
      {/* SECTION B — Spot Delays Earlier (Interactive Task Flow Diagram)      */}
      {/* ==================================================================== */}
      <motion.section
        ref={sectionBRef}
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-full p-4 sm:p-6 lg:p-8 bg-white rounded-3xl border border-brand-peach/80 shadow-warm-sm hover:shadow-warm-md transition-shadow duration-300 relative overflow-hidden space-y-5"
      >
        <div className="max-w-2xl space-y-1 text-left">
          <motion.h2
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="text-[26px] min-[375px]:text-[28px] sm:text-3xl font-heading font-extrabold text-espresso"
          >
            Know What Needs Attention.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
            animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-base text-terracotta mt-1 leading-relaxed"
          >
            Select a task below to see its status, spot delays, and review the recommended next action.
          </motion.p>
        </div>

        {/* Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          {/* LEFT: Task Cards Selector (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-2.5">
            <div className="text-xs font-heading font-bold text-terracotta-muted uppercase tracking-wider px-1">
              Select a Task:
            </div>

            {SAMPLE_TASKS.map((task, idx) => {
              const isSelected = selectedTaskId === task.id;
              const isBlocked = task.status === 'Blocked';

              return (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                  animate={isSectionBInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.35,
                    delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => setSelectedTaskId(task.id)}
                  className={`group/task cursor-pointer p-3.5 rounded-2xl border transition-all duration-200 flex flex-col space-y-2 hover:-translate-y-0.5 hover:shadow-warm-sm ${
                    isSelected
                      ? isBlocked
                        ? 'bg-amber-50/70 border-brand-orange shadow-warm-sm ring-2 ring-brand-orange/30'
                        : 'bg-white border-brand-orange shadow-warm-sm ring-2 ring-brand-orange/20'
                      : 'bg-surface-ambient hover:bg-white border-brand-peach/70 shadow-warm-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-terracotta-muted">
                      {task.pod} • {task.owner}
                    </span>
                    <span
                      className={`text-xs font-mono font-bold uppercase px-2 py-0.5 rounded-full border flex items-center gap-1 ${
                        isBlocked
                          ? 'bg-brand-orange-light text-brand-orange border-brand-orange/30'
                          : task.status === 'Completed'
                          ? 'bg-brand-green-light text-brand-green border-brand-green/30'
                          : 'bg-blue-50 text-blue-700 border-blue-200'
                      }`}
                    >
                      {isBlocked && <AlertTriangle className="w-3 h-3 text-brand-orange" />}
                      {task.status}
                    </span>
                  </div>

                  <h4 className="font-heading font-bold text-[16px] sm:text-sm text-espresso leading-snug group-hover/task:text-brand-orange transition-colors duration-200">
                    {task.title}
                  </h4>

                  {/* Progress Mini Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono text-terracotta">
                      <span>Progress</span>
                      <AnimatedNumber value={task.progress} suffix="%" className="font-bold tabular-nums" />
                    </div>
                    <div className="w-full h-2 rounded-full bg-white border border-brand-peach/60 overflow-hidden">
                      <motion.div
                        initial={{ width: '0%' }}
                        animate={{
                          width: isSectionBInView || shouldReduceMotion ? `${task.progress}%` : '0%',
                        }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.9,
                          delay: shouldReduceMotion ? 0 : 0.14 + idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`h-full rounded-full transition-[filter] duration-200 group-hover/task:brightness-105 ${
                          isBlocked
                            ? 'bg-brand-orange'
                            : task.status === 'Completed'
                            ? 'bg-brand-green'
                            : 'bg-brand-yellow'
                        }`}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT: 4-Step Diagram Flow (lg:col-span-7) */}
          <div className="lg:col-span-7 p-4 sm:p-5 rounded-3xl bg-surface-ambient border border-brand-peach/90 shadow-warm-xs space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTask.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6, scale: shouldReduceMotion ? 1 : 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6, scale: shouldReduceMotion ? 1 : 0.99 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-brand-peach/60">
                  <div>
                    <span className="text-xs font-mono font-bold text-brand-orange uppercase block">
                      Task Detail
                    </span>
                    <h3 className="font-heading font-bold text-[18px] sm:text-base text-espresso">
                      {activeTask.title}
                    </h3>
                  </div>
                  <span className="text-xs font-mono font-bold bg-white px-2.5 py-1 rounded-full border border-brand-peach text-terracotta">
                    Owner: {activeTask.owner}
                  </span>
                </div>

                {/* 4 Steps */}
                <div className="space-y-3">
                  {/* Step 1: Tasks */}
                  <div className="p-3 rounded-xl bg-white border border-brand-peach/60 hover:border-brand-peach transition-colors duration-200 flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-surface-tier1 text-brand-orange flex items-center justify-center font-bold text-xs shrink-0 border border-brand-peach/70 shadow-2xs">
                      01
                    </div>
                    <div>
                      <div className="text-xs font-heading font-bold text-terracotta uppercase">
                        Assigned Work
                      </div>
                      <div className="text-sm font-heading font-bold text-espresso">
                        {activeTask.title} assigned to {activeTask.pod}
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Progress */}
                  <div className="p-3 rounded-xl bg-white border border-brand-peach/60 hover:border-brand-peach transition-colors duration-200 flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-surface-tier1 text-brand-orange flex items-center justify-center font-bold text-xs shrink-0 border border-brand-peach/70 shadow-2xs">
                      02
                    </div>
                    <div className="w-full space-y-1">
                      <div className="flex justify-between items-center gap-2 text-xs font-heading font-bold text-terracotta">
                        <span className="uppercase">Current Progress</span>
                        <span className="font-mono text-espresso font-bold whitespace-nowrap shrink-0 tabular-nums">{activeTask.progress}% Complete</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-surface-ambient border border-brand-peach/60 overflow-hidden">
                        <motion.div
                          initial={{ width: '0%' }}
                          animate={{ width: `${activeTask.progress}%` }}
                          transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
                          className={`h-full rounded-full ${
                            activeTask.status === 'Blocked'
                              ? 'bg-brand-orange'
                              : activeTask.status === 'Completed'
                              ? 'bg-brand-green'
                              : 'bg-brand-yellow'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Blocked Work */}
                  <div
                    className={`p-3 rounded-xl border flex items-start gap-2.5 transition-colors duration-200 ${
                      activeTask.status === 'Blocked'
                        ? 'bg-brand-orange-light/50 border-brand-orange/60'
                        : 'bg-white border-brand-peach/60'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs ${
                        activeTask.status === 'Blocked'
                          ? 'bg-brand-orange text-white'
                          : 'bg-surface-tier1 text-brand-green border border-brand-peach/70'
                      }`}
                    >
                      03
                    </div>
                    <div>
                      <div
                        className={`text-xs font-heading font-bold uppercase ${
                          activeTask.status === 'Blocked' ? 'text-brand-orange' : 'text-terracotta'
                        }`}
                      >
                        {activeTask.status === 'Blocked' ? 'Delayed Work Detected' : 'Blocker Check'}
                      </div>
                      <div className="text-sm font-heading font-bold text-espresso">
                        {activeTask.blockerDetail || 'No delays detected. Work is moving forward on schedule.'}
                      </div>
                    </div>
                  </div>

                  {/* Step 4: Next Action */}
                  <div className="p-3 rounded-xl bg-gradient-to-r from-white to-[#fffbf7] border-2 border-brand-green/60 flex items-start gap-2.5 shadow-warm-xs">
                    <div className="w-8 h-8 rounded-xl bg-brand-green text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm shadow-brand-green/30">
                      04
                    </div>
                    <div>
                      <div className="text-xs font-heading font-bold text-brand-green uppercase">
                        Next Action
                      </div>
                      <div className="text-sm font-heading font-bold text-espresso">
                        {activeTask.nextAction}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.section>

      {/* ==================================================================== */}
      {/* SECTION C — Team's Progress, At a Glance                            */}
      {/* ==================================================================== */}
      <motion.section
        ref={sectionCRef}
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        animate={isSectionCInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-full p-4 sm:p-6 lg:p-8 bg-white rounded-3xl border border-brand-peach/80 shadow-warm-sm hover:shadow-warm-md transition-shadow duration-300 space-y-5"
      >
        <div className="max-w-2xl space-y-1 text-left">
          <motion.h2
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            animate={isSectionCInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="text-[26px] min-[375px]:text-[28px] sm:text-3xl font-heading font-extrabold text-espresso"
          >
            Your Team's Progress, At a Glance.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
            animate={isSectionCInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-base text-terracotta mt-1 leading-relaxed"
          >
            Keep team workloads balanced and track project deadlines without constant follow-ups.
          </motion.p>
        </div>

        {/* 4 Connected Operational Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* 1. Team Workload */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            animate={isSectionCInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setHoveredMetric('workload')}
            onMouseLeave={() => setHoveredMetric(null)}
            onClick={() => setHoveredMetric((prev) => (prev === 'workload' ? null : 'workload'))}
            className="group relative p-5 sm:p-6 rounded-3xl bg-white border border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-brand-green/40 transition-all duration-300 flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between text-sm sm:text-xs font-heading font-bold text-terracotta mb-3">
                <span className="flex items-center gap-2.5">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#edf7f3] to-[#daf1e7] text-brand-green border border-brand-green/30 flex items-center justify-center shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-105">
                    <Activity className="w-5.5 h-5.5 stroke-[2]" />
                  </div>
                  <span>Team Workload</span>
                </span>
                <span className="font-mono text-brand-green font-bold text-xs bg-brand-green-light px-2.5 py-0.5 rounded-full border border-brand-green/20">Balanced</span>
              </div>
              <div className="text-[22px] font-extrabold font-heading text-espresso">
                4 Active Pods
              </div>
              <p className="text-sm text-terracotta-muted mt-1 leading-relaxed">
                74% average workload; no burnout risk
              </p>
            </div>

            <div className="relative space-y-1.5 pt-2 border-t border-brand-peach/40">
              <AnimatePresence>
                {hoveredMetric === 'workload' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: 4 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
                    className="pointer-events-none absolute -top-7 right-0 z-20 rounded-md bg-espresso px-2 py-1 text-[11px] font-mono font-bold text-white shadow-sm whitespace-nowrap"
                  >
                    74% Capacity · Balanced
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="w-full h-2.5 rounded-full bg-surface-tier1 border border-brand-peach/60 overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{
                    width: isSectionCInView || shouldReduceMotion ? '74%' : '0%',
                  }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-brand-green transition-[filter] duration-200 group-hover:brightness-105"
                />
              </div>
              <div className="flex justify-between text-xs font-mono text-terracotta-muted">
                <span>Healthy Distribution</span>
                <AnimatedNumber value={74} suffix="% Load" className="text-brand-green font-semibold tabular-nums" />
              </div>
            </div>
          </motion.div>

          {/* 2. Task Completion */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            animate={isSectionCInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setHoveredMetric('completion')}
            onMouseLeave={() => setHoveredMetric(null)}
            onClick={() => setHoveredMetric((prev) => (prev === 'completion' ? null : 'completion'))}
            className="group relative p-5 sm:p-6 rounded-3xl bg-white border border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-brand-orange/40 transition-all duration-300 flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between text-sm sm:text-xs font-heading font-bold text-terracotta mb-3">
                <span className="flex items-center gap-2.5">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#fff4ed] to-[#ffe5d6] text-brand-orange border border-brand-orange/30 flex items-center justify-center shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-105">
                    <ListChecks className="w-5.5 h-5.5 stroke-[2]" />
                  </div>
                  <span>Task Completion</span>
                </span>
                <AnimatedNumber
                  value={88}
                  suffix="%"
                  className="font-mono text-brand-orange font-bold text-xs bg-brand-orange-light px-2.5 py-0.5 rounded-full border border-brand-orange/20 tabular-nums"
                />
              </div>
              <div className="text-[22px] font-extrabold font-heading text-espresso">
                44 / 50 Tasks
              </div>
              <p className="text-sm text-terracotta-muted mt-1 leading-relaxed">
                Paced 2 days ahead of sprint schedule
              </p>
            </div>

            <div className="relative space-y-1.5 pt-2 border-t border-brand-peach/40">
              <AnimatePresence>
                {hoveredMetric === 'completion' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: 4 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
                    className="pointer-events-none absolute -top-7 right-0 z-20 rounded-md bg-espresso px-2 py-1 text-[11px] font-mono font-bold text-white shadow-sm whitespace-nowrap"
                  >
                    88% · 44 / 50 Tasks
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="w-full h-2.5 rounded-full bg-surface-tier1 border border-brand-peach/60 overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{
                    width: isSectionCInView || shouldReduceMotion ? '88%' : '0%',
                  }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.95, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-brand-orange to-brand-yellow transition-[filter] duration-200 group-hover:brightness-105"
                />
              </div>
              <div className="flex justify-between text-xs font-mono text-terracotta-muted">
                <span>44 Verified</span>
                <span className="text-brand-orange font-semibold">6 In Review</span>
              </div>
            </div>
          </motion.div>

          {/* 3. Project Progress */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            animate={isSectionCInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setHoveredMetric('project')}
            onMouseLeave={() => setHoveredMetric(null)}
            onClick={() => setHoveredMetric((prev) => (prev === 'project' ? null : 'project'))}
            className="group relative p-5 sm:p-6 rounded-3xl bg-white border border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-brand-yellow/50 transition-all duration-300 flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between text-sm sm:text-xs font-heading font-bold text-terracotta mb-3">
                <span className="flex items-center gap-2.5">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#fefbf0] via-[#fef6dc] to-[#fdeec0] text-amber-700 border border-brand-yellow/35 flex items-center justify-center shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-105">
                    <TrendingUp className="w-5.5 h-5.5 stroke-[2]" />
                  </div>
                  <span>Project Progress</span>
                </span>
                <AnimatedNumber
                  value={91}
                  suffix="%"
                  className="font-mono text-amber-800 font-bold text-xs bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 tabular-nums"
                />
              </div>
              <div className="text-[22px] font-extrabold font-heading text-espresso">
                Core Platform
              </div>
              <p className="text-sm text-terracotta-muted mt-1 leading-relaxed">
                Progress calculated from completed tasks
              </p>
            </div>

            <div className="relative space-y-1.5 pt-2 border-t border-brand-peach/40">
              <AnimatePresence>
                {hoveredMetric === 'project' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: 4 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
                    className="pointer-events-none absolute -top-7 right-0 z-20 rounded-md bg-espresso px-2 py-1 text-[11px] font-mono font-bold text-white shadow-sm whitespace-nowrap"
                  >
                    91% · Core Platform
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="w-full h-2.5 rounded-full bg-surface-tier1 border border-brand-peach/60 overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{
                    width: isSectionCInView || shouldReduceMotion ? '91%' : '0%',
                  }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.95, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-brand-yellow to-brand-green transition-[filter] duration-200 group-hover:brightness-105"
                />
              </div>
              <div className="flex justify-between text-xs font-mono text-terracotta-muted">
                <span>Milestone 3</span>
                <span className="text-brand-green font-semibold">On Track</span>
              </div>
            </div>
          </motion.div>

          {/* 4. Upcoming Deadlines */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            animate={isSectionCInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="group p-5 sm:p-6 rounded-3xl bg-white border border-brand-peach/80 shadow-[0_4px_20px_-4px_rgba(241,94,28,0.06),0_2px_6px_-2px_rgba(39,24,18,0.04)] hover:-translate-y-1 hover:shadow-warm-md hover:border-brand-orange/40 transition-all duration-300 flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between text-sm sm:text-xs font-heading font-bold text-terracotta mb-3">
                <span className="flex items-center gap-2.5">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#fff4ed] to-[#ffe5d6] text-brand-orange border border-brand-orange/30 flex items-center justify-center shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-105">
                    <Calendar className="w-5.5 h-5.5 stroke-[2]" />
                  </div>
                  <span>Deadlines</span>
                </span>
                <span className="font-mono font-bold text-brand-orange text-xs bg-brand-orange-light px-2.5 py-0.5 rounded-full border border-brand-orange/20">In 3 Days</span>
              </div>
              <div className="text-[22px] font-extrabold font-heading text-espresso">
                Product Release
              </div>
              <p className="text-sm text-terracotta-muted mt-1 leading-relaxed">
                Scheduled for Friday deployment
              </p>
            </div>

            <div className="pt-2 border-t border-brand-peach/40 flex items-center gap-1.5 text-xs font-heading font-semibold text-brand-green">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>All 3 review gates passed</span>
            </div>
          </motion.div>
        </div>

        <div className="text-left text-xs font-mono text-terracotta-muted">
          * Illustrative team data demonstrating automated sprint progress tracking.
        </div>
      </motion.section>

      {/* ==================================================================== */}
      {/* FINAL CTA                                                            */}
      {/* ==================================================================== */}
      <CTASection
        title="Spend Less Time"
        highlightTitle="Chasing Updates."
        description="Help your engineering and product pods stay aligned, resolve blockers days earlier, and ship on schedule."
        paddingY="pt-0 pb-2"
        paddingX="px-0"
      />
    </div>
  );
};
