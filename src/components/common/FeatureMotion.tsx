import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

interface AnimatedNumberProps {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
}

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  suffix = '',
  prefix = '',
  decimals = 0,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) {
      if (inView) setDisplay(value);
      return;
    }

    let frame = 0;
    const started = performance.now();
    const duration = 800;
    const animate = (now: number) => {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {prefix}{display.toFixed(decimals)}{suffix}
    </span>
  );
};

interface AnimatedProgressProps {
  value: number;
  className?: string;
  trackClassName?: string;
  delay?: number;
  label?: string;
}

export const AnimatedProgress: React.FC<AnimatedProgressProps> = ({
  value,
  className = 'bg-brand-orange',
  trackClassName = 'bg-brand-peach/40',
  delay = 0,
  label,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();

  return (
    <div ref={ref} className={`relative w-full overflow-hidden rounded-full ${trackClassName}`} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${value}%` } : { width: 0 }}
        transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
        className={`h-full rounded-full transition-[filter,opacity] duration-300 ${className}`}
      />
    </div>
  );
};

interface BarChartItem {
  label: string;
  value: number;
  color?: string;
}

export const AnimatedBarChart: React.FC<{ items: BarChartItem[]; className?: string }> = ({
  items,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduce = useReducedMotion();

  return (
    <div ref={ref} className={`flex h-28 items-end gap-2 sm:gap-3 ${className}`}>
      {items.map((item, index) => (
        <div key={item.label} className="group/bar relative flex h-full flex-1 items-end">
          <span className="pointer-events-none absolute -top-7 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-espresso px-2 py-1 text-[10px] font-bold text-white opacity-0 shadow-sm transition-opacity group-hover/bar:opacity-100">
            {item.value}% {item.label}
          </span>
          <motion.div
            initial={{ height: 0 }}
            animate={inView ? { height: `${item.value}%` } : { height: 0 }}
            transition={{ duration: reduce ? 0 : 0.75, delay: reduce ? 0 : index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full origin-bottom rounded-t-md border border-brand-orange/10 transition-[filter,transform] duration-300 group-hover/bar:-translate-y-0.5 group-hover/bar:brightness-105 ${item.color || 'bg-brand-orange'}`}
          />
        </div>
      ))}
    </div>
  );
};

export const AnimatedCircularProgress: React.FC<{ value: number; label?: string; size?: number }> = ({
  value,
  label,
  size = 72,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const radius = 30;
  const circumference = 2 * Math.PI * radius;

  return (
    <div ref={ref} className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 72 72" className="h-full w-full -rotate-90" aria-label={label}>
        <circle cx="36" cy="36" r={radius} fill="none" stroke="#f4ebe1" strokeWidth="7" />
        <motion.circle
          cx="36"
          cy="36"
          r={radius}
          fill="none"
          stroke="#2e936f"
          strokeWidth="7"
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={inView ? { strokeDashoffset: circumference * (1 - value / 100) } : { strokeDashoffset: circumference }}
          transition={{ duration: reduce ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ strokeDasharray: circumference }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-heading text-sm font-extrabold text-espresso">
        <AnimatedNumber value={value} suffix="%" />
      </span>
    </div>
  );
};
