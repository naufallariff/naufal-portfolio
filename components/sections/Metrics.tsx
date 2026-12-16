"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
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

    // Subtle velocity-driven kinetic skew while rapidly scrolling
    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, { damping: 42, stiffness: 320 });
    const skewY = useTransform(smoothVelocity, [-1800, 1800], [-1.6, 1.6]);

    return (
        <section className="relative z-10 mx-auto w-full max-w-5xl px-4 pt-4 sm:px-6 md:px-8 md:pt-8">
            <motion.div
                style={reduce ? undefined : { skewY }}
                className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5"
            >
                {ITEMS.map(({ id, icon: Icon }, i) => (
                    <motion.div
                        key={id}
                        initial={reduce ? false : { opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{
                            type: "spring",
                            stiffness: 180,
                            damping: 24,
                            delay: reduce ? 0 : i * 0.08,
                        }}
                    >
                        <LiquidCard tilt maxTilt={3.5} className="flex h-full flex-col rounded-4xl p-6 md:p-7">
                            <div className="relative z-10 mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-apple-electric/12 text-apple-electric dark:bg-apple-azure/15 dark:text-apple-azure">
                                <Icon className="h-5 w-5" strokeWidth={1.6} />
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
            </motion.div>
        </section>
    );
}
