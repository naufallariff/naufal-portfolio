"use client";

import { useEffect, useState } from "react";

/**
 * Pure GPU-composited liquid caustic backdrop.
 * Uses CSS transform3d radial fields instead of SVG mask stroke-dasharray loops,
 * and pauses automatically when the browser tab is hidden.
 */
export function AmbientBackground() {
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        const onVisibility = () => setPaused(document.hidden);
        onVisibility();
        document.addEventListener("visibilitychange", onVisibility);
        return () => document.removeEventListener("visibilitychange", onVisibility);
    }, []);

    return (
        <div
            aria-hidden
            data-paused={paused}
            className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
            {/* Primary azure caustic field */}
            <div
                className="caustic-blob caustic-a absolute -left-[12%] -top-[18%] h-[58vmax] w-[58vmax] rounded-full opacity-90"
                style={{
                    background:
                        "radial-gradient(circle at center, var(--caustic-blue) 0%, transparent 66%)",
                }}
            />

            {/* Warm amber caustic field — harmonizes directly with the portrait rim light */}
            <div
                className="caustic-blob caustic-b absolute -right-[14%] top-[8%] h-[52vmax] w-[52vmax] rounded-full opacity-90"
                style={{
                    background:
                        "radial-gradient(circle at center, var(--caustic-amber) 0%, transparent 66%)",
                }}
            />

            {/* Deep indigo/teal lower caustic */}
            <div
                className="caustic-blob caustic-c absolute -bottom-[24%] left-[22%] h-[54vmax] w-[54vmax] rounded-full opacity-85"
                style={{
                    background:
                        "radial-gradient(circle at center, var(--caustic-indigo) 0%, var(--caustic-teal) 36%, transparent 68%)",
                }}
            />

            {/* Subtle optical grain veil for realistic frosted glass depth */}
            <div
                className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
                style={{
                    backgroundImage:
                        "radial-gradient(rgba(148,163,184,0.8) 0.65px, transparent 0.65px)",
                    backgroundSize: "18px 18px",
                }}
            />
        </div>
    );
}
