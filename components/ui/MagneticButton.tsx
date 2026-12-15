"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type MagneticProps = {
    children: ReactNode;
    className?: string;
    strength?: number;
};

/**
 * Subtle magnetic spring wrapper for primary CTAs.
 * Active strictly on mouse pointers when reduced motion is off.
 */
export function Magnetic({ children, className = "", strength = 6 }: MagneticProps) {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();

    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const x = useSpring(mx, { stiffness: 260, damping: 20, mass: 0.45 });
    const y = useSpring(my, { stiffness: 260, damping: 20, mass: 0.45 });

    const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse" || reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
        mx.set(nx * strength);
        my.set(ny * strength);
    };

    const onPointerLeave = () => {
        mx.set(0);
        my.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            style={reduce ? undefined : { x, y }}
            className={`inline-flex ${className}`}
        >
            {children}
        </motion.div>
    );
}
