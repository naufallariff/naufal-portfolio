"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type MagneticProps = {
    children: ReactNode;
    className?: string;
    strength?: number;
};

/**
 * Magnetic specular spring wrapper for primary CTAs.
 * Pulls gently toward mouse pointer with tactile spring press feedback.
 */
export function Magnetic({ children, className = "", strength = 7 }: MagneticProps) {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();

    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const x = useSpring(mx, { stiffness: 260, damping: 20, mass: 0.45 });
    const y = useSpring(my, { stiffness: 260, damping: 20, mass: 0.45 });

    const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse" || reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const nx = (px / r.width) * 2 - 1;
        const ny = (py / r.height) * 2 - 1;
        mx.set(nx * strength);
        my.set(ny * strength);
        ref.current.style.setProperty("--mx", `${px}px`);
        ref.current.style.setProperty("--my", `${py}px`);
        ref.current.style.setProperty("--sheen-o", "1");
    };

    const onPointerLeave = () => {
        mx.set(0);
        my.set(0);
        ref.current?.style.setProperty("--sheen-o", "0");
    };

    return (
        <motion.div
            ref={ref}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            whileTap={reduce ? undefined : { scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            style={reduce ? undefined : { x, y }}
            className={`liquid-sheen inline-flex rounded-full ${className}`}
        >
            {children}
        </motion.div>
    );
}
