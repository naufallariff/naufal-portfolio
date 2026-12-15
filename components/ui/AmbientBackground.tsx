"use client";

import { useEffect, useRef, useState } from "react";

/**
 * ShelfUI staggered halftone dot-matrix canvas with subtle pointer-tracked ambient glow.
 * Pauses animation automatically when the tab is hidden.
 */
export function AmbientBackground() {
    const bgRef = useRef<HTMLDivElement>(null);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        const onVisibility = () => setPaused(document.hidden);
        onVisibility();
        document.addEventListener("visibilitychange", onVisibility);

        let raf = 0;
        const onPointerMove = (e: PointerEvent) => {
            if (e.pointerType !== "mouse" || raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                const el = bgRef.current;
                if (!el) return;
                el.style.setProperty("--mx", `${(e.clientX / window.innerWidth) * 100}%`);
                el.style.setProperty("--my", `${(e.clientY / window.innerHeight) * 100}%`);
            });
        };

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        return () => {
            document.removeEventListener("visibilitychange", onVisibility);
            window.removeEventListener("pointermove", onPointerMove);
            cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <>
            <div ref={bgRef} aria-hidden data-paused={paused} className="shelfui-dot-bg" />
            {/* Subtle optical film grain so translucent Liquid Glass feels tactile instead of plastic */}
            <div
                aria-hidden
                className="pointer-events-none fixed inset-0 z-0 opacity-[0.032] dark:opacity-[0.04]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                }}
            />
        </>
    );
}
