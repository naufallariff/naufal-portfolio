"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { LiquidCard } from "../ui/LiquidCard";
import { LiquidTabs } from "../ui/LiquidTabs";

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
 * Scalable Master-Detail Experience Deck with draggable Liquid Glass droplet selector.
 * Uses self-start alignment + role focus chips to prevent awkward empty space.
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

    const step = (delta: number) => {
        setActiveIndex((idx) => (idx + delta + jobs.length) % jobs.length);
    };

    const tabItems = jobs.map((job, idx) => ({
        id: String(idx),
        content: (
            <div className="flex flex-col items-start text-left">
                <span className="text-[11px] font-semibold tabular-nums text-apple-electric dark:text-apple-azure">
                    {job.period}
                </span>
                <span className="mt-0.5 line-clamp-1 text-sm font-semibold tracking-[-0.015em]">
                    {job.role}
                </span>
                <span className="mt-0.5 line-clamp-1 text-xs opacity-75">
                    {job.company}
                </span>
            </div>
        ),
    }));

    return (
        <section
            id="journey"
            className="relative z-10 mx-auto w-full max-w-5xl scroll-mt-28 px-6 pt-24 md:px-8 md:pt-32"
        >
            <SectionHeader tag={t("sectionTag")} title={t("sectionTitle")} />

            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
                {/* Draggable vertical Liquid Glass selector rail */}
                <div className="lg:col-span-5">
                    <LiquidTabs
                        items={tabItems}
                        activeId={String(activeIndex)}
                        onChange={(id) => setActiveIndex(Number(id))}
                        orientation="vertical"
                        ariaLabel={t("sectionTitle")}
                        className="liquid-glass flex flex-col gap-1 rounded-3xl p-1.5"
                        dropletClassName="rounded-2xl"
                        itemClassName="w-full rounded-2xl px-4 py-3 text-left"
                    />
                </div>

                {/* Content-hugging Liquid Glass detail stage (no awkward empty gap) */}
                <div className="self-start lg:col-span-7">
                    <LiquidCard tilt maxTilt={2} className="flex flex-col rounded-4xl p-6 md:p-8">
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

                                <p className="mt-3.5 text-sm leading-relaxed text-slate-600 md:text-base dark:text-slate-300">
                                    {current.description}
                                </p>

                                <div className="mt-5 flex flex-wrap gap-2">
                                    {tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full border border-black/6 bg-black/[0.03] px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        <div className="relative z-10 mt-7 flex items-center justify-between border-t border-black/8 pt-5 dark:border-white/10">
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
