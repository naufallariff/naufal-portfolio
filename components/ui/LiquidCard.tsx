"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type LiquidCardProps = {
    children: ReactNode;
    className?: string;
    tilt?: boolean;
    maxTilt?: number;
};

/**
 * Interactive Apple Liquid Glass surface with pointer-tracked specular sheen
 * and optional damped 3D tilt (disabled automatically on touch or reduced motion).
 */
export function LiquidCard({
    children,
    className = "",
    tilt = false,
    maxTilt = 4,
}: LiquidCardProps) {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();

    const rxRaw = useMotionValue(0);
    const ryRaw = useMotionValue(0);
    const rotateX = useSpring(rxRaw, { stiffness: 220, damping: 28, mass: 0.6 });
    const rotateY = useSpring(ryRaw, { stiffness: 220, damping: 28, mass: 0.6 });

    const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse" || reduce || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;

        ref.current.style.setProperty("--mx", `${px}px`);
        ref.current.style.setProperty("--my", `${py}px`);
        ref.current.style.setProperty("--sheen-o", "1");

        if (tilt) {
            const nx = (px / rect.width) * 2 - 1;
            const ny = (py / rect.height) * 2 - 1;
            ryRaw.set(nx * maxTilt);
            rxRaw.set(-ny * maxTilt);
        }
    };

    const onPointerLeave = () => {
        if (ref.current) {
            ref.current.style.setProperty("--sheen-o", "0");
        }
        rxRaw.set(0);
        ryRaw.set(0);
    };

    if (!tilt) {
        return (
            <div
                ref={ref}
                onPointerMove={onPointerMove}
                onPointerLeave={onPointerLeave}
                className={`liquid-glass liquid-sheen liquid-hover ${className}`}
            >
                {children}
            </div>
        );
    }

    return (
        <motion.div
            ref={ref}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            style={
                reduce
                    ? undefined
                    : {
                          rotateX,
                          rotateY,
                          transformPerspective: 1000,
                      }
            }
            className={`liquid-glass liquid-sheen liquid-hover ${className}`}
        >
            {children}
        </motion.div>
    );
}
