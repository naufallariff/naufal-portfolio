"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { BrainCircuit, Code, Database, Workflow, type LucideIcon } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { LiquidCard } from "../ui/LiquidCard";

const ITEMS: { id: string; icon: LucideIcon; span: string }[] = [
    { id: "ai", icon: BrainCircuit, span: "md:col-span-2" },
    { id: "web", icon: Code, span: "md:col-span-1" },
    { id: "data", icon: Database, span: "md:col-span-1" },
    { id: "cert", icon: Workflow, span: "md:col-span-2" },
];

export function Stack() {
    const t = useTranslations("Stack");
    const reduce = useReducedMotion();

    return (
        <section id="stack" className="relative z-10 mx-auto w-full max-w-5xl scroll-mt-28 px-6 pt-24 md:px-8 md:pt-32">
            <SectionHeader tag={t("sectionTag")} title={t("sectionTitle")} />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
                {ITEMS.map(({ id, icon: Icon, span }, i) => (
                    <motion.div
                        key={id}
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{
                            duration: 0.36,
                            delay: reduce ? 0 : i * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className={span}
                    >
                        <LiquidCard className="group flex h-full flex-col rounded-4xl p-6 md:p-8">
                            <div className="relative z-10 mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-apple-electric/12 text-apple-electric transition-transform duration-300 group-hover:scale-105 dark:bg-apple-azure/15 dark:text-apple-azure">
                                <Icon className="h-5 w-5" strokeWidth={1.75} />
                            </div>
                            <h3 className="relative z-10 text-lg font-bold tracking-[-0.02em] text-slate-900 md:text-xl dark:text-white">
                                {t(`${id}.title`)}
                            </h3>
                            <p className="relative z-10 mt-2 text-sm leading-relaxed text-slate-600 md:text-[15px] dark:text-slate-400">
                                {t(`${id}.desc`)}
                            </p>
                        </LiquidCard>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
