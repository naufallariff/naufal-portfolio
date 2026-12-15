"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Globe } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { ProjectSlideshow } from "../ui/ProjectSlideshow";
import { useDragScroll } from "../ui/useDragScroll";

type Category = "all" | "web" | "data";
const PROJECTS = [
    { id: "uwais", category: "data", images: [
        { src: "/images/projects/uwais-dashboard-light.webp", label: "dashboard" },
        { src: "/images/projects/uwais-dashboard-dark.webp", label: "dark" },
        { src: "/images/projects/uwais-receipt-designer.webp", label: "receipt" },
    ], href: "https://naufallariff.github.io/uwais-telur-releases/" },
    { id: "uwaisWebsite", category: "web", images: [
        { src: "/images/projects/uwais-website-live.webp", label: "website" },
        { src: "/images/projects/uwais-website-products.webp", label: "products" },
        { src: "/images/projects/uwais-website-about.webp", label: "about" },
    ], href: "https://uwais-telur-website.pages.dev/" },
];
const FILTERS: { id: Category; labelKey: string }[] = [
    { id: "all", labelKey: "filterAll" }, { id: "web", labelKey: "filterWeb" }, { id: "data", labelKey: "filterData" },
];

export function ProjectSlider() {
    const t = useTranslations("Gallery");
    const reduce = useReducedMotion();
    const [filter, setFilter] = useState<Category>("all");
    const drag = useDragScroll();
    const items = filter === "all" ? PROJECTS : PROJECTS.filter((project) => project.category === filter);
    const go = (direction: number) => {
        const view = drag.ref.current;
        if (!view) return;
        const card = view.firstElementChild as HTMLElement | null;
        view.scrollBy({ left: direction * ((card?.offsetWidth ?? view.clientWidth) + 24),
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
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
                                            className="absolute inset-0 -z-10 rounded-full bg-black/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:bg-white/[0.14] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                                        />
                                    )}
                                    {t(item.labelKey)}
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
                        <article key={project.id} className="project-surface flex w-[85vw] flex-none snap-start flex-col overflow-hidden rounded-4xl md:w-[31rem]">
                            <ProjectSlideshow images={project.images} title={title} interval={6500 + index * 1200} />
                            <div className="flex flex-1 flex-col justify-between gap-6 p-6 md:p-8">
                                <div>
                                    <h3 className="mb-2.5 text-xl font-bold leading-tight tracking-[-0.02em] text-slate-900 md:text-2xl dark:text-white">{title}</h3>
                                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t(`projects.${project.id}.desc`)}</p>
                                </div>
                                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/8 pt-4 dark:border-white/10">
                                    <div className="flex flex-wrap gap-2">
                                        {tags.map((tag) => <span key={tag} className="rounded-full border border-black/6 bg-black/[0.04] px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300">{tag}</span>)}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={t("visitProject", { title })} className="project-icon-link" title={t("visitProject", { title })}>
                                            <Globe aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                                        </a>
                                    </div>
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
        </section>
    );
}
