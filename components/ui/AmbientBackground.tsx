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

    return <div ref={bgRef} aria-hidden data-paused={paused} className="shelfui-dot-bg" />;
}
