"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { BrainCircuit, Code, Database, Workflow, type LucideIcon } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { LiquidCard } from "../ui/LiquidCard";
import { LiquidTabs } from "../ui/LiquidTabs";

type ItemId = "ai" | "web" | "data" | "cert";

const CAPABILITIES: { id: ItemId; icon: LucideIcon; tags: string[] }[] = [
    {
        id: "ai",
        icon: BrainCircuit,
        tags: ["3D LiDAR", "Semantic OCC", "4D Bounding Box", "Tracking IDs", "QA Audits"],
    },
    {
        id: "web",
        icon: Code,
        tags: ["TypeScript", "React", "Next.js", "Tauri", "Rust", "Node.js", "Laravel"],
    },
    {
        id: "data",
        icon: Database,
        tags: ["PostgreSQL", "MySQL", "SQLite", "Git", "Cloudflare Pages", "Vercel"],
    },
    {
        id: "cert",
        icon: Workflow,
        tags: ["Strict Guidelines", "Edge-Case Notes", "Async Reviews", "English B1-B2"],
    },
];

/**
 * Interactive Capabilities Switcher:
 * - Mobile: zero-scrollbar 4-column thumb grid + one-finger swipe on the card.
 * - Desktop: draggable Liquid Glass droplet tab strip.
 */
export function Stack() {
    const t = useTranslations("Stack");
    const reduce = useReducedMotion();
    const [activeId, setActiveId] = useState<ItemId>("web");
    const swipeStartX = useRef<number | null>(null);

    const activeIdx = CAPABILITIES.findIndex((item) => item.id === activeId);
    const active = CAPABILITIES[activeIdx] ?? CAPABILITIES[0];
    const ActiveIcon = active.icon;

    const step = (delta: number) => {
        const nextIdx = (activeIdx + delta + CAPABILITIES.length) % CAPABILITIES.length;
        setActiveId(CAPABILITIES[nextIdx].id);
    };

    const onCardPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (e.pointerType === "mouse") return;
        swipeStartX.current = e.clientX;
    };

    const onCardPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (swipeStartX.current === null || e.pointerType === "mouse") return;
        const deltaX = e.clientX - swipeStartX.current;
        swipeStartX.current = null;
        if (Math.abs(deltaX) > 48) {
            step(deltaX < 0 ? 1 : -1);
        }
    };

    const tabItems = CAPABILITIES.map(({ id, icon: Icon }) => ({
        id,
        content: (
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <Icon className="h-3.5 w-3.5" strokeWidth={1.85} />
                <span>{t(`${id}.short`)}</span>
            </span>
        ),
    }));

    return (
        <section id="stack" className="relative z-10 mx-auto w-full max-w-5xl scroll-mt-24 px-4 pt-14 sm:px-6 md:px-8 md:pt-20">
            <SectionHeader tag={t("sectionTag")} title={t("sectionTitle")} />

            {/* Mobile zero-overflow 4-column thumb grid (>= 44px hit height) */}
            <div
                role="tablist"
                aria-label={t("sectionTitle")}
                className="liquid-pill mb-5 grid grid-cols-4 gap-1 rounded-2xl p-1.5 sm:hidden"
            >
                {CAPABILITIES.map(({ id, icon: Icon }) => {
                    const isActive = id === activeId;
                    return (
                        <button
                            key={id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveId(id)}
                            className={`liquid-press relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[10px] font-medium ${
                                isActive
                                    ? "text-slate-900 dark:text-white"
                                    : "text-slate-500 dark:text-slate-400"
                            }`}
                        >
                            {isActive && (
                                <motion.span
                                    layoutId="stack-mobile-pill"
                                    transition={
                                        reduce
                                            ? { duration: 0 }
                                            : { type: "spring", stiffness: 320, damping: 28 }
                                    }
                                    className="absolute inset-0 z-0 rounded-xl border border-white/60 bg-white/75 shadow-sm dark:border-white/20 dark:bg-white/15"
                                />
                            )}
                            <Icon className="relative z-10 h-4 w-4" strokeWidth={isActive ? 2 : 1.75} />
                            <span className="relative z-10 max-w-full truncate">{t(`${id}.short`).split(" ")[0]}</span>
                        </button>
                    );
                })}
            </div>

            {/* Desktop draggable Liquid Glass droplet tabs */}
            <div className="mb-6 hidden justify-center sm:flex">
                <LiquidTabs
                    items={tabItems}
                    activeId={activeId}
                    onChange={(id) => setActiveId(id as ItemId)}
                    ariaLabel={t("sectionTitle")}
                    className="liquid-pill inline-flex flex-nowrap gap-1 rounded-full p-1.5"
                    dropletClassName="rounded-full"
                    itemClassName="rounded-full px-4 py-2 text-xs font-medium md:px-5 md:text-sm"
                />
            </div>

            <div
                onPointerDown={onCardPointerDown}
                onPointerUp={onCardPointerUp}
                className="touch-pan-y"
            >
                <LiquidCard tilt maxTilt={2.5} className="rounded-4xl p-6 sm:p-7 md:p-10">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={active.id}
                            initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(4px)" }}
                            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                            className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8"
                        >
                            <div className="md:col-span-7">
                                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-apple-electric/12 text-apple-electric sm:mb-5 sm:h-12 sm:w-12 dark:bg-apple-azure/15 dark:text-apple-azure">
                                    <ActiveIcon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.75} />
                                </div>
                                <h3 className="text-xl font-bold tracking-[-0.03em] text-slate-900 sm:text-2xl md:text-3xl dark:text-white">
                                    {t(`${active.id}.title`)}
                                </h3>
                                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 md:text-base dark:text-slate-300">
                                    {t(`${active.id}.desc`)}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2 md:col-span-5 md:justify-end">
                                {active.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="liquid-pill inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-700 md:py-2 md:text-sm dark:text-slate-200"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </LiquidCard>
            </div>
        </section>
    );
}
