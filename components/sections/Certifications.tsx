"use client";

import { useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Award, Layers } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { LiquidCard } from "../ui/LiquidCard";

const ITEMS = [
    { key: "ibm", year: "2025", issuer: "IBM SkillsBuild" },
    { key: "gamelab", year: "2024", issuer: "Gamelab Indonesia" },
    { key: "infinite", year: "2023", issuer: "Infinite Learning" },
];

const SPRING_DECK = { type: "spring" as const, duration: 0.48, bounce: 0 };

const subscribeDesktop = (cb: () => void) => {
    const mq = window.matchMedia("(min-width: 768px)");
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
};

/**
 * Interactive Exploded Stacked Deck for Certifications.
 * Fanned and interactive strictly on desktop (>= 768px); stays cleanly aligned
 * straight in a single column on mobile viewports.
 */
export function Certifications() {
    const t = useTranslations("Certifications");
    const reduce = useReducedMotion();
    const isDesktop = useSyncExternalStore(
        subscribeDesktop,
        () => window.matchMedia("(min-width: 768px)").matches,
        () => false,
    );
    const [spread, setSpread] = useState(false);

    return (
        <section id="certifications" className="relative z-10 mx-auto mb-1 w-full max-w-5xl scroll-mt-24 px-4 pt-14 sm:px-6 md:px-8 md:pt-20">
            <SectionHeader tag={t("sectionTag")} title={t("sectionTitle")} />

            <div className="mb-8 hidden justify-center md:flex">
                <button
                    type="button"
                    aria-pressed={spread}
                    onClick={() => setSpread((v) => !v)}
                    className="liquid-pill liquid-press inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-slate-700 hover:text-apple-electric dark:text-slate-200 dark:hover:text-apple-azure"
                >
                    <Layers className="h-3.5 w-3.5" strokeWidth={1.85} />
                    <span>{spread ? "Stack cards" : "Spread cards"}</span>
                </button>
            </div>

            <div
                onMouseEnter={() => isDesktop && setSpread(true)}
                onMouseLeave={() => isDesktop && setSpread(false)}
                className="relative grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5"
            >
                {ITEMS.map(({ key, year, issuer }, i) => {
                    const centerOffset = i - 1;
                    const stacked = isDesktop && !reduce && !spread;

                    return (
                        <motion.div
                            key={key}
                            initial={false}
                            animate={
                                stacked
                                    ? {
                                          x: centerOffset * -34,
                                          y: Math.abs(centerOffset) * 14,
                                          rotate: centerOffset * 4.5,
                                          scale: i === 1 ? 1.02 : 0.96,
                                      }
                                    : { x: 0, y: 0, rotate: 0, scale: 1 }
                            }
                            transition={reduce ? { duration: 0 } : { ...SPRING_DECK, delay: spread ? i * 0.03 : 0 }}
                            style={{ zIndex: spread ? 10 : i === 1 ? 20 : 10 }}
                            className="origin-bottom"
                        >
                            <LiquidCard
                                tilt={isDesktop && spread}
                                maxTilt={3.5}
                                className="flex h-full min-h-[192px] flex-col justify-between rounded-4xl p-6 md:min-h-[210px] md:p-7"
                            >
                                <div className="relative z-10 flex items-center justify-between gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-apple-electric/12 text-apple-electric dark:bg-apple-azure/15 dark:text-apple-azure">
                                        <Award className="h-5 w-5" strokeWidth={1.75} />
                                    </span>
                                    <span className="text-lg font-bold tabular-nums tracking-[-0.02em] text-slate-400 dark:text-slate-500">
                                        {year}
                                    </span>
                                </div>

                                <div className="relative z-10 mt-6 md:mt-8">
                                    <p className="text-xs font-medium text-apple-electric dark:text-apple-azure">
                                        {issuer}
                                    </p>
                                    <h3 className="mt-1 text-base font-bold leading-snug tracking-[-0.015em] text-slate-900 md:text-lg dark:text-white">
                                        {t(`items.${key}`)}
                                    </h3>
                                    <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                                        {t("issued")} {year}
                                    </p>
                                </div>
                            </LiquidCard>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
