"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Target, Code2, GraduationCap, type LucideIcon } from "lucide-react";
import { LiquidCard } from "../ui/LiquidCard";

const ITEMS: { id: string; icon: LucideIcon }[] = [
    { id: "qa", icon: Target },
    { id: "web", icon: Code2 },
    { id: "gpa", icon: GraduationCap },
];

export function Metrics() {
    const t = useTranslations("Metrics.items");
    const reduce = useReducedMotion();

    return (
        <section className="relative z-10 mx-auto w-full max-w-5xl px-6 pt-4 md:px-8 md:pt-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
                {ITEMS.map(({ id, icon: Icon }, i) => (
                    <motion.div
                        key={id}
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{
                            duration: 0.36,
                            delay: reduce ? 0 : i * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <LiquidCard tilt maxTilt={3} className="flex h-full flex-col rounded-4xl p-6 md:p-7">
                            <div className="relative z-10 mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-apple-electric/12 text-apple-electric dark:bg-apple-azure/15 dark:text-apple-azure">
                                <Icon className="h-5 w-5" strokeWidth={1.75} />
                            </div>
                            <p className="relative z-10 text-xs font-medium text-slate-500 dark:text-slate-400">
                                {t(`${id}.title`)}
                            </p>
                            <h3 className="relative z-10 mt-1 text-2xl font-bold tracking-[-0.03em] tabular-nums text-slate-900 dark:text-white">
                                {t(`${id}.value`)}
                            </h3>
                            <p className="relative z-10 mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                {t(`${id}.description`)}
                            </p>
                        </LiquidCard>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
