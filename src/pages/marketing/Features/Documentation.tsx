import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FileText,
  Link2,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Code2,
  CheckSquare,
  Sparkles,
  ExternalLink,
  Layers,
  HelpCircle,
  Lightbulb,
  FileCheck,
  Zap,
} from 'lucide-react';
import { CTASection } from '../../../components/common/CTASection';
import { IllustratedCardBadge } from '../../../components/common/IllustratedCardBadge';
import { AnimatedProgress } from '../../../components/common/FeatureMotion';

interface LinkedTask {
  id: string;
  title: string;
  taskTag: string;
  pod: string;
  assignee: string;
  docTitle: string;
  docSection: string;
  decisionRationale: string;
  acceptanceCriteria: string[];
}

const LINKED_TASKS: LinkedTask[] = [
  {
    id: 'task-1',
    title: 'Idempotent Webhook Processing',
    taskTag: 'TASK-104',
    pod: 'Backend Pod',
    assignee: 'Priya Sharma',
    docTitle: 'PRD: Billing & Stripe Integration',
    docSection: 'Section 4.3 — Webhook Deduplication Architecture',
    decisionRationale:
      'Stripe delivers events at-least-once. To prevent duplicate customer charges, the webhook handler stores event IDs in Redis with a 72-hour TTL before database transaction commit.',
    acceptanceCriteria: [
      'Reject duplicate event IDs with HTTP 200 without reprocessing',
      'All webhook receipts logged with transaction hash and signature verification',
      'Telemetry alert fires if webhook retry backlog exceeds 5 events',
    ],
  },
  {
    id: 'task-2',
    title: 'Session Invalidation on Password Reset',
    taskTag: 'TASK-105',
    pod: 'SecOps Pod',
    assignee: 'Alex Mercer',
    docTitle: 'Security Architecture Decision Record (ADR-019)',
    docSection: 'Section 2.1 — Global Revocation Protocol',
    decisionRationale:
      'Per SOC2 Type II requirements, resetting an account password must immediately revoke all existing refresh tokens and terminate active JWT sessions across mobile and web.',
    acceptanceCriteria: [
      'Increment token_version column in user credentials table',
      'Active websocket streams receive forced logout payload within 500ms',
      'Audit log entry emitted with actor IP and device fingerprint',
    ],
  },
  {
    id: 'task-3',
    title: 'Mobile Navigation Sheet Gestures',
    taskTag: 'TASK-106',
    pod: 'Frontend Pod',
    assignee: 'Marcus Vance',
    docTitle: 'Design Spec: Mobile Navigation System',
    docSection: 'Section 3.2 — Velocity-Based Swipe Thresholds',
    decisionRationale:
      'Users navigating with one hand on mobile devices require physics-based spring dampening when dragging down bottom sheets to prevent accidental dismissals.',
    acceptanceCriteria: [
      'Fling gesture requires minimum 400px/s velocity to trigger close',
      'Reduced motion accessibility toggle disables physics bounce',
      'All touch targets exceed 44x44px Apple HIG guidelines',
    ],
  },
];

