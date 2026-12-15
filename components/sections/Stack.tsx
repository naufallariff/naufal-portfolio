"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { BrainCircuit, Code, Database, Workflow, type LucideIcon } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { LiquidCard } from "../ui/LiquidCard";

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
        tags: ["Strict Guidelines", "Edge-Case Notes", "Async Reviews", "English B1–B2"],
    },
];

const SPRING_TAB = { type: "spring" as const, duration: 0.38, bounce: 0 };

/**
 * Interactive Capabilities Switcher — replaces generic identical bento cards
 * with a clean liquid-pill tab bar and a single animated spotlight stage.
 */
export function Stack() {
    const t = useTranslations("Stack");
    const reduce = useReducedMotion();
    const [activeId, setActiveId] = useState<ItemId>("web");

    const active = CAPABILITIES.find((item) => item.id === activeId) ?? CAPABILITIES[0];
    const ActiveIcon = active.icon;

    return (
        <section id="stack" className="relative z-10 mx-auto w-full max-w-5xl scroll-mt-28 px-6 pt-24 md:px-8 md:pt-32">
            <SectionHeader tag={t("sectionTag")} title={t("sectionTitle")} />

            <div className="mb-6 flex justify-center">
                <div
                    role="tablist"
                    aria-label={t("sectionTitle")}
                    className="liquid-pill inline-flex max-w-full flex-wrap justify-center gap-1 rounded-full p-1.5"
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
                                className={`liquid-press relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium md:px-5 md:text-sm ${
                                    isActive
                                        ? "text-slate-900 dark:text-white"
                                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                                }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="stack-active-tab"
                                        transition={reduce ? { duration: 0 } : SPRING_TAB}
                                        className="absolute inset-0 -z-10 rounded-full bg-black/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:bg-white/[0.14] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                                    />
                                )}
                                <Icon className="h-3.5 w-3.5" strokeWidth={1.85} />
                                <span>{t(`${id}.short`)}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <LiquidCard tilt maxTilt={2.5} className="rounded-4xl p-7 md:p-10">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={active.id}
                        initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(4px)" }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12"
                    >
                        <div className="md:col-span-7">
                            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-apple-electric/12 text-apple-electric dark:bg-apple-azure/15 dark:text-apple-azure">
                                <ActiveIcon className="h-6 w-6" strokeWidth={1.75} />
                            </div>
                            <h3 className="text-2xl font-bold tracking-[-0.03em] text-slate-900 md:text-3xl dark:text-white">
                                {t(`${active.id}.title`)}
                            </h3>
                            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 md:text-base dark:text-slate-300">
                                {t(`${active.id}.desc`)}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2 md:col-span-5 md:justify-end">
                            {active.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="liquid-pill inline-flex items-center rounded-full px-3.5 py-2 text-xs font-medium text-slate-700 md:text-sm dark:text-slate-200"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </LiquidCard>
        </section>
    );
}
