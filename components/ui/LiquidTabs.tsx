"use client";

import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type PointerEvent as ReactPointerEvent,
    type ReactNode,
} from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export type LiquidTabItem = {
    id: string;
    content: ReactNode;
};

type LiquidTabsProps = {
    items: LiquidTabItem[];
    activeId: string;
    onChange: (id: string) => void;
    orientation?: "horizontal" | "vertical";
    ariaLabel: string;
    className?: string;
    itemClassName?: string;
    dropletClassName?: string;
};

/**
 * Reusable draggable Apple Liquid Glass droplet switcher.
 * Supports smooth pointer dragging along horizontal or vertical rails
 * with elastic squash-and-stretch spring physics.
 */
export function LiquidTabs({
    items,
    activeId,
    onChange,
    orientation = "horizontal",
    ariaLabel,
    className = "",
    itemClassName = "",
    dropletClassName = "",
}: LiquidTabsProps) {
    const reduce = useReducedMotion();
    const isVertical = orientation === "vertical";

    const trackRef = useRef<HTMLDivElement>(null);
    const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
    const [dragging, setDragging] = useState(false);

    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const rawW = useMotionValue(80);
    const rawH = useMotionValue(36);
    const rawSX = useMotionValue(1);
    const rawSY = useMotionValue(1);

    const x = useSpring(rawX, { stiffness: 320, damping: 26, mass: 0.7 });
    const y = useSpring(rawY, { stiffness: 320, damping: 26, mass: 0.7 });
    const width = useSpring(rawW, { stiffness: 300, damping: 28, mass: 0.7 });
    const height = useSpring(rawH, { stiffness: 300, damping: 28, mass: 0.7 });
    const scaleX = useSpring(rawSX, { stiffness: 260, damping: 18 });
    const scaleY = useSpring(rawSY, { stiffness: 260, damping: 18 });

    const snapTo = useCallback(
        (id: string, stretch = true) => {
            const track = trackRef.current;
            const el = btnRefs.current[id];
            if (!track || !el) return;
            const tRect = track.getBoundingClientRect();
            const eRect = el.getBoundingClientRect();
            const nextX = eRect.left - tRect.left;
            const nextY = eRect.top - tRect.top;

            if (stretch && !reduce) {
                const dist = isVertical ? Math.abs(nextY - rawY.get()) : Math.abs(nextX - rawX.get());
                if (dist > 10) {
                    if (isVertical) {
                        rawSY.set(1.1);
                        rawSX.set(0.95);
                    } else {
                        rawSX.set(1.14);
                        rawSY.set(0.88);
                    }
                    window.setTimeout(() => {
                        rawSX.set(1);
                        rawSY.set(1);
                    }, 170);
                }
            }

            rawX.set(nextX);
            rawY.set(nextY);
            rawW.set(eRect.width);
            rawH.set(eRect.height);
        },
        [isVertical, rawH, rawSX, rawSY, rawW, rawX, rawY, reduce],
    );

    useEffect(() => {
        if (!dragging) snapTo(activeId, true);
    }, [activeId, dragging, snapTo]);

    useEffect(() => {
        const onResize = () => snapTo(activeId, false);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, [activeId, snapTo]);

    const findClosest = (clientX: number, clientY: number) => {
        let bestId = activeId;
        let bestDist = Infinity;
        for (const item of items) {
            const el = btnRefs.current[item.id];
            if (!el) continue;
            const r = el.getBoundingClientRect();
            const d = isVertical
                ? Math.abs(clientY - (r.top + r.height / 2))
                : Math.abs(clientX - (r.left + r.width / 2));
            if (d < bestDist) {
                bestDist = d;
                bestId = item.id;
            }
        }
        return bestId;
    };

    const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        trackRef.current?.setPointerCapture(e.pointerId);
        setDragging(true);
        if (!reduce) {
            if (isVertical) {
                rawSY.set(1.06);
                rawSX.set(0.97);
            } else {
                rawSX.set(1.1);
                rawSY.set(0.9);
            }
        }
    };

    const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (!dragging || !trackRef.current) return;
        const tRect = trackRef.current.getBoundingClientRect();
        if (isVertical) {
            const curH = rawH.get();
            const nextY = Math.max(0, Math.min(tRect.height - curH, e.clientY - tRect.top - curH / 2));
            rawY.set(nextY);
        } else {
            const curW = rawW.get();
            const nextX = Math.max(0, Math.min(tRect.width - curW, e.clientX - tRect.left - curW / 2));
            rawX.set(nextX);
        }

        const closest = findClosest(e.clientX, e.clientY);
        if (closest !== activeId) {
            onChange(closest);
            const el = btnRefs.current[closest];
            if (el) {
                const r = el.getBoundingClientRect();
                rawW.set(r.width);
                rawH.set(r.height);
            }
        }
    };

    const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (!dragging) return;
        trackRef.current?.releasePointerCapture(e.pointerId);
        setDragging(false);
        rawSX.set(1);
        rawSY.set(1);
        const closest = findClosest(e.clientX, e.clientY);
        onChange(closest);
        snapTo(closest, true);
    };

    return (
        <div
            ref={trackRef}
            role="tablist"
            aria-label={ariaLabel}
            aria-orientation={orientation}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className={`relative select-none ${isVertical ? "touch-none" : "touch-pan-y"} ${dragging ? "cursor-grabbing" : "cursor-grab"} ${className}`}
        >
            {/* Shared draggable liquid glass droplet */}
            <motion.span
                aria-hidden
                style={{
                    x,
                    y,
                    width,
                    height,
                    scaleX,
                    scaleY,
                }}
                className={`pointer-events-none absolute left-0 top-0 z-0 border border-white/65 bg-linear-to-b from-white/88 via-white/58 to-blue-50/48 shadow-[0_3px_14px_-3px_rgba(15,23,42,0.16),inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-2px_4px_rgba(27,95,209,0.10)] dark:border-white/24 dark:from-white/22 dark:via-white/12 dark:to-blue-400/12 dark:shadow-[0_6px_18px_-4px_rgba(0,0,0,0.48),inset_0_1px_1px_rgba(255,255,255,0.32)] ${dropletClassName}`}
            />

            {items.map((item) => {
                const active = item.id === activeId;
                return (
                    <button
                        key={item.id}
                        ref={(el) => {
                            btnRefs.current[item.id] = el;
                        }}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                            if (dragging) return;
                            onChange(item.id);
                        }}
                        className={`relative z-10 transition-colors duration-150 ${
                            active
                                ? "text-slate-900 dark:text-white"
                                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                        } ${itemClassName}`}
                    >
                        {item.content}
                    </button>
                );
            })}
        </div>
    );
}
