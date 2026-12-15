"use client";

import { useRef } from "react";
import {
    motion,
    useAnimationFrame,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    useVelocity,
} from "framer-motion";

const ITEMS = [
    "Next.js",
    "React",
    "TypeScript",
    "Tauri",
    "Rust",
    "SQLite",
    "3D LiDAR",
    "Semantic OCC",
    "4D Annotation",
    "ShelfUI",
    "Cloudflare Pages",
    "PostgreSQL",
];

const wrapRange = (min: number, max: number, v: number) => {
    const range = max - min;
    return ((((v - min) % range) + range) % range) + min;
};

/**
 * Velocity-reactive seamless infinite marquee.
 * Accelerates and reverses direction organically based on user scroll velocity.
 */
export function VelocityMarquee() {
    const reduce = useReducedMotion();
    const baseX = useMotionValue(0);
    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 320 });
    const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.8], { clamp: false });
    const directionRef = useRef(1);

    const x = useTransform(baseX, (v) => `${wrapRange(-50, 0, v)}%`);

    useAnimationFrame((_, delta) => {
        if (reduce || document.hidden) return;
        let moveBy = directionRef.current * 2.2 * (delta / 1000);
        const vf = velocityFactor.get();

        if (vf < 0) directionRef.current = -1;
        else if (vf > 0) directionRef.current = 1;

        moveBy += directionRef.current * moveBy * Math.min(4, Math.abs(vf));
        baseX.set(baseX.get() - moveBy);
    });

    const row = [...ITEMS, ...ITEMS];

    return (
        <section
            aria-label="Core technologies and disciplines"
            className="relative z-10 w-full overflow-hidden pb-6 pt-10 md:pb-8 md:pt-12"
        >
            <div className="liquid-glass border-x-0 py-3.5 md:py-4">
                <motion.div
                    style={reduce ? undefined : { x }}
                    className="flex w-max items-center gap-8 md:gap-12"
                >
                    {row.map((item, i) => (
                        <span
                            key={`${item}-${i}`}
                            className="flex shrink-0 items-center gap-8 whitespace-nowrap text-sm font-semibold tracking-[-0.01em] text-slate-600 md:gap-12 md:text-base dark:text-slate-300"
                        >
                            <span>{item}</span>
                            <span
                                aria-hidden
                                className="h-1.5 w-1.5 rounded-full bg-apple-electric/60 dark:bg-apple-azure/70"
                            />
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
