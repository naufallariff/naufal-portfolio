"use client";

import { useRef, useState } from "react";
import {
    motion,
    AnimatePresence,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
} from "framer-motion";
import { useTranslations } from "next-intl";
import { Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { LiquidCard } from "../ui/LiquidCard";
import { useDragScroll } from "../ui/useDragScroll";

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
 * Scroll-pinned Horizontal Interactive Timeline.
 * On desktop, scrolling through this section smoothly advances the timeline rail
 * from the first role to the last before continuing to the next section.
 */
export function Timeline() {
    const t = useTranslations("Experience");
    const reduce = useReducedMotion();
    const jobs = (t.raw("jobs") as Job[]).filter(
        (job) => !job.company.toLowerCase().includes(HIDDEN_COMPANY),
    );

    const scrollRef = useRef<HTMLElement>(null);
    const mobileDrag = useDragScroll();
    const scrollRafRef = useRef(0);
    const [activeIndex, setActiveIndex] = useState(0);
    const [scrollProgress, setScrollProgress] = useState(0);

    const { scrollYProgress } = useScroll({
        target: scrollRef,
        offset: ["start start", "end end"],
    });

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (reduce || window.innerWidth < 768) return;
        const clamped = Math.max(0, Math.min(1, latest));
        setScrollProgress(clamped);
        const idx = Math.min(jobs.length - 1, Math.floor(clamped * jobs.length));
        if (idx !== activeIndex) setActiveIndex(idx);
    });

    const current = jobs[activeIndex] ?? jobs[0];
    const tags = getRoleTags(current.role);
    const railProgress = jobs.length > 1 ? Math.min(1, Math.max(0, scrollProgress)) : 1;

    const jumpToIndex = (targetIdx: number) => {
        const clamped = (targetIdx + jobs.length) % jobs.length;
        setActiveIndex(clamped);
        const ratio = jobs.length > 1 ? clamped / (jobs.length - 1) : 0;
        setScrollProgress(ratio);

        if (!reduce && window.innerWidth >= 768 && scrollRef.current) {
            const top = scrollRef.current.offsetTop;
            const scrollable = Math.max(0, scrollRef.current.offsetHeight - window.innerHeight);
            window.scrollTo({
                top: top + scrollable * ((clamped + 0.05) / jobs.length),
                behavior: "smooth",
            });
        } else if (mobileDrag.ref.current) {
            const card = mobileDrag.ref.current.children[clamped] as HTMLElement | undefined;
            card?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", inline: "center", block: "nearest" });
        }
    };

    const onMobileTrackScroll = () => {
        if (scrollRafRef.current) return;
        scrollRafRef.current = requestAnimationFrame(() => {
            scrollRafRef.current = 0;
            const track = mobileDrag.ref.current;
            if (!track) return;
            const center = track.scrollLeft + track.clientWidth / 2;
            let bestIdx = 0;
            let bestDist = Infinity;
            Array.from(track.children).forEach((child, idx) => {
                const el = child as HTMLElement;
                const elCenter = el.offsetLeft + el.offsetWidth / 2;
                const dist = Math.abs(elCenter - center);
                if (dist < bestDist) {
                    bestDist = dist;
                    bestIdx = idx;
                }
            });
            setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
        });
    };

    return (
        <section
            ref={scrollRef}
            id="journey"
            className={`relative z-10 w-full scroll-mt-20 ${
                reduce ? "py-6 md:py-8" : "py-4 md:h-[220vh] md:py-0"
            }`}
        >
            <div
                className={`mx-auto w-full max-w-5xl px-4 sm:px-6 md:px-8 ${
                    reduce ? "" : "md:sticky md:top-[max(5rem,calc(50vh-220px))] md:py-4"
                }`}
            >
                <SectionHeader tag={t("sectionTag")} title={t("sectionTitle")} />

                {/* Mobile compact stepper (zero horizontal scrollbar) */}
                <div className="mb-4 flex items-center justify-between gap-3 md:hidden">
                    <span className="text-xs font-semibold tabular-nums text-apple-electric dark:text-apple-azure">
                        {current.period}
                    </span>
                    <div className="flex items-center gap-1.5" role="tablist" aria-label={t("sectionTitle")}>
                        {jobs.map((job, idx) => {
                            const active = idx === activeIndex;
                            return (
                                <button
                                    key={job.role + job.company}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    aria-label={`${job.role} (${job.period})`}
                                    onClick={() => jumpToIndex(idx)}
                                    className={`h-2 rounded-full transition-all duration-200 ${
                                        active
                                            ? "w-6 bg-apple-electric dark:bg-apple-azure"
                                            : "w-2 bg-slate-300 dark:bg-slate-600"
                                    }`}
                                />
                            );
                        })}
                    </div>
                </div>

                {/* Desktop horizontal connected timeline rail */}
                <div className="mb-6 hidden md:block">
                    <div
                        role="tablist"
                        aria-label={t("sectionTitle")}
                        className="relative flex items-start justify-between px-2 pt-3"
                    >
                        {/* Base timeline line */}
                        <span
                            aria-hidden
                            className="absolute left-6 right-6 top-[22px] h-[2px] rounded-full bg-black/10 dark:bg-white/12"
                        />
                        {/* Animated active timeline progress fill */}
                        <motion.span
                            aria-hidden
                            animate={{ scaleX: railProgress }}
                            transition={
                                reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 28 }
                            }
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
                                    onClick={() => jumpToIndex(idx)}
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

                {/* Mobile 100% free continuous horizontal scroll + drag carousel */}
                <div
                    {...mobileDrag}
                    onScroll={onMobileTrackScroll}
                    className="no-scrollbar -mx-4 flex cursor-grab select-none gap-3.5 overflow-x-auto overscroll-x-contain px-4 pb-2 active:cursor-grabbing md:hidden"
                    style={{ WebkitOverflowScrolling: "touch" }}
                >
                    {jobs.map((job, idx) => {
                        const jobTags = getRoleTags(job.role);
                        return (
                            <article
                                key={job.role + job.company}
                                className="liquid-glass flex w-[84vw] flex-none snap-center flex-col justify-between rounded-3xl p-5"
                            >
                                <div className="relative z-10">
                                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-apple-electric dark:text-apple-azure">
                                            <Briefcase className="h-3.5 w-3.5" strokeWidth={1.75} />
                                            <span className="truncate">{job.company}</span>
                                        </span>
                                        <span className="rounded-full border border-black/8 bg-black/[0.04] px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-slate-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300">
                                            {job.period}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold leading-snug tracking-[-0.02em] text-slate-900 dark:text-white">
                                        {job.role}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                        {job.description}
                                    </p>
                                </div>
                                <div className="relative z-10 mt-4 flex items-center justify-between gap-2 border-t border-black/8 pt-3 dark:border-white/10">
                                    <div className="flex flex-wrap gap-1.5">
                                        {jobTags.slice(0, 3).map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-full border border-black/6 bg-black/[0.03] px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <span className="shrink-0 text-[11px] font-medium tabular-nums text-slate-500 dark:text-slate-400">
                                        {idx + 1}/{jobs.length}
                                    </span>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Desktop single compact Liquid Glass detail card */}
                <div className="hidden md:block">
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
                                        onClick={() => jumpToIndex(activeIndex - 1)}
                                        aria-label={t("previousRole")}
                                        className="liquid-pill liquid-press flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:text-apple-electric md:h-9 md:w-9 dark:text-slate-200 dark:hover:text-apple-azure"
                                    >
                                        <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => jumpToIndex(activeIndex + 1)}
                                        aria-label={t("nextRole")}
                                        className="liquid-pill liquid-press flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:text-apple-electric md:h-9 md:w-9 dark:text-slate-200 dark:hover:text-apple-azure"
                                    >
                                        <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </LiquidCard>
                </div>
            </div>
        </section>
    );
}
