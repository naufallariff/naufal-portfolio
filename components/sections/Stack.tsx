"use client";

import { useState } from "react";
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
 * Interactive Capabilities Switcher with draggable Liquid Glass droplet tabs.
 */
export function Stack() {
    const t = useTranslations("Stack");
    const reduce = useReducedMotion();
    const [activeId, setActiveId] = useState<ItemId>("web");

    const active = CAPABILITIES.find((item) => item.id === activeId) ?? CAPABILITIES[0];
    const ActiveIcon = active.icon;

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

            <div className="mb-6 flex justify-start overflow-x-auto pb-1 sm:justify-center">
                <LiquidTabs
                    items={tabItems}
                    activeId={activeId}
                    onChange={(id) => setActiveId(id as ItemId)}
                    ariaLabel={t("sectionTitle")}
                    className="liquid-pill inline-flex flex-nowrap gap-1 rounded-full p-1.5"
                    dropletClassName="rounded-full"
                    itemClassName="rounded-full px-3.5 py-2 text-xs font-medium sm:px-4 md:px-5 md:text-sm"
                />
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
