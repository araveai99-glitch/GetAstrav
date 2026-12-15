import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowUpRight, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { openDemoModal } from './DemoModal';
import { preloadRoute } from '../../lib/routePreloader';
import { CompanyAddress, CompanyStructuredData } from './CompanyAddress';
import { AstravLogo } from './AstravLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-brand-peach/80 pt-12 sm:pt-14 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-10 xl:px-12">
      <CompanyStructuredData />
      <div className="max-w-[1600px] mx-auto space-y-12">
        {/* TOP BRAND STATEMENT & POSITIONING */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-brand-peach/60 pb-12"
        >
          <div className="lg:col-span-6 space-y-4">
            <a
              href="https://getastrav.com/"
              aria-label="Astrav homepage"
              className="flex items-center gap-2 w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
            >
              <div className="w-20 h-20 shrink-0 flex items-center justify-center">
                <AstravLogo className="w-full h-full scale-110 select-none" />
              </div>
              <span className="font-extrabold text-2xl text-espresso tracking-tight">Astrav</span>
            </a>
            <p className="text-base sm:text-lg text-terracotta leading-relaxed max-w-xl font-normal text-left sm:text-justify">
              The goal-driven operating system with automated progress rollups, AI planning, and enterprise governance.
            </p>
            <div className="space-y-1">
              <h4 className="text-base font-bold text-espresso">Office</h4>
              <CompanyAddress className="text-sm sm:text-base text-terracotta leading-relaxed not-italic" />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-wrap lg:justify-end items-center gap-3 pt-2">
            <span className="px-3.5 py-1.5 rounded-full bg-surface-tier1 border border-brand-peach text-xs font-bold text-espresso flex items-center gap-1.5 shadow-warm-2xs">
              <ShieldCheck className="w-4 h-4 text-brand-green" /> Composable RBAC
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-surface-tier1 border border-brand-peach text-xs font-bold text-espresso flex items-center gap-1.5 shadow-warm-2xs">
              <ShieldCheck className="w-4 h-4 text-brand-green" /> Row-Level Security (RLS)
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-surface-tier1 border border-brand-peach text-xs font-bold text-espresso flex items-center gap-1.5 shadow-warm-2xs">
              <ShieldCheck className="w-4 h-4 text-brand-green" /> Zero-Owner Safeguard
            </span>
          </div>
        </motion.div>

        {/* 5 ENTERPRISE FOOTER COLUMNS */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.4, delay: 0.08, ease: 'easeOut' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8"
        >
          {/* Column 1: PRODUCT */}
          <div className="space-y-3">
            <h4 className="text-[13px] font-extrabold text-brand-orange uppercase tracking-wider">Product</h4>
            <ul className="space-y-2.5 text-[15px] sm:text-base text-terracotta font-medium">
              <li><Link to="/product" className="hover:text-brand-orange transition-colors">Command Center</Link></li>
              <li><Link to="/product/automated-progress-rollups" className="hover:text-brand-orange transition-colors">Automated Progress Rollups</Link></li>
              <li><Link to="/features/goals-progress" className="hover:text-brand-orange transition-colors">Goals & Progress</Link></li>
              <li><Link to="/features/ai" className="hover:text-brand-orange transition-colors">AI Intelligence</Link></li>
              <li><Link to="/features/task-management" className="hover:text-brand-orange transition-colors">Task Execution</Link></li>
              <li><Link to="/features/analytics" className="hover:text-brand-orange transition-colors">Analytics Radar</Link></li>
            </ul>
          </div>

          {/* Column 2: SOLUTIONS */}
          <div className="space-y-3">
            <h4 className="text-[13px] font-extrabold text-brand-orange uppercase tracking-wider">Solutions</h4>
            <ul className="space-y-2.5 text-[15px] sm:text-base text-terracotta font-medium">
              <li><Link to="/solutions/founders" className="hover:text-brand-orange transition-colors">Founders</Link></li>
              <li><Link to="/solutions/managers" className="hover:text-brand-orange transition-colors">Managers</Link></li>
              <li><Link to="/features/teams" className="hover:text-brand-orange transition-colors">Teams & Pods</Link></li>
              <li><Link to="/solutions/use-cases" className="hover:text-brand-orange transition-colors">Enterprise Use Cases</Link></li>
            </ul>
          </div>

          {/* Column 3: RESOURCES */}
          <div className="space-y-3">
            <h4 className="text-[13px] font-extrabold text-brand-orange uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2.5 text-[15px] sm:text-base text-terracotta font-medium">
              <li><Link to="/resources" className="hover:text-brand-orange transition-colors">Resources</Link></li>
              <li><Link to="/resources" className="hover:text-brand-orange transition-colors">Insights & Articles</Link></li>
              <li><Link to="/features/documentation" className="hover:text-brand-orange transition-colors">Documentation Specs</Link></li>
            </ul>
          </div>

          {/* Column 4: COMPANY */}
          <div className="space-y-3">
            <h4 className="text-[13px] font-extrabold text-brand-orange uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5 text-[15px] sm:text-base text-terracotta font-medium">
              <li><Link to="/about" className="hover:text-brand-orange transition-colors">About Astrav</Link></li>
              <li><Link to="/trust" className="hover:text-brand-orange transition-colors">Trust & Security</Link></li>
              <li><Link to="/contact" className="hover:text-brand-orange transition-colors">Contact Sales</Link></li>
              <li><button type="button" onClick={openDemoModal} className="hover:text-brand-orange transition-colors cursor-pointer text-left">Book a Demo</button></li>
            </ul>
          </div>

          {/* Column 5: LEGAL */}
          <div className="space-y-3">
            <h4 className="text-[13px] font-extrabold text-brand-orange uppercase tracking-wider">Legal & Trust</h4>
            <ul className="space-y-2.5 text-[15px] sm:text-base text-terracotta font-medium">
              <li><span className="cursor-pointer hover:text-brand-orange transition-colors">Privacy Policy</span></li>
              <li><span className="cursor-pointer hover:text-brand-orange transition-colors">Terms of Service</span></li>
              <li><Link to="/trust" className="hover:text-brand-orange transition-colors">SOC2 Compliance</Link></li>
              <li><Link to="/trust" className="hover:text-brand-orange transition-colors">Security Architecture</Link></li>
            </ul>
          </div>
        </motion.div>

        {/* BOTTOM COPYRIGHT & COMPLIANCE BAR */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.4, delay: 0.12, ease: 'easeOut' }}
          className="space-y-6"
        >
          <div className="pt-8 border-t border-brand-peach/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] sm:text-sm text-terracotta font-semibold">
            <div>© 2026 Astrav Operating Engine. All rights reserved.</div>
            <div className="flex flex-wrap items-center gap-6">
              <span className="flex items-center gap-1 hover:text-brand-orange transition-colors">
                Audited Trust Anchor <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
              <span className="flex items-center gap-1 hover:text-brand-orange transition-colors">
                SOC2 Type II Aligned <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
              <span>99.99% Availability SLA</span>
            </div>
          </div>

          {/* ARAV INNOVATIONS FOOTER BRAND ATTRIBUTION */}
          <div className="pt-6 border-t border-brand-peach/40 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-y-4">
            <div className="flex items-center justify-center lg:justify-start gap-3 sm:gap-4 shrink-0 lg:justify-self-start">
              <a
                href="https://getastrav.com/"
                aria-label="Astrav homepage"
                className="w-14 h-14 xs:w-20 xs:h-20 shrink-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              >
                <AstravLogo className="w-full h-full select-none" />
              </a>
              <a
                href="https://aravinnovations.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-start hover:opacity-95 transition-opacity group"
                title="Arav Innovations - Elevating Brands, One Click at a Time"
              >
                <img
                  src="/assets/WhatsApp%20Image%202026-12-15%20at%204.43.23%20PM-transparent.png"
                  alt="Powered by Arav Innovations - Elevating Brands, One Click at a Time"
                  width={1600}
                  height={533}
                  loading="lazy"
                  decoding="async"
                  className="h-10 xs:h-14 sm:h-16 lg:h-14 xl:h-16 w-auto object-contain shrink-0 group-hover:scale-[1.02] transition-transform"
                />
              </a>
            </div>
            <div role="group" aria-label="Follow Astrav" className="w-fit max-w-full flex flex-col items-center gap-2 justify-self-center">
              <h4 className="text-sm font-bold text-espresso text-center">Follow Astrav</h4>
              <div className="flex flex-wrap items-center justify-center gap-1 xs:gap-3">
                <a
                  href="https://www.youtube.com/@Get_Astrav"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Astrav on YouTube"
                  title="YouTube"
                  className="w-9 h-9 xs:w-12 xs:h-12 inline-flex items-center justify-center rounded-xl bg-[#faf6f0] text-[#ff0000] transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 hover:bg-[#fff0ef] hover:text-[#cc0000] hover:shadow-warm-sm active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
                >
                  <Youtube className="w-4 h-4 xs:w-5 xs:h-5" aria-hidden="true" />
                </a>
                <a
                  href="https://www.instagram.com/astrav_ai_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Astrav on Instagram"
                  title="Instagram"
                  className="w-9 h-9 xs:w-12 xs:h-12 inline-flex items-center justify-center rounded-xl bg-[#faf6f0] text-[#e4405f] transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 hover:bg-[#fff0f5] hover:text-[#c13584] hover:shadow-warm-sm active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
                >
                  <Instagram className="w-4 h-4 xs:w-5 xs:h-5" aria-hidden="true" />
                </a>
                <a
                  href="https://x.com/astrav_ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Astrav on X"
                  title="X"
                  className="w-9 h-9 xs:w-12 xs:h-12 inline-flex items-center justify-center rounded-xl bg-[#faf6f0] text-[#14171a] transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 hover:bg-[#f1efed] hover:text-[#000000] hover:shadow-warm-sm active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 xs:w-[18px] xs:h-[18px] fill-current" aria-hidden="true">
                    <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.15-6.64 7.15H.47l8.59-9.78L0 1.15h7.59l5.24 6.93zm-1.29 19.67h2.04L6.49 3.07H4.3z" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61597694366235"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Astrav on Facebook"
                  title="Facebook"
                  className="w-9 h-9 xs:w-12 xs:h-12 inline-flex items-center justify-center rounded-xl bg-[#faf6f0] text-[#1877f2] transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 hover:bg-[#eff5ff] hover:text-[#0c63e4] hover:shadow-warm-sm active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
                >
                  <Facebook className="w-4 h-4 xs:w-5 xs:h-5" aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/company/astrav-ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Astrav on LinkedIn"
                  title="LinkedIn"
                  className="w-9 h-9 xs:w-12 xs:h-12 inline-flex items-center justify-center rounded-xl bg-[#faf6f0] text-[#0a66c2] transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 hover:bg-[#eff5ff] hover:text-[#004182] hover:shadow-warm-sm active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
                >
                  <Linkedin className="w-4 h-4 xs:w-5 xs:h-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

