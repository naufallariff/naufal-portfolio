"use client";
import { useState } from "react";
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
    ], href: "https://naufallariff.github.io/uwais-telur-releases/", github: "https://github.com/naufallariff/uwais-telur-releases" },
    { id: "uwaisWebsite", category: "web", images: [
        { src: "/images/projects/uwais-website-live.webp", label: "website" },
        { src: "/images/projects/uwais-website-products.webp", label: "products" },
        { src: "/images/projects/uwais-website-about.webp", label: "about" },
    ], href: "https://uwais-telur-website.pages.dev/", github: "https://github.com/naufallariff/uwais-telur-website" },
];
const FILTERS: { id: Category; labelKey: string }[] = [
    { id: "all", labelKey: "filterAll" }, { id: "web", labelKey: "filterWeb" }, { id: "data", labelKey: "filterData" },
];

export function ProjectSlider() {
    const t = useTranslations("Gallery");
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
        <section id="gallery" className="relative z-10 w-full pt-20 md:pt-28">
            <div className="mx-auto max-w-6xl px-6 md:px-8">
                <SectionHeader tag={t("sectionTag")} title={t("sectionTitle")} />
                <div className="-mt-6 mb-10 flex justify-center">
                    <div className="project-surface flex max-w-full flex-wrap justify-center gap-1 rounded-full p-1.5">
                        {FILTERS.map((item) => (
                            <button key={item.id} type="button" aria-pressed={filter === item.id}
                                onClick={() => { setFilter(item.id); drag.ref.current?.scrollTo({ left: 0, behavior: "instant" }); }}
                                className="rounded-full px-5 py-2 text-xs font-semibold text-slate-500 aria-pressed:bg-slate-200 aria-pressed:text-slate-900 md:text-sm dark:aria-pressed:bg-slate-800 dark:aria-pressed:text-white">
                                {t(item.labelKey)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
            <div {...drag} className="project-scroll project-card-track flex gap-6 px-6 py-4 md:px-8" tabIndex={0} aria-label={t("sectionTitle")}>
                {items.map((project, index) => {
                    const title = t(`projects.${project.id}.title`);
                    const tags = t.raw(`projects.${project.id}.tags`) as string[];
                    return (
                        <article key={project.id} className="project-surface flex w-[85vw] flex-none snap-start flex-col overflow-hidden rounded-4xl md:w-120">
                            <ProjectSlideshow images={project.images} title={title} interval={6500 + index * 1200} />
                            <div className="flex flex-1 flex-col justify-between gap-6 p-7 md:p-8">
                                <div>
                                    <h3 className="mb-3 text-2xl font-bold leading-tight text-slate-900 dark:text-white">{title}</h3>
                                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t(`projects.${project.id}.desc`)}</p>
                                </div>
                                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/5 pt-4 dark:border-white/10">
                                    <div className="flex flex-wrap gap-2">
                                        {tags.map((tag) => <span key={tag} className="rounded-md bg-black/5 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-white/5 dark:text-slate-400">{tag}</span>)}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={t("viewSource", { title })} className="project-icon-link" title={t("viewSource", { title })}>
                                            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                                            </svg>
                                        </a>
                                        <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={t("visitProject", { title })} className="project-icon-link" title={t("visitProject", { title })}>
                                            <Globe aria-hidden="true" className="h-5 w-5" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
            <div className="mx-auto mt-8 flex max-w-6xl justify-end gap-3 px-6 md:px-8">
                <button type="button" aria-label={t("previousProject")} onClick={() => go(-1)} className="project-surface project-icon-link rounded-full"><ArrowLeft className="h-4 w-4" /></button>
                <button type="button" aria-label={t("nextProject")} onClick={() => go(1)} className="project-surface project-icon-link rounded-full"><ArrowRight className="h-4 w-4" /></button>
            </div>
        </section>
    );
}
