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
            <div className="flex flex-col gap-8 md:flex-row md:gap-14">
                <div className="md:sticky md:top-32 md:w-1/3 md:self-start">
                    <SectionHeader tag={t("sectionTag")} title={t("sectionTitle")} align="left" />
                </div>

                <ul className="flex flex-1 flex-col gap-4">
                    {ITEMS.map(({ key, year }, i) => (
                        <motion.li
                            key={key}
                            initial={reduce ? false : { opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-30px" }}
                            transition={{
                                duration: 0.34,
                                delay: reduce ? 0 : i * 0.06,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            <LiquidCard className="flex items-center gap-4 rounded-3xl p-5 md:gap-5 md:p-6">
                                <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-apple-electric/12 text-apple-electric dark:bg-apple-azure/15 dark:text-apple-azure">
                                    <Award className="h-5 w-5" strokeWidth={1.75} />
                                </div>

                                <div className="relative z-10 min-w-0 flex-1">
                                    <h3 className="text-base font-semibold leading-snug tracking-[-0.015em] text-slate-900 md:text-lg dark:text-white">
                                        {t(`items.${key}`)}
                                    </h3>
                                    <p className="mt-1 text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
                                        {t("issued")} {year}
                                    </p>
                                </div>
                            </LiquidCard>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
