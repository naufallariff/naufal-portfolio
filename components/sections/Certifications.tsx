"use client";

import { useState } from "react";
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

/**
 * Interactive Exploded Stacked Deck for Certifications.
 * Starts gently fanned on desktop to showcase layered Apple Liquid Glass depth,
 * and explodes smoothly into 3 side-by-side cards on hover, focus, or toggle click.
 */
export function Certifications() {
    const t = useTranslations("Certifications");
    const reduce = useReducedMotion();
    const [spread, setSpread] = useState(false);

    return (
        <section id="certifications" className="relative z-10 mx-auto mb-0.5 w-full max-w-5xl scroll-mt-24 px-6 pt-14 md:px-8 md:pt-20">
            <SectionHeader tag={t("sectionTag")} title={t("sectionTitle")} />

            {/* Mobile/tablet toggle or explicit desktop click cue */}
            <div className="mb-8 flex justify-center">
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

            {/* Desktop exploded stacked deck */}
            <div
                onMouseEnter={() => setSpread(true)}
                onMouseLeave={() => setSpread(false)}
                className="relative grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5"
            >
                {ITEMS.map(({ key, year, issuer }, i) => {
                    // Fan offsets when collapsed (desktop only visually)
                    const centerOffset = i - 1; // -1, 0, 1
                    const stackedX = centerOffset * -34;
                    const stackedY = Math.abs(centerOffset) * 14;
                    const stackedRotate = centerOffset * 4.5;
                    const stackedScale = i === 1 ? 1.02 : 0.96;

                    return (
                        <motion.div
                            key={key}
                            initial={false}
                            animate={
                                reduce || spread
                                    ? { x: 0, y: 0, rotate: 0, scale: 1 }
                                    : {
                                          x: stackedX,
                                          y: stackedY,
                                          rotate: stackedRotate,
                                          scale: stackedScale,
                                      }
                            }
                            transition={reduce ? { duration: 0 } : { ...SPRING_DECK, delay: spread ? i * 0.03 : 0 }}
                            style={{ zIndex: spread ? 10 : i === 1 ? 20 : 10 }}
                            className="origin-bottom"
                        >
                            <LiquidCard
                                tilt={spread}
                                maxTilt={3.5}
                                className="flex h-full min-h-[210px] flex-col justify-between rounded-4xl p-6 md:p-7"
                            >
                                <div className="relative z-10 flex items-center justify-between gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-apple-electric/12 text-apple-electric dark:bg-apple-azure/15 dark:text-apple-azure">
                                        <Award className="h-5 w-5" strokeWidth={1.75} />
                                    </span>
                                    <span className="text-lg font-bold tabular-nums tracking-[-0.02em] text-slate-400 dark:text-slate-500">
                                        {year}
                                    </span>
                                </div>

                                <div className="relative z-10 mt-8">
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
