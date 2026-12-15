"use client";
import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Globe, Maximize2, X } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { ProjectSlideshow } from "../ui/ProjectSlideshow";
import { useDragScroll } from "../ui/useDragScroll";

type Category = "all" | "web" | "data";
type ProjectItem = {
    id: string;
    category: Exclude<Category, "all">;
    images: { src: string; label: string }[];
    href: string;
    host: string;
};

const PROJECTS: ProjectItem[] = [
    {
        id: "uwais",
        category: "data",
        host: "uwais-telur-releases",
        images: [
            { src: "/images/projects/uwais-dashboard-light.webp", label: "dashboard" },
            { src: "/images/projects/uwais-dashboard-dark.webp", label: "dark" },
            { src: "/images/projects/uwais-receipt-designer.webp", label: "receipt" },
        ],
        href: "https://naufallariff.github.io/uwais-telur-releases/",
    },
    {
        id: "uwaisWebsite",
        category: "web",
        host: "uwais-telur-website.pages.dev",
        images: [
            { src: "/images/projects/uwais-website-live.webp", label: "website" },
            { src: "/images/projects/uwais-website-products.webp", label: "products" },
            { src: "/images/projects/uwais-website-about.webp", label: "about" },
        ],
        href: "https://uwais-telur-website.pages.dev/",
    },
];

const FILTERS: { id: Category; labelKey: string }[] = [
    { id: "all", labelKey: "filterAll" },
    { id: "web", labelKey: "filterWeb" },
    { id: "data", labelKey: "filterData" },
];

export function ProjectSlider() {
    const t = useTranslations("Gallery");
    const reduce = useReducedMotion();
    const [filter, setFilter] = useState<Category>("all");
    const [expanded, setExpanded] = useState<ProjectItem | null>(null);
    const drag = useDragScroll();
    const items = filter === "all" ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

    useEffect(() => {
        if (!expanded) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setExpanded(null);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [expanded]);

    const go = (direction: number) => {
        const view = drag.ref.current;
        if (!view) return;
        const card = view.firstElementChild as HTMLElement | null;
        view.scrollBy({
            left: direction * ((card?.offsetWidth ?? view.clientWidth) + 24),
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
    };

    return (
        <section id="gallery" className="relative z-10 w-full scroll-mt-28 pt-24 md:pt-32">
            <div className="mx-auto max-w-6xl px-6 md:px-8">
                <SectionHeader tag={t("sectionTag")} title={t("sectionTitle")} />
                <div className="-mt-4 mb-10 flex justify-center">
                    <div className="liquid-pill flex max-w-full flex-wrap justify-center gap-1 rounded-full p-1.5">
                        {FILTERS.map((item) => {
                            const active = filter === item.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => {
                                        setFilter(item.id);
                                        drag.ref.current?.scrollTo({ left: 0, behavior: "instant" });
                                    }}
                                    className={`liquid-press relative rounded-full px-4 py-2 text-xs font-medium md:px-5 md:text-sm ${
                                        active
                                            ? "text-slate-900 dark:text-white"
                                            : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                                    }`}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="gallery-filter-pill"
                                            transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.4, bounce: 0 }}
                                            className="absolute inset-0 z-0 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] shadow-sm"
                                        />
                                    )}
                                    <span className="relative z-10">{t(item.labelKey)}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div {...drag} className="project-scroll project-card-track flex justify-start gap-6 px-6 py-4 md:justify-center md:px-8" tabIndex={0} aria-label={t("sectionTitle")}>
                {items.map((project, index) => {
                    const title = t(`projects.${project.id}.title`);
                    const tags = t.raw(`projects.${project.id}.tags`) as string[];
                    return (
                        <article key={project.id} className="project-surface flex w-[85vw] flex-none snap-start flex-col overflow-hidden rounded-4xl p-2.5 md:w-[32rem]">
                            {/* Unified Liquid Glass browser chrome bezel harmonizing screenshots with portfolio theme */}
                            <div className="overflow-hidden rounded-[1.35rem] border border-black/8 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.03]">
                                <div className="flex items-center justify-between border-b border-black/6 px-3.5 py-2 dark:border-white/8">
                                    <div className="flex items-center gap-1.5" aria-hidden>
                                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                                    </div>
                                    <span className="max-w-[180px] truncate rounded-full bg-black/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-white/[0.06] dark:text-slate-400">
                                        {project.host}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => setExpanded(project)}
                                        aria-label={`Preview ${title}`}
                                        className="liquid-press flex h-6 w-6 items-center justify-center rounded-full text-slate-500 hover:bg-black/5 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                                    >
                                        <Maximize2 className="h-3 w-3" strokeWidth={1.85} />
                                    </button>
                                </div>
                                <ProjectSlideshow images={project.images} title={title} interval={6500 + index * 1200} />
                            </div>

                            <div className="flex flex-1 flex-col justify-between gap-5 px-4 pb-4 pt-5 md:px-5 md:pb-5">
                                <div>
                                    <h3 className="mb-2 text-xl font-bold leading-tight tracking-[-0.02em] text-slate-900 md:text-2xl dark:text-white">{title}</h3>
                                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t(`projects.${project.id}.desc`)}</p>
                                </div>
                                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/8 pt-4 dark:border-white/10">
                                    <div className="flex flex-wrap gap-2">
                                        {tags.map((tag) => (
                                            <span key={tag} className="rounded-full border border-black/6 bg-black/[0.04] px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={t("visitProject", { title })} className="project-icon-link" title={t("visitProject", { title })}>
                                        <Globe aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                                    </a>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            <div className="mx-auto mt-6 flex max-w-6xl justify-end gap-2.5 px-6 md:px-8">
                <button type="button" aria-label={t("previousProject")} onClick={() => go(-1)} className="liquid-pill project-icon-link rounded-full"><ArrowLeft className="h-4 w-4" strokeWidth={1.75} /></button>
                <button type="button" aria-label={t("nextProject")} onClick={() => go(1)} className="liquid-pill project-icon-link rounded-full"><ArrowRight className="h-4 w-4" strokeWidth={1.75} /></button>
            </div>

            {/* Liquid Glass expanded preview modal */}
            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={reduce ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setExpanded(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-md md:p-8"
                    >
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-label={t(`projects.${expanded.id}.title`)}
                            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 8 }}
                            transition={{ type: "spring", duration: 0.36, bounce: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="liquid-glass max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-4xl p-5 md:p-7"
                        >
                            <div className="relative z-10 mb-4 flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-xs font-medium text-apple-electric dark:text-apple-azure">{expanded.host}</p>
                                    <h3 className="mt-0.5 text-2xl font-bold tracking-[-0.03em] text-slate-900 dark:text-white">
                                        {t(`projects.${expanded.id}.title`)}
                                    </h3>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setExpanded(null)}
                                    aria-label="Close preview"
                                    className="liquid-pill liquid-press flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white"
                                >
                                    <X className="h-4 w-4" strokeWidth={1.85} />
                                </button>
                            </div>

                            <div className="relative z-10 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
                                <ProjectSlideshow images={expanded.images} title={t(`projects.${expanded.id}.title`)} interval={5500} />
                            </div>

                            <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-4">
                                <p className="max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                    {t(`projects.${expanded.id}.desc`)}
                                </p>
                                <a
                                    href={expanded.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="liquid-press inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-92 dark:bg-white dark:text-slate-900"
                                >
                                    <Globe className="h-4 w-4" strokeWidth={1.85} />
                                    <span>{t("visitProject", { title: t(`projects.${expanded.id}.title`) })}</span>
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
