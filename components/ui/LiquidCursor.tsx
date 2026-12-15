"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * Contextual liquid glass cursor pill active strictly on fine mouse pointers.
 * Shows short labels when hovering elements with data-cursor="...".
 */
export function LiquidCursor() {
    const reduce = useReducedMotion();
    const [label, setLabel] = useState<string | null>(null);
    const [enabled, setEnabled] = useState(false);

    const mx = useMotionValue(-100);
    const my = useMotionValue(-100);
    const x = useSpring(mx, { stiffness: 420, damping: 34, mass: 0.35 });
    const y = useSpring(my, { stiffness: 420, damping: 34, mass: 0.35 });

    useEffect(() => {
        if (reduce) return;
        const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        if (!finePointer) return;

        const onMove = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            setEnabled(true);
            mx.set(e.clientX + 16);
            my.set(e.clientY + 16);
            const target = (e.target as HTMLElement | null)?.closest("[data-cursor]") as HTMLElement | null;
            setLabel(target?.dataset.cursor ?? null);
        };

        const onLeave = () => {
            setLabel(null);
            setEnabled(false);
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerleave", onLeave);
        return () => {
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerleave", onLeave);
        };
    }, [mx, my, reduce]);

    if (!enabled || reduce) return null;

    return (
        <AnimatePresence>
            {label && (
                <motion.div
                    aria-hidden
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    style={{ x, y }}
                    className="liquid-pill pointer-events-none fixed left-0 top-0 z-[70] hidden rounded-full px-3 py-1 text-[11px] font-semibold text-slate-900 md:block dark:text-white"
                >
                    {label}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
