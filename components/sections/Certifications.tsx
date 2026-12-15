"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Award } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { LiquidCard } from "../ui/LiquidCard";

const ITEMS = [
    { key: "ibm", year: "2025" },
    { key: "gamelab", year: "2024" },
    { key: "infinite", year: "2023" },
];

export function Certifications() {
    const t = useTranslations("Certifications");
    const reduce = useReducedMotion();

    return (
        <section id="certifications" className="relative z-10 mx-auto w-full max-w-5xl scroll-mt-28 px-6 pt-24 md:px-8 md:pt-32">
            <SectionHeader tag={t("sectionTag")} title={t("sectionTitle")} />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
                {ITEMS.map(({ key, year }, i) => (
                    <motion.div
                        key={key}
                        initial={reduce ? false : { opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{
                            duration: 0.36,
                            delay: reduce ? 0 : i * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <LiquidCard tilt maxTilt={3.5} className="flex h-full flex-col justify-between rounded-4xl p-6 md:p-7">
                            <div className="relative z-10 flex items-center justify-between gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-apple-electric/12 text-apple-electric dark:bg-apple-azure/15 dark:text-apple-azure">
                                    <Award className="h-5 w-5" strokeWidth={1.75} />
                                </span>
                                <span className="text-lg font-bold tabular-nums tracking-[-0.02em] text-slate-400 dark:text-slate-500">
                                    {year}
                                </span>
                            </div>

                            <div className="relative z-10 mt-8">
                                <h3 className="text-base font-bold leading-snug tracking-[-0.015em] text-slate-900 md:text-lg dark:text-white">
                                    {t(`items.${key}`)}
                                </h3>
                                <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                                    {t("issued")} {year}
                                </p>
                            </div>
                        </LiquidCard>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
