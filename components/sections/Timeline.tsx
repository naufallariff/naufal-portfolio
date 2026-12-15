"use client";

import { useState, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";
import { Briefcase, ChevronDown } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { LiquidCard } from "../ui/LiquidCard";

type Job = { role: string; company: string; period: string; description: string };

const EASE = [0.22, 1, 0.36, 1] as const;
const TRANSITION = { duration: 0.4, ease: EASE };
const VISIBLE_COUNT = 3;
const HIDDEN_COMPANY = "ibnu jauzi";

function JobCard({ job, isLast }: { job: Job; isLast: boolean }) {
    return (
        <div className={`group relative pl-10 md:pl-14 ${isLast ? "" : "mb-6"}`}>
            <span
                aria-hidden
                className="absolute left-[11px] top-8 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white bg-apple-electric shadow-[0_0_0_4px_rgba(59,130,246,0.18)] transition-transform duration-200 group-hover:scale-125 md:left-[15px] dark:border-[#070a10] dark:bg-apple-azure"
            />

            <LiquidCard className="rounded-3xl p-6 md:p-7">
                <div className="relative z-10 mb-3 flex flex-col justify-between gap-2.5 sm:flex-row sm:items-start">
                    <div>
                        <h3 className="text-lg font-bold leading-snug tracking-[-0.02em] text-slate-900 md:text-xl dark:text-white">
                            {job.role}
                        </h3>
                        <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-apple-electric md:text-sm dark:text-apple-azure">
                            <Briefcase className="h-3.5 w-3.5" strokeWidth={1.75} />
                            <span>{job.company}</span>
                        </p>
                    </div>
                    <span className="self-start whitespace-nowrap rounded-full border border-black/8 bg-black/[0.04] px-3 py-1 text-xs font-medium tabular-nums text-slate-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300">
                        {job.period}
                    </span>
                </div>

                <p className="relative z-10 text-sm leading-relaxed text-slate-600 md:text-[15px] dark:text-slate-400">
                    {job.description}
                </p>
            </LiquidCard>
        </div>
    );
}

export function Timeline() {
    const t = useTranslations("Experience");
    const reduce = useReducedMotion();
    const jobs = (t.raw("jobs") as Job[]).filter(
        (job) => !job.company.toLowerCase().includes(HIDDEN_COMPANY),
    );

    const visible = jobs.slice(0, VISIBLE_COUNT);
    const hidden = jobs.slice(VISIBLE_COUNT);
    const hasMore = hidden.length > 0;

    const [expanded, setExpanded] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: trackRef,
        offset: ["start 75%", "end 65%"],
    });
    const beamScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

    const toggle = () => {
        if (expanded) sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        setExpanded((v) => !v);
    };

    const visibleIsEnd = !expanded || !hasMore;

    return (
        <section
            ref={sectionRef}
            id="journey"
            className="relative z-10 mx-auto w-full max-w-4xl scroll-mt-28 px-6 pt-24 md:px-8 md:pt-32"
        >
            <SectionHeader tag={t("sectionTag")} title={t("sectionTitle")} />

            <div ref={trackRef} className="relative">
                {/* Base muted rail */}
                <span
                    aria-hidden
                    className="absolute bottom-8 left-[11px] top-8 w-[2px] -translate-x-1/2 rounded-full bg-black/10 md:left-[15px] dark:bg-white/10"
                />

                {/* Scroll-linked optical beam */}
                <motion.span
                    aria-hidden
                    style={reduce ? undefined : { scaleY: beamScaleY }}
                    className="absolute bottom-8 left-[11px] top-8 w-[2px] -translate-x-1/2 origin-top rounded-full bg-linear-to-b from-apple-electric via-apple-azure to-apple-amber md:left-[15px]"
                />

                {visible.map((job, i) => (
                    <JobCard
                        key={job.role + job.company}
                        job={job}
                        isLast={visibleIsEnd && i === visible.length - 1}
                    />
                ))}

                {hasMore && (
                    <motion.div
                        id="experience-more"
                        initial={false}
                        animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
                        transition={reduce ? { duration: 0 } : TRANSITION}
                        className="overflow-hidden"
                    >
                        <div inert={!expanded} className="pt-6">
                            {hidden.map((job, i) => (
                                <JobCard
                                    key={job.role + job.company}
                                    job={job}
                                    isLast={i === hidden.length - 1}
                                />
                            ))}
                        </div>
                    </motion.div>
                )}

                {hasMore && (
                    <div className="mt-8 flex justify-center">
                        <button
                            type="button"
                            onClick={toggle}
                            aria-expanded={expanded}
                            aria-controls="experience-more"
                            className="liquid-pill liquid-press inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-slate-700 hover:text-apple-electric dark:text-slate-200 dark:hover:text-apple-azure"
                        >
                            <span>{expanded ? t("showLess") : t("showMore", { count: hidden.length })}</span>
                            <motion.span
                                animate={{ rotate: expanded ? 180 : 0 }}
                                transition={reduce ? { duration: 0 } : TRANSITION}
                                className="flex"
                            >
                                <ChevronDown className="h-4 w-4" strokeWidth={1.75} />
                            </motion.span>
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