export const Documentation: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedTaskId, setSelectedTaskId] = useState<string>('task-1');

  useEffect(() => {
    document.title = 'Project Knowledge Specs — Astrav';
    window.scrollTo(0, 0);
  }, []);

  const activeTask =
    LINKED_TASKS.find((t) => t.id === selectedTaskId) || LINKED_TASKS[0];

  return (
    <div className="w-full max-w-[1720px] 2xl:max-w-[1840px] mx-auto px-4 sm:px-6 lg:px-[60px] pt-[80px] sm:pt-20 lg:pt-16 pb-6 sm:pb-8 flex flex-col space-y-6 sm:space-y-8 selection:bg-brand-orange selection:text-white">
      {/* ==================================================================== */}
      {/* HERO SECTION: Balanced two-column split layout on desktop, stacked on mobile */}
      {/* ==================================================================== */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-7 lg:gap-10 xl:gap-12 w-full">
        {/* Left Column: Heading and Supporting Text */}
        <div className="w-full lg:w-[50%] xl:w-[48%] 2xl:w-[46%] text-left space-y-3 sm:space-y-4 shrink-0">
          <motion.h1
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-full box-border text-[29px] min-[390px]:text-[31px] min-[430px]:text-[33px] sm:text-[44px] lg:text-[36px] xl:text-[42px] 2xl:text-[48px] font-extrabold text-espresso tracking-tight font-heading leading-[1.12] sm:leading-[1.15] text-left"
          >
            <span className="block whitespace-nowrap text-espresso">
              Connect Specifications
            </span>
            <span className="block whitespace-nowrap text-brand-orange">
              Directly to Live Work.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="text-base min-[375px]:text-lg sm:text-xl text-terracotta leading-relaxed font-normal max-w-lg text-left"
          >
            Never build without context. When team members select any task, the exact PRD requirements, architectural rationale, and acceptance criteria appear right beside it.
          </motion.p>
        </div>

        {/* Right Column: Prominent Project Knowledge & Specs Supporting Visual */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-[50%] xl:w-[52%] 2xl:w-[54%] flex items-center justify-center lg:justify-end"
        >
          <picture className="block w-full max-w-[540px] sm:max-w-[620px] lg:max-w-[960px] 2xl:max-w-[1040px] overflow-hidden lg:overflow-visible">
            {/* Desktop and Tablet: landscape visual with natural feathering */}
            <source
              media="(min-width: 640px)"
              srcSet="/assets/astrav_project_knowledge_specs_hero.webp"
              type="image/webp"
            />
            {/* Mobile: dedicated high-clarity mobile visual with natural edge blending */}
            <source
              srcSet="/assets/astrav_project_knowledge_specs_mobile.webp"
              type="image/webp"
            />
            <img
              src="/assets/astrav_project_knowledge_specs_hero.png"
              alt="Astrav Project Knowledge and Specs - Centralized documentation hub with PRD, UI specs, API docs, architecture specs, and live alignment"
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

      {/* 2. MAIN ATTRACTION: Interactive Task-to-Spec Knowledge Bridge */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="p-4 sm:p-6 lg:p-8 bg-white rounded-3xl border-2 border-brand-peach/80 shadow-warm-md hover:shadow-warm-lg transition-shadow duration-300 relative overflow-hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6 border-b border-brand-peach/50 relative z-10">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="text-[26px] min-[375px]:text-[28px] sm:text-3xl font-heading font-extrabold text-espresso"
            >
              Specification-to-Execution <span className="text-brand-orange">Bridge</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-base text-terracotta mt-1 leading-relaxed"
            >
              Click any active task to highlight its attached PRD section, technical decision, and verification criteria.
            </motion.p>
          </div>

          <div className="flex items-center gap-2 text-[13px] font-heading font-semibold text-terracotta-muted bg-surface-tier1 px-3 py-1.5 rounded-xl border border-brand-peach/50 hover:border-brand-orange/30 transition-colors duration-200 self-start sm:self-auto">
            <Link2 className="w-4 h-4 text-brand-orange" />
            <span>Zero Tab Switching</span>
          </div>
        </div>

        {/* 2-Column Split: Active Tasks on Left, Connected Knowledge Spec on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch relative z-10">
          {/* Left Column: Tasks List (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-mono font-bold text-terracotta-muted uppercase tracking-wider block">
              1. Select a Task Deliverable:
            </span>

            {LINKED_TASKS.map((task, idx) => {
              const isSelected = selectedTaskId === task.id;

              return (
                <motion.button
                  key={task.id}
                  type="button"
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.35,
                    delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                  onClick={() => setSelectedTaskId(task.id)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer select-none flex flex-col justify-between group ${
                    isSelected
                      ? 'bg-brand-orange-light/50 border-brand-orange shadow-warm-md scale-[1.01]'
                      : 'bg-surface-tier1/50 border-brand-peach/40 hover:border-brand-peach hover:bg-surface-tier1 hover:-translate-y-0.5 hover:shadow-warm-xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-brand-orange bg-white px-2.5 py-0.5 rounded-md border border-brand-peach/50">
                      {task.taskTag}
                    </span>
                    <span className="text-xs font-mono text-terracotta-muted">
                      {task.pod}
                    </span>
                  </div>

                  <h4 className="font-heading font-bold text-[17px] sm:text-base text-espresso flex items-center justify-between">
                    <span>{task.title}</span>
                    <ArrowRight className={`w-4 h-4 text-brand-orange transition-all duration-200 ${isSelected ? 'translate-x-1 opacity-100' : 'opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5'}`} />
                  </h4>

                  <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-brand-peach/30 text-sm sm:text-xs text-terracotta-muted">
                    <span>Assignee: {task.assignee}</span>
                    <span className="text-brand-green font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Spec Linked
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Column: Connected Knowledge Document Viewer (7 cols) */}
          <div className="group/doc lg:col-span-7 bg-surface-tier1/60 rounded-3xl p-4 sm:p-6 border-2 border-brand-peach/70 flex flex-col justify-between space-y-4">
            <div>
              {/* Document Header */}
              <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-brand-peach/50">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#fff4ed] to-[#ffe5d6] border border-brand-orange/30 flex items-center justify-center text-brand-orange shadow-sm shadow-brand-orange/10 shrink-0 transition-transform duration-200 group-hover/doc:scale-105">
                    <FileText className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
                  </div>
                  <div>
                    <h4 className="font-heading font-extrabold text-[18px] sm:text-base text-espresso">
                      {activeTask.docTitle}
                    </h4>
                    <span className="text-xs font-mono text-terracotta-muted">
                      {activeTask.docSection}
                    </span>
                  </div>
                </div>

                <span className="text-xs font-mono font-bold text-brand-green bg-white px-3 py-1 rounded-full border border-brand-green/30 self-start sm:self-auto">
                  Live Ground Truth
                </span>

                {/* Progressive specification connection line */}
                <motion.div
                  key={`bridge-line-${activeTask.id}`}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-brand-orange/60 via-brand-green/50 to-transparent pointer-events-none"
                />
              </div>

              {/* Architecture Decision / Rationale */}
              <motion.div
                key={activeTask.id + '-rationale'}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 space-y-2"
              >
                <div className="flex items-center gap-1.5 text-sm sm:text-xs font-heading font-bold text-espresso">
                  <Lightbulb className="w-4 h-4 text-brand-yellow fill-brand-yellow/30" />
                  <span>Why This Task Exists (Decision Rationale)</span>
                </div>
                <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-brand-peach/50 text-sm sm:text-base text-terracotta leading-relaxed shadow-warm-2xs hover:border-brand-peach transition-colors duration-200">
                  {activeTask.decisionRationale}
                </div>
              </motion.div>

              {/* Acceptance Criteria Checklist */}
              <motion.div
                key={activeTask.id + '-criteria'}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.3, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 space-y-2"
              >
                <div className="flex items-center gap-1.5 text-sm sm:text-xs font-heading font-bold text-espresso">
                  <CheckSquare className="w-4 h-4 text-brand-green" />
                  <span>Acceptance Criteria for Signoff Gate</span>
                </div>

                <div className="space-y-2">
                  {activeTask.acceptanceCriteria.map((item, idx) => (
                    <motion.div
                      key={`${activeTask.id}-crit-${idx}`}
                      initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 4 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.25,
                        delay: shouldReduceMotion ? 0 : 0.1 + idx * 0.045,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="p-3 bg-white rounded-xl border border-brand-peach/40 hover:border-brand-green/50 hover:shadow-warm-xs transition-all duration-200 flex items-start gap-2.5 text-sm text-espresso shadow-warm-2xs"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="pt-3.5 border-t border-brand-peach/40 flex items-center justify-between text-sm sm:text-xs text-terracotta-muted">
              <span>PRD revisions automatically notify assigned task owners.</span>
              <span className="font-heading font-bold text-brand-orange">
                Always Aligned
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3. Redesigned Premium Feature Cards with Micro-Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {/* Card 1: Context in Work */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
          className="p-4 sm:p-6 bg-white rounded-3xl border-2 border-brand-peach/80 hover:border-brand-orange/40 hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-3.5 min-w-0">
              <div className="transition-transform duration-200 group-hover:scale-105">
                <IllustratedCardBadge variant="docs" size="md" />
              </div>
              <span className="text-xs font-mono font-bold text-brand-orange bg-brand-orange-light px-2.5 sm:px-3 py-1 rounded-full border border-brand-orange/20 shrink-0 max-w-[65%] truncate sm:max-w-none sm:whitespace-nowrap">
                In-Flow Context
              </span>
            </div>

            <h3 className="font-heading font-extrabold text-[18px] sm:text-xl text-espresso mb-1.5 leading-snug group-hover:text-brand-orange transition-colors duration-200">
              Context in the Flow of Work
            </h3>
            <p className="text-sm sm:text-base text-terracotta leading-relaxed mb-4">
              Builders never ask "why are we doing this?". Technical constraints and business rationale are accessible directly inside the deliverable card.
            </p>

            {/* Micro PRD Excerpt Widget */}
            <div className="p-3 sm:p-3.5 rounded-2xl bg-surface-tier1/70 border border-brand-peach/50 space-y-1.5 text-xs font-mono transition-colors duration-200 group-hover:bg-surface-tier1">
              <span className="text-terracotta-muted text-[11px] uppercase block font-bold">
                Linked Spec Pill
              </span>
              <div className="p-2 bg-white rounded-xl border border-brand-peach/40 text-espresso truncate">
                PRD-04: Section 4.3 Deduplication Rationale
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-brand-peach/40 flex items-center text-sm font-heading font-semibold text-brand-orange">
            <span>Zero Handoff Confusion</span>
          </div>
        </motion.div>

        {/* Card 2: Living Documentation */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
          className="p-4 sm:p-6 bg-white rounded-3xl border-2 border-brand-peach/80 hover:border-brand-green/40 hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-3.5 min-w-0">
              <div className="transition-transform duration-200 group-hover:scale-105">
                <IllustratedCardBadge variant="projects" size="md" />
              </div>
              <span className="text-xs font-mono font-bold text-brand-green bg-brand-green-light px-2.5 sm:px-3 py-1 rounded-full border border-brand-green/20 shrink-0 max-w-[65%] truncate sm:max-w-none sm:whitespace-nowrap">
                Bidirectional
              </span>
            </div>

            <h3 className="font-heading font-extrabold text-[18px] sm:text-xl text-espresso mb-1.5 leading-snug group-hover:text-brand-green transition-colors duration-200">
              Living Documentation
            </h3>
            <p className="text-sm sm:text-base text-terracotta leading-relaxed mb-4">
              When product requirements change, affected tasks update automatically. No stale specifications buried in abandoned Google Docs.
            </p>

            {/* Micro Live Spec Status Badge Widget */}
            <div className="p-3 sm:p-3.5 rounded-2xl bg-surface-tier1/70 border border-brand-peach/50 flex items-center justify-between text-xs font-mono transition-colors duration-200 group-hover:bg-surface-tier1">
              <span className="text-terracotta">Spec Status:</span>
              <span className="text-brand-green font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Live Synced
              </span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-brand-peach/40 flex items-center text-sm font-heading font-semibold text-brand-green">
            <span>Always Synchronized</span>
          </div>
        </motion.div>

        {/* Card 3: Accelerated Onboarding */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: 0.19, ease: [0.16, 1, 0.3, 1] }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
          className="p-4 sm:p-6 bg-white rounded-3xl border-2 border-brand-peach/80 hover:border-amber-400/40 hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-3.5 min-w-0">
              <div className="transition-transform duration-200 group-hover:scale-105">
                <IllustratedCardBadge variant="teams" size="md" />
              </div>
              <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-2.5 sm:px-3 py-1 rounded-full border border-amber-200 shrink-0 max-w-[65%] truncate sm:max-w-none sm:whitespace-nowrap">
                3x Faster Ramp
              </span>
            </div>

            <h3 className="font-heading font-extrabold text-[18px] sm:text-xl text-espresso mb-1.5 leading-snug group-hover:text-amber-700 transition-colors duration-200">
              Accelerated Onboarding
            </h3>
            <p className="text-sm sm:text-base text-terracotta leading-relaxed mb-4">
              New team members ramp up 3x faster by inspecting past deliverables alongside their architectural decision records and acceptance checklists.
            </p>

            {/* Micro Ramp Metric Widget */}
            <div className="p-3 sm:p-3.5 rounded-2xl bg-surface-tier1/70 border border-brand-peach/50 space-y-2 text-xs font-mono transition-colors duration-200 group-hover:bg-surface-tier1">
              <div className="flex items-center justify-between">
                <span className="text-terracotta">Time to First PR:</span>
                <span className="text-amber-700 font-bold">2.4 Days (vs 9 Avg)</span>
              </div>
              <AnimatedProgress value={27} className="bg-amber-600 group-hover:brightness-105" trackClassName="h-1.5 bg-brand-peach/40" />
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-brand-peach/40 flex items-center text-sm font-heading font-semibold text-amber-700">
            <span>Frictionless Knowledge Transfer</span>
          </div>
        </motion.div>
      </div>

      {/* CTA */}
      <CTASection paddingY="pt-0 pb-2" paddingX="px-0" />
    </div>
  );
};
