"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Optical Topographic / LiDAR Contour Field (Option A).
 * Distinct from ShelfUI's dot-matrix grid: subtle flowing iso-contour lines
 * paired with calm pointer-tracked illumination and optical film grain.
 * Pauses automatically when the tab is hidden.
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
            <div ref={bgRef} aria-hidden data-paused={paused} className="topo-contour-bg">
                {/* Pure GPU-composited flowing topographic SVG iso-contours */}
                <svg
                    className="topo-layer h-[120%] w-[120%] -translate-x-[10%] -translate-y-[10%] opacity-[0.075] dark:opacity-[0.095]"
                    viewBox="0 0 1440 900"
                    fill="none"
                    preserveAspectRatio="xMidYMid slice"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path d="M-80 120C140 60 320 190 560 140C800 90 980 20 1220 90C1340 125 1440 160 1520 140" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M-80 200C160 130 350 260 610 210C870 160 1040 80 1280 155C1380 185 1460 220 1520 205" stroke="currentColor" strokeWidth="1" />
                    <path d="M-80 290C190 210 390 345 660 285C930 225 1100 150 1340 230C1415 255 1475 280 1520 270" stroke="currentColor" strokeWidth="1.1" />
                    <path d="M-80 390C220 300 440 430 720 365C1000 300 1160 240 1400 315C1450 330 1490 350 1520 345" stroke="currentColor" strokeWidth="0.9" />
                    <path d="M-80 500C250 400 490 525 780 455C1070 385 1220 335 1450 410C1480 420 1505 430 1520 430" stroke="currentColor" strokeWidth="1.15" />
                    <path d="M-80 615C280 515 530 630 820 560C1110 490 1260 445 1480 525C1500 532 1512 538 1520 540" stroke="currentColor" strokeWidth="0.95" />
                    <path d="M-80 735C300 635 560 745 860 670C1160 595 1300 565 1520 650" stroke="currentColor" strokeWidth="1.1" />
                    <path d="M-80 845C310 760 590 855 900 785C1210 715 1350 700 1520 770" stroke="currentColor" strokeWidth="0.9" />

                    {/* Secondary elevation rings (subtle spatial LiDAR nod) */}
                    <ellipse cx="1110" cy="285" rx="220" ry="120" stroke="var(--accent)" strokeWidth="0.9" strokeOpacity="0.6" transform="rotate(-14 1110 285)" />
                    <ellipse cx="1110" cy="285" rx="155" ry="82" stroke="var(--accent)" strokeWidth="0.85" strokeOpacity="0.5" transform="rotate(-14 1110 285)" />
                    <ellipse cx="1110" cy="285" rx="92" ry="48" stroke="var(--emerald)" strokeWidth="0.8" strokeOpacity="0.55" transform="rotate(-14 1110 285)" />

                    <ellipse cx="290" cy="645" rx="240" ry="118" stroke="var(--accent)" strokeWidth="0.85" strokeOpacity="0.45" transform="rotate(11 290 645)" />
                    <ellipse cx="290" cy="645" rx="165" ry="78" stroke="var(--emerald)" strokeWidth="0.8" strokeOpacity="0.45" transform="rotate(11 290 645)" />
                    <ellipse cx="290" cy="645" rx="96" ry="44" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.5" transform="rotate(11 290 645)" />
                </svg>
            </div>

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
