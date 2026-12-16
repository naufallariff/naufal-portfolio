"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Briefcase, FolderKanban, Layers, Mail } from "lucide-react";

const DOCK_ITEMS = [
    { id: "journey", icon: Briefcase, href: "#journey", labelKey: "journey" },
    { id: "gallery", icon: FolderKanban, href: "#gallery", labelKey: "gallery" },
    { id: "stack", icon: Layers, href: "#stack", labelKey: "stack" },
    { id: "contact", icon: Mail, href: "#contact", labelKey: "contact" },
] as const;

/**
 * Mobile one-hand thumb-zone dock (< md only).
 * Sits inside the natural thumb arc with >= 44px touch targets and safe-area inset support.
 */
export function MobileDock() {
    const t = useTranslations("Navigation");
    const reduce = useReducedMotion();
    const [activeId, setActiveId] = useState<string>("journey");

    useEffect(() => {
        const ids = DOCK_ITEMS.map((item) => item.id);
        const elements = ids
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => Boolean(el));
        if (!elements.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                if (visible.length) setActiveId(visible[0].target.id);
            },
            { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] },
        );

        for (const el of elements) observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <nav
            aria-label="Quick mobile navigation"
            className="pointer-events-none fixed inset-x-0 bottom-[max(0.875rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4 md:hidden"
        >
            <div className="liquid-pill pointer-events-auto grid w-full max-w-[340px] grid-cols-4 gap-1 rounded-full p-1.5">
                {DOCK_ITEMS.map(({ id, icon: Icon, href, labelKey }) => {
                    const active = activeId === id;
                    return (
                        <a
                            key={id}
                            href={href}
                            onClick={() => setActiveId(id)}
                            aria-current={active ? "location" : undefined}
                            className={`liquid-press relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1.5 text-[10px] font-medium ${
                                active
                                    ? "text-slate-900 dark:text-white"
                                    : "text-slate-500 dark:text-slate-400"
                            }`}
                        >
                            {active && (
                                <motion.span
                                    layoutId="mobile-dock-pill"
                                    transition={
                                        reduce
                                            ? { duration: 0 }
                                            : { type: "spring", stiffness: 320, damping: 28 }
                                    }
                                    className="absolute inset-0 z-0 rounded-full border border-white/60 bg-white/75 shadow-sm dark:border-white/20 dark:bg-white/15"
                                />
                            )}
                            <Icon className="relative z-10 h-4 w-4" strokeWidth={active ? 2 : 1.75} />
                            <span className="relative z-10 truncate">{t(labelKey)}</span>
                        </a>
                    );
                })}
            </div>
        </nav>
    );
}
