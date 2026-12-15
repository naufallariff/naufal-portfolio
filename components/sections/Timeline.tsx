"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { LiquidCard } from "../ui/LiquidCard";

type Job = { role: string; company: string; period: string; description: string };

const HIDDEN_COMPANY = "ibnu jauzi";
const SPRING_PILL = { type: "spring" as const, duration: 0.4, bounce: 0 };

/**
 * Scalable Master-Detail Experience Deck.
 * Stays compact at any number of roles without growing endlessly down the page
 * or clipping card shadows inside animated height containers.
 */
export function Timeline() {
    const t = useTranslations("Experience");
    const reduce = useReducedMotion();
    const jobs = (t.raw("jobs") as Job[]).filter(
        (job) => !job.company.toLowerCase().includes(HIDDEN_COMPANY),
    );

    const [activeIndex, setActiveIndex] = useState(0);
    const current = jobs[activeIndex] ?? jobs[0];

    const step = (delta: number) => {
        setActiveIndex((idx) => (idx + delta + jobs.length) % jobs.length);
    };

    return (
        <section
            id="journey"
            className="relative z-10 mx-auto w-full max-w-5xl scroll-mt-28 px-6 pt-24 md:px-8 md:pt-32"
        >
            <SectionHeader tag={t("sectionTag")} title={t("sectionTitle")} />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
                {/* Master index list (compact horizontal strip on mobile, vertical rail on desktop) */}
                <div
                    role="tablist"
                    aria-label={t("sectionTitle")}
                    className="flex gap-2 overflow-x-auto pb-2 lg:col-span-5 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0"
                >
                    {jobs.map((job, idx) => {
                        const active = idx === activeIndex;
                        return (
                            <button
                                key={job.role + job.company}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => setActiveIndex(idx)}
                                className={`liquid-press relative flex min-w-[220px] shrink-0 flex-col items-start rounded-2xl px-4 py-3.5 text-left lg:min-w-0 lg:w-full ${
                                    active
                                        ? "text-slate-900 dark:text-white"
                                        : "text-slate-600 hover:bg-black/[0.03] hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-white"
                                }`}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="exp-active-pill"
                                        transition={reduce ? { duration: 0 } : SPRING_PILL}
                                        className="absolute inset-0 z-0 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] shadow-[var(--glass-shadow)]"
                                    />
                                )}
                                <span className="relative z-10 text-[11px] font-semibold tabular-nums text-apple-electric dark:text-apple-azure">
                                    {job.period}
                                </span>
                                <span className="relative z-10 mt-0.5 line-clamp-1 text-sm font-semibold tracking-[-0.015em]">
                                    {job.role}
                                </span>
                                <span className="relative z-10 mt-0.5 line-clamp-1 text-xs opacity-75">
                                    {job.company}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Single fixed-proportion Liquid Glass detail stage */}
                <div className="lg:col-span-7">
                    <LiquidCard className="flex h-full min-h-[270px] flex-col justify-between rounded-4xl p-6 md:p-8">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={current.role + current.company}
                                initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(4px)" }}
                                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                                className="relative z-10"
                            >
                                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-apple-electric md:text-sm dark:text-apple-azure">
                                        <Briefcase className="h-3.5 w-3.5" strokeWidth={1.85} />
                                        <span>{current.company}</span>
                                    </span>
                                    <span className="rounded-full border border-black/8 bg-black/[0.04] px-3 py-1 text-xs font-medium tabular-nums text-slate-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300">
                                        {current.period}
                                    </span>
                                </div>

                                <h3 className="text-2xl font-bold leading-tight tracking-[-0.03em] text-slate-900 md:text-[1.75rem] dark:text-white">
                                    {current.role}
                                </h3>

                                <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base dark:text-slate-300">
                                    {current.description}
                                </p>
                            </motion.div>
                        </AnimatePresence>

                        <div className="relative z-10 mt-8 flex items-center justify-between border-t border-black/8 pt-5 dark:border-white/10">
                            <span className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
                                {activeIndex + 1} / {jobs.length}
                            </span>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => step(-1)}
                                    aria-label={t("previousRole")}
                                    className="liquid-pill liquid-press flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:text-apple-electric dark:text-slate-200 dark:hover:text-apple-azure"
                                >
                                    <ChevronLeft className="h-4 w-4" strokeWidth={1.85} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => step(1)}
                                    aria-label={t("nextRole")}
                                    className="liquid-pill liquid-press flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:text-apple-electric dark:text-slate-200 dark:hover:text-apple-azure"
                                >
                                    <ChevronRight className="h-4 w-4" strokeWidth={1.85} />
                                </button>
                            </div>
                        </div>
                    </LiquidCard>
                </div>
            </div>
        </section>
    );
}
