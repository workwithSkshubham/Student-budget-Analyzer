'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionValueEvent,
} from 'framer-motion';
import { ArrowUpRight, ArrowDown, CornerDownRight } from 'lucide-react';

const stepsData = [
  {
    num: '01.',
    tag: 'Unified Ledger',
    title: 'Scattered UPI & cash spends',
    desc: 'Stop guessing where your allowance went across Google Pay, PhonePe, Paytm, and cash. Log any spend in 3 seconds.',
  },
  {
    num: '02.',
    tag: 'Payment Guardrails',
    title: 'Connect apps & cap impulses',
    desc: 'Link your UPI apps and set per-transaction, daily, and monthly limits that warn or block before month-end panic.',
  },
  {
    num: '03.',
    tag: 'Daily Pace',
    title: 'One safe-spend number today',
    desc: 'Know exactly how much is safe to spend today without touching your PG rent, mess tiffin, or laptop savings.',
  },
];

export function BusyBoxIntro() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePhase, setActivePhase] = useState<1 | 2 | 3>(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Silky spring physics for scroll-driven transitions
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 24,
    mass: 0.8,
    restDelta: 0.001,
  });

  // Keep pointer-events strictly synced to visible phase so hidden links never intercept clicks
  useMotionValueEvent(smoothProgress, 'change', (v) => {
    if (v < 0.34) {
      if (activePhase !== 1) setActivePhase(1);
    } else if (v < 0.72) {
      if (activePhase !== 2) setActivePhase(2);
    } else {
      if (activePhase !== 3) setActivePhase(3);
    }
  });

  // Subtle mouse parallax for the 3D object
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const tiltY = useSpring(mouseX, { stiffness: 120, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 24);
    mouseY.set(-ny * 24);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // 3D Object Scroll Transforms (continuous 360+ degree rotation & depth)
  const cubeRotateY = useTransform(smoothProgress, [0, 0.5, 1], [-28, 165, 342]);
  const cubeRotateX = useTransform(smoothProgress, [0, 0.5, 1], [18, -24, 14]);
  const cubeRotateZ = useTransform(smoothProgress, [0, 0.5, 1], [-6, 12, 0]);
  const cubeScale = useTransform(smoothProgress, [0, 0.48, 0.82, 1], [1, 0.72, 1.08, 0.96]);
  const cubeOpacity = useTransform(smoothProgress, [0, 0.45, 0.65, 0.85, 1], [1, 0.22, 0.25, 0.95, 1]);
  const cubeY = useTransform(smoothProgress, [0, 0.5, 1], [0, -20, 0]);

  // Phase 1: Hero Copy
  const heroOpacity = useTransform(smoothProgress, [0, 0.25, 0.36], [1, 1, 0]);
  const heroY = useTransform(smoothProgress, [0, 0.36], [0, -56]);
  const heroScale = useTransform(smoothProgress, [0, 0.36], [1, 0.95]);

  // Phase 2: Numbered 01 / 02 / 03 Matrix
  const matrixOpacity = useTransform(smoothProgress, [0.28, 0.42, 0.66, 0.78], [0, 1, 1, 0]);
  const matrixY = useTransform(smoothProgress, [0.28, 0.42, 0.78], [48, 0, -40]);
  const matrixScale = useTransform(smoothProgress, [0.28, 0.42, 0.78], [0.96, 1, 0.96]);

  // Phase 3: Launch Gate
  const gateOpacity = useTransform(smoothProgress, [0.7, 0.84, 1], [0, 1, 1]);
  const gateY = useTransform(smoothProgress, [0.7, 0.86], [40, 0]);
  const gateScale = useTransform(smoothProgress, [0.7, 0.86], [0.94, 1]);

  // Ambient glow & scroll hint
  const glowScale = useTransform(smoothProgress, [0, 0.5, 1], [1, 1.3, 1.05]);
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

  const faceSize = 180; // px (180x180x180 3D cube)
  const half = faceSize / 2;

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[260vh] bg-[var(--color-background)] text-[var(--color-text)] border-b border-[var(--color-border)]"
    >
      {/* Sticky Pinned 3D Intro Stage */}
      <div className="sticky top-0 h-svh w-full overflow-hidden flex flex-col justify-between">
        {/* Top Scroll Progress Line */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: 'left' }}
          className="absolute top-0 left-0 right-0 h-[2px] bg-accent-gradient z-50 pointer-events-none"
        />

        {/* Ambient Black / Orange / Yellow Glow */}
        <motion.div style={{ scale: glowScale }} className="absolute inset-0 pointer-events-none">
          <div
            className="w-full h-full"
            style={{
              background:
                'radial-gradient(ellipse 68% 52% at 50% 38%, rgba(255, 122, 0, 0.14) 0%, rgba(250, 204, 21, 0.05) 42%, transparent 72%)',
            }}
          />
        </motion.div>
        <div className="absolute inset-0 dot-bg opacity-40 pointer-events-none" />

        {/* BusyBox-inspired Top Micro-Header */}
        <div className="relative z-30 max-w-6xl mx-auto w-full px-5 sm:px-8 pt-20 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-xs font-mono text-[var(--color-text-secondary)]">
            <CornerDownRight className="w-4 h-4 text-[var(--color-primary)]" />
            <span className="text-[var(--color-text-contrast)] font-semibold tracking-tight">
              Spendly®
            </span>
            <span className="text-[var(--color-border-hover)]">/</span>
            <span className="hidden sm:inline">Interactive 3D Intro</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="mailto:hello@spendly.app"
              className="hidden sm:inline text-xs font-mono text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
            >
              hello@spendly.app
            </a>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--color-accent)] hover:text-[var(--color-primary)] transition-colors"
            >
              Skip to Login
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Background / Centerpiece 3D BusyBox Cube */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
          style={{ perspective: '1100px' }}
        >
          <motion.div
            style={{
              rotateX: tiltX,
              rotateY: tiltY,
              scale: cubeScale,
              opacity: cubeOpacity,
              y: cubeY,
              transformStyle: 'preserve-3d',
            }}
            className="relative flex items-center justify-center"
          >
            {/* Outer Orbital Ring 1 */}
            <motion.div
              style={{
                rotateY: cubeRotateY,
                rotateX: 68,
                transformStyle: 'preserve-3d',
              }}
              className="absolute w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] rounded-full border border-[var(--color-primary)]/25 shadow-[0_0_40px_rgba(255,122,0,0.08)]"
            />
            {/* Outer Orbital Ring 2 */}
            <motion.div
              style={{
                rotateZ: cubeRotateY,
                rotateY: 55,
                transformStyle: 'preserve-3d',
              }}
              className="absolute w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] rounded-full border border-[var(--color-accent)]/20"
            />

            {/* 3D Cube Object */}
            <motion.div
              style={{
                width: faceSize,
                height: faceSize,
                rotateX: cubeRotateX,
                rotateY: cubeRotateY,
                rotateZ: cubeRotateZ,
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }}
              className="relative"
            >
              {/* Front Face */}
              <div
                style={{ transform: `translateZ(${half}px)` }}
                className="absolute inset-0 rounded-2xl border border-[var(--color-primary)]/60 bg-[var(--color-surface)]/90 flex flex-col items-center justify-center p-4 shadow-[inset_0_0_28px_rgba(255,122,0,0.16)]"
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-accent)]">
                  Spendly OS
                </span>
                <span className="text-2xl font-bold text-[var(--color-text-contrast)] font-mono tabular-nums mt-1">
                  ₹764
                </span>
                <span className="text-[10px] text-[var(--color-text-secondary)] mt-0.5">Safe / Day</span>
              </div>

              {/* Back Face */}
              <div
                style={{ transform: `rotateY(180deg) translateZ(${half}px)` }}
                className="absolute inset-0 rounded-2xl border border-[var(--color-accent)]/55 bg-[var(--color-surface)]/90 flex flex-col items-center justify-center p-4 shadow-[inset_0_0_28px_rgba(250,204,21,0.14)]"
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-primary)]">
                  UPI Guardrail
                </span>
                <span className="text-xl font-bold text-[var(--color-accent)] font-mono mt-1">
                  LIMITS ON
                </span>
                <span className="text-[10px] text-[var(--color-text-secondary)] mt-0.5">₹1,500 / Txn</span>
              </div>

              {/* Right Face */}
              <div
                style={{ transform: `rotateY(90deg) translateZ(${half}px)` }}
                className="absolute inset-0 rounded-2xl border border-[var(--color-primary)]/45 bg-[var(--color-card)]/90 flex flex-col items-center justify-center p-4"
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-text-secondary)]">
                  Connected
                </span>
                <span className="text-sm font-semibold text-[var(--color-text-contrast)] mt-1">GPay · PhonePe</span>
                <span className="w-8 h-1 rounded-full bg-accent-gradient mt-2" />
              </div>

              {/* Left Face */}
              <div
                style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }}
                className="absolute inset-0 rounded-2xl border border-[var(--color-accent)]/45 bg-[var(--color-card)]/90 flex flex-col items-center justify-center p-4"
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-text-secondary)]">
                  Goal Pace
                </span>
                <span className="text-lg font-bold text-[var(--color-primary)] font-mono mt-1">62%</span>
                <span className="text-[10px] text-[var(--color-text-secondary)] mt-0.5">MacBook Air</span>
              </div>

              {/* Top Face */}
              <div
                style={{ transform: `rotateX(90deg) translateZ(${half}px)` }}
                className="absolute inset-0 rounded-2xl border border-[var(--color-primary)]/40 bg-[var(--color-surface-elevated)]/90 flex items-center justify-center"
              >
                <div className="w-10 h-10 rounded-xl bg-accent-gradient opacity-80" />
              </div>

              {/* Bottom Face */}
              <div
                style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }}
                className="absolute inset-0 rounded-2xl border border-[var(--color-accent)]/35 bg-[var(--color-background)]/80"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Foreground Scroll Phases */}
        <div className="relative z-20 flex-1 max-w-6xl mx-auto w-full px-5 sm:px-8 flex items-center justify-center">
          {/* PHASE 1: Bold Opening Headline */}
          <motion.div
            style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
            inert={activePhase !== 1}
            className={`absolute inset-x-5 sm:inset-x-8 max-w-4xl mx-auto text-center space-y-6 ${
              activePhase === 1 ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[var(--color-accent)] bg-[var(--color-surface)]/85 backdrop-blur-md border border-[var(--color-primary)]/30 px-3.5 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] animate-pulse" />
              Scroll to rotate &amp; unlock
            </span>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.03] text-[var(--color-text-contrast)] drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)]">
              Money automations &amp;{' '}
              <span className="text-accent-gradient">clear limits</span>{' '}
              for busy students.
            </h1>

            <p className="text-sm sm:text-base text-[var(--color-text)]/90 max-w-xl mx-auto leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              Unify your UPI spends, set hard payment app limits, and know your exact daily safe spend — in one sleek black, orange &amp; yellow OS.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-accent-gradient text-[var(--color-text-on-primary)] text-sm font-bold hover:opacity-95 transition-all accent-glow"
              >
                Continue to Login
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-xl border border-[var(--color-border-hover)] bg-[var(--color-surface)]/90 backdrop-blur-md text-[var(--color-text)] text-sm font-medium hover:border-[var(--color-primary)]/50 transition-all"
              >
                Explore Demo
              </Link>
            </div>
          </motion.div>

          {/* PHASE 2: Scroll-Revealed 01. / 02. / 03. Matrix */}
          <motion.div
            style={{ opacity: matrixOpacity, y: matrixY, scale: matrixScale }}
            inert={activePhase !== 2}
            className={`absolute inset-x-5 sm:inset-x-8 max-w-6xl mx-auto ${
              activePhase === 2 ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <div className="flex items-center justify-between mb-5">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--color-primary)] bg-[var(--color-background)]/80 px-2.5 py-1 rounded-md border border-[var(--color-border)]">
                [ Why Spendly ]
              </span>
              <span className="text-[11px] font-mono text-[var(--color-accent)]">
                01 → 03
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-2xl overflow-hidden shadow-2xl">
              {stepsData.map((item) => (
                <div
                  key={item.num}
                  className="p-4 md:p-8 bg-[var(--color-card)]/95 space-y-2 md:space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono font-bold text-accent-gradient">
                      {item.num}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--color-text-muted)]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--color-text-contrast)]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* PHASE 3: Final Gate Transition into Login / Website */}
          <motion.div
            style={{ opacity: gateOpacity, scale: gateScale, y: gateY }}
            inert={activePhase !== 3}
            className={`absolute inset-x-5 sm:inset-x-8 max-w-2xl mx-auto text-center space-y-6 ${
              activePhase === 3 ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-[var(--color-accent)] bg-[var(--color-background)]/85 px-3 py-1 rounded-full border border-[var(--color-accent)]/25">
              [ Ready to Launch ]
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-text-contrast)] leading-tight drop-shadow-[0_6px_20px_rgba(0,0,0,0.85)]">
              Your campus money,{' '}
              <span className="text-accent-gradient">under control.</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text)]/90 max-w-md mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              Sign in with 1-click demo access or keep scrolling to preview the live student dashboard.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-xl bg-accent-gradient text-[var(--color-text-on-primary)] text-sm font-bold hover:opacity-95 transition-all accent-glow"
              >
                Open Login Page
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-xl border border-[var(--color-border-hover)] bg-[var(--color-surface)]/90 backdrop-blur-md text-[var(--color-text)] text-sm font-medium hover:border-[var(--color-accent)]/50 transition-all"
              >
                Enter Demo Workspace
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Cue */}
        <motion.div
          style={{ opacity: scrollHintOpacity }}
          className="relative z-20 pb-8 text-center flex flex-col items-center gap-1.5 text-[11px] font-mono text-[var(--color-text-muted)]"
        >
          <span>Scroll to animate 3D intro</span>
          <ArrowDown className="w-3.5 h-3.5 text-[var(--color-primary)] animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
