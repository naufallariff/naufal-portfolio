"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { LiquidCard } from "../ui/LiquidCard";

type Job = { role: string; company: string; period: string; description: string };

const HIDDEN_COMPANY = "ibnu jauzi";

function getRoleTags(role: string): string[] {
    const r = role.toLowerCase();
    if (r.includes("application") || r.includes("aplikasi")) {
        return ["Tauri", "Rust", "React", "SQLite"];
    }
    if (r.includes("qa")) {
        return ["3D LiDAR", "Semantic OCC", "Quality Audits", "Feedback"];
    }
    if (r.includes("semantic occ")) {
        return ["3D LiDAR", "Point Cloud", "Segmentation"];
    }
    if (r.includes("traffic") || r.includes("rambu")) {
        return ["4D Annotation", "Bounding Box", "Tracking IDs"];
    }
    return ["Audit", "Operations", "Reconciliation"];
}

/**
 * Compact Horizontal Interactive Timeline.
 * Keeps the authentic connected timeline rail while staying short vertically
 * regardless of how many roles are added over time.
 */
export function Timeline() {
    const t = useTranslations("Experience");
    const reduce = useReducedMotion();
    const jobs = (t.raw("jobs") as Job[]).filter(
        (job) => !job.company.toLowerCase().includes(HIDDEN_COMPANY),
    );

    const [activeIndex, setActiveIndex] = useState(0);
    const current = jobs[activeIndex] ?? jobs[0];
    const tags = getRoleTags(current.role);
    const progress = jobs.length > 1 ? activeIndex / (jobs.length - 1) : 1;

    const step = (delta: number) => {
        setActiveIndex((idx) => (idx + delta + jobs.length) % jobs.length);
    };

    return (
        <section
            id="journey"
            className="relative z-10 mx-auto w-full max-w-5xl scroll-mt-24 px-6 pt-14 md:px-8 md:pt-20"
        >
            <SectionHeader tag={t("sectionTag")} title={t("sectionTitle")} />

            {/* Horizontal connected timeline rail */}
            <div className="mb-6 overflow-x-auto pb-2">
                <div
                    role="tablist"
                    aria-label={t("sectionTitle")}
                    className="relative flex min-w-[600px] items-start justify-between px-2 pt-3 md:min-w-0"
                >
                    {/* Base timeline line */}
                    <span
                        aria-hidden
                        className="absolute left-6 right-6 top-[22px] h-[2px] rounded-full bg-black/10 dark:bg-white/12"
                    />
                    {/* Animated active timeline progress fill */}
                    <motion.span
                        aria-hidden
                        animate={{ scaleX: progress }}
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 28 }}
                        className="absolute left-6 right-6 top-[22px] h-[2px] origin-left rounded-full bg-linear-to-r from-apple-electric to-apple-amber"
                    />

                    {jobs.map((job, idx) => {
                        const active = idx === activeIndex;
                        const passed = idx <= activeIndex;
                        return (
                            <button
                                key={job.role + job.company}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => setActiveIndex(idx)}
                                className="group relative z-10 flex w-1/5 flex-col items-center gap-2.5 px-1 text-center focus-visible:rounded-xl"
                            >
                                <span
                                    className={`relative flex h-5 w-5 items-center justify-center rounded-full border-2 transition-transform duration-200 ${
                                        active
                                            ? "scale-125 border-apple-electric bg-white shadow-[0_0_0_5px_rgba(27,95,209,0.18)] dark:border-apple-azure dark:bg-[#090c11] dark:shadow-[0_0_0_5px_rgba(91,155,255,0.22)]"
                                            : passed
                                              ? "border-apple-electric bg-apple-electric dark:border-apple-azure dark:bg-apple-azure"
                                              : "border-slate-300 bg-white group-hover:border-apple-electric dark:border-slate-600 dark:bg-[#11161f] dark:group-hover:border-apple-azure"
                                    }`}
                                >
                                    {active && (
                                        <span className="h-2 w-2 rounded-full bg-apple-electric dark:bg-apple-azure" />
                                    )}
                                </span>

                                <div className="flex flex-col items-center">
                                    <span
                                        className={`text-[11px] font-semibold tabular-nums transition-colors ${
                                            active
                                                ? "text-apple-electric dark:text-apple-azure"
                                                : "text-slate-500 group-hover:text-slate-800 dark:text-slate-400 dark:group-hover:text-slate-200"
                                        }`}
                                    >
                                        {job.period}
                                    </span>
                                    <span
                                        className={`mt-0.5 line-clamp-1 max-w-[140px] text-xs font-medium transition-colors ${
                                            active
                                                ? "text-slate-900 dark:text-white"
                                                : "text-slate-500 group-hover:text-slate-800 dark:text-slate-400 dark:group-hover:text-slate-200"
                                        }`}
                                    >
                                        {job.company.replace(" (KUPU)", "").replace("PT ", "")}
                                    </span>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Single compact Liquid Glass detail card */}
            <LiquidCard tilt maxTilt={2} className="rounded-4xl p-6 md:p-8">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={current.role + current.company}
                        initial={reduce ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, filter: "blur(4px)" }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-10"
                    >
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-apple-electric md:text-sm dark:text-apple-azure">
                                <Briefcase className="h-3.5 w-3.5" strokeWidth={1.75} />
                                <span>{current.company}</span>
                            </span>
                            <span className="rounded-full border border-black/8 bg-black/[0.04] px-3 py-1 text-xs font-medium tabular-nums text-slate-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300">
                                {current.period}
                            </span>
                        </div>

                        <h3 className="text-xl font-bold leading-tight tracking-[-0.03em] text-slate-900 md:text-2xl dark:text-white">
                            {current.role}
                        </h3>

                        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 md:text-[15px] dark:text-slate-300">
                            {current.description}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-black/8 pt-4 dark:border-white/10">
                            <div className="flex flex-wrap gap-2">
                                {tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full border border-black/6 bg-black/[0.03] px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-2">
                                <span className="mr-1 text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
                                    {activeIndex + 1} / {jobs.length}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => step(-1)}
                                    aria-label={t("previousRole")}
                                    className="liquid-pill liquid-press flex h-8 w-8 items-center justify-center rounded-full text-slate-700 hover:text-apple-electric dark:text-slate-200 dark:hover:text-apple-azure"
                                >
                                    <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => step(1)}
                                    aria-label={t("nextRole")}
                                    className="liquid-pill liquid-press flex h-8 w-8 items-center justify-center rounded-full text-slate-700 hover:text-apple-electric dark:text-slate-200 dark:hover:text-apple-azure"
                                >
                                    <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </LiquidCard>
        </section>
    );
}
