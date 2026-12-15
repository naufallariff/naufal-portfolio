"use client";

import { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Moon, Sun, Globe, Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";

const NAV_ITEMS = [
    { id: "journey", href: "#journey" },
    { id: "gallery", href: "#gallery" },
    { id: "stack", href: "#stack" },
    { id: "certs", href: "#certifications" },
    { id: "contact", href: "#contact" },
] as const;

const ICON_BTN =
    "liquid-press relative flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10";

const SPRING_PILL = { type: "spring" as const, duration: 0.4, bounce: 0 };

export function NavBar() {
    const { resolvedTheme, setTheme } = useTheme();
    const pathname = usePathname();
    const router = useRouter();
    const t = useTranslations("Navigation");
    const reduce = useReducedMotion();

    const mounted = useSyncExternalStore(
        () => () => {},
        () => true,
        () => false,
    );
    const [isOpen, setIsOpen] = useState(false);
    const [activeId, setActiveId] = useState<string>("journey");

    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

    // Track active section smoothly via IntersectionObserver
    useEffect(() => {
        const ids = ["home", "journey", "gallery", "stack", "certifications", "contact"];
        const elements = ids
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => Boolean(el));
        if (!elements.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                if (!visible.length) return;
                const id = visible[0].target.id;
                if (id === "certifications") setActiveId("certs");
                else if (id === "home") setActiveId("");
                else setActiveId(id);
            },
            { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] },
        );

        for (const el of elements) observer.observe(el);
        return () => observer.disconnect();
    }, []);

    // Escape closes mobile drawer
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [isOpen]);

    // Suppress CSS transitions during theme switch so colors never smear
    const toggleTheme = useCallback(() => {
        const root = document.documentElement;
        root.classList.add("theme-switching");
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
        void root.offsetHeight;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                root.classList.remove("theme-switching");
            });
        });
    }, [resolvedTheme, setTheme]);

    const currentLocale = pathname?.startsWith("/id") ? "id" : "en";
    const nextLocale = currentLocale === "id" ? "en" : "id";

    const switchLanguage = () => {
        const target = pathname ? pathname.replace(/^\/(en|id)/, `/${nextLocale}`) : `/${nextLocale}`;
        router.push(target);
        setIsOpen(false);
    };

    const isDark = mounted && resolvedTheme === "dark";

    return (
        <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4 pt-4 md:pt-5">
            {/* Optical scroll progress hairline */}
            <motion.div
                aria-hidden
                style={{ scaleX: progress }}
                className="fixed inset-x-0 top-0 h-[2px] origin-left bg-linear-to-r from-apple-electric via-apple-azure to-apple-amber opacity-85"
            />

            <nav
                aria-label="Primary"
                className="liquid-pill pointer-events-auto relative flex w-full max-w-4xl items-center justify-between gap-2 rounded-full p-1.5 pl-3.5"
            >
                <a
                    href="#home"
                    onClick={() => setIsOpen(false)}
                    className="liquid-press flex items-center gap-2.5 rounded-full py-1 pr-2 text-slate-900 dark:text-white"
                    aria-label={t("home")}
                >
                    <BrandMark className="h-6 w-6 text-slate-900 dark:text-white" />
                    <span className="hidden text-sm font-semibold tracking-[-0.02em] sm:inline">
                        Naufal Arif
                    </span>
                </a>

                {/* Desktop navigation with sliding liquid active pill */}
                <div className="hidden items-center gap-0.5 md:flex">
                    {NAV_ITEMS.map((item) => {
                        const active = activeId === item.id;
                        return (
                            <a
                                key={item.id}
                                href={item.href}
                                className={`liquid-press relative rounded-full px-3.5 py-1.5 text-xs font-medium ${
                                    active
                                        ? "text-slate-900 dark:text-white"
                                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                                }`}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="nav-active-pill"
                                        transition={reduce ? { duration: 0 } : SPRING_PILL}
                                        className="absolute inset-0 -z-10 rounded-full bg-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:bg-white/[0.12] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                                    />
                                )}
                                {t(item.id)}
                            </a>
                        );
                    })}
                </div>

                {/* Controls */}
                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        onClick={switchLanguage}
                        aria-label={t("switchLang")}
                        className="liquid-press inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-slate-700 hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10"
                    >
                        <Globe className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span className="uppercase">{currentLocale}</span>
                    </button>

                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={t("toggleTheme")}
                        className={ICON_BTN}
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={isDark ? "sun" : "moon"}
                                initial={reduce ? false : { opacity: 0, scale: 0.25, filter: "blur(4px)" }}
                                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.25, filter: "blur(4px)" }}
                                transition={{ type: "spring", duration: 0.3, bounce: 0 }}
                                className="flex items-center justify-center"
                            >
                                {isDark ? (
                                    <Sun className="h-4 w-4" strokeWidth={1.75} />
                                ) : (
                                    <Moon className="h-4 w-4" strokeWidth={1.75} />
                                )}
                            </motion.span>
                        </AnimatePresence>
                    </button>

                    <button
                        type="button"
                        onClick={() => setIsOpen((v) => !v)}
                        aria-expanded={isOpen}
                        aria-label={t("menu")}
                        className={`${ICON_BTN} md:hidden`}
                    >
                        {isOpen ? (
                            <X className="h-4 w-4" strokeWidth={1.75} />
                        ) : (
                            <Menu className="h-4 w-4" strokeWidth={1.75} />
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile liquid glass drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={reduce ? false : { opacity: 0, y: -8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.97 }}
                        transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                        className="liquid-glass pointer-events-auto mt-2.5 w-full max-w-sm origin-top overflow-y-auto overscroll-contain rounded-3xl p-2 md:hidden"
                    >
                        <ul className="relative z-10 flex flex-col gap-0.5">
                            {NAV_ITEMS.map((item) => {
                                const active = activeId === item.id;
                                return (
                                    <li key={item.id}>
                                        <a
                                            href={item.href}
                                            onClick={() => setIsOpen(false)}
                                            className={`liquid-press flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium ${
                                                active
                                                    ? "bg-black/[0.06] text-slate-900 dark:bg-white/[0.1] dark:text-white"
                                                    : "text-slate-700 hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/5"
                                            }`}
                                        >
                                            <span>{t(item.id)}</span>
                                            {active && (
                                                <span className="h-1.5 w-1.5 rounded-full bg-apple-electric dark:bg-apple-azure" />
                                            )}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
