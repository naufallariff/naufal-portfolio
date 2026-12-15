"use client";

import {
    useState,
    useEffect,
    useCallback,
    useRef,
    useSyncExternalStore,
    type PointerEvent as ReactPointerEvent,
} from "react";
import {
    motion,
    AnimatePresence,
    useScroll,
    useSpring,
    useMotionValue,
    useMotionValueEvent,
    useReducedMotion,
} from "framer-motion";
import { useTheme } from "next-themes";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Moon, Sun, Globe, Menu, X, ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";

const NAV_ITEMS = [
    { id: "journey", href: "#journey" },
    { id: "gallery", href: "#gallery" },
    { id: "stack", href: "#stack" },
    { id: "certs", href: "#certifications" },
    { id: "contact", href: "#contact" },
] as const;

const SHELFUI_URL = "https://shelfui.pages.dev";

const ICON_BTN =
    "liquid-press relative flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10";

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
    const [dragging, setDragging] = useState(false);
    const [hidden, setHidden] = useState(false);

    // Track geometry of desktop nav items for the draggable liquid water-droplet pill
    const trackRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
    // Prevents IntersectionObserver from yanking the droplet backward during smooth scroll
    const scrollLockUntilRef = useRef(0);

    const rawX = useMotionValue(0);
    const rawW = useMotionValue(76);
    const rawScaleX = useMotionValue(1);
    const rawScaleY = useMotionValue(1);

    const dropX = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.72 });
    const dropW = useSpring(rawW, { stiffness: 300, damping: 26, mass: 0.72 });
    const dropScaleX = useSpring(rawScaleX, { stiffness: 260, damping: 18 });
    const dropScaleY = useSpring(rawScaleY, { stiffness: 260, damping: 18 });

    const { scrollY, scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });
    const lastScrollRef = useRef(0);

    // Smart hide/show navbar: hides softly on scroll down, springs back on scroll up
    useMotionValueEvent(scrollY, "change", (latest) => {
        if (isOpen || dragging || performance.now() < scrollLockUntilRef.current) {
            setHidden(false);
            lastScrollRef.current = latest;
            return;
        }
        const delta = latest - lastScrollRef.current;
        if (latest < 110 || delta < -8) setHidden(false);
        else if (delta > 10 && latest > 160) setHidden(true);
        lastScrollRef.current = latest;
    });

    const snapDropletTo = useCallback(
        (id: string, stretch = true) => {
            const track = trackRef.current;
            const el = itemRefs.current[id];
            if (!track || !el) return;
            const tRect = track.getBoundingClientRect();
            const eRect = el.getBoundingClientRect();
            const targetX = eRect.left - tRect.left;
            const targetW = eRect.width;

            if (stretch && !reduce) {
                const dist = Math.abs(targetX - rawX.get());
                if (dist > 12) {
                    // Elastic water-droplet stretch during travel
                    rawScaleX.set(1.16);
                    rawScaleY.set(0.86);
                    window.setTimeout(() => {
                        rawScaleX.set(1);
                        rawScaleY.set(1);
                    }, 180);
                }
            }
            rawX.set(targetX);
            rawW.set(targetW);
        },
        [rawScaleX, rawScaleY, rawW, rawX, reduce],
    );

    // Sync droplet whenever activeId changes or window resizes
    useEffect(() => {
        if (!dragging) snapDropletTo(activeId, true);
    }, [activeId, dragging, snapDropletTo]);

    useEffect(() => {
        const onResize = () => snapDropletTo(activeId, false);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, [activeId, snapDropletTo]);

    // Track active section smoothly via IntersectionObserver
    useEffect(() => {
        const ids = ["home", "journey", "gallery", "stack", "certifications", "contact"];
        const elements = ids
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => Boolean(el));
        if (!elements.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (dragging || performance.now() < scrollLockUntilRef.current) return;
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                if (!visible.length) return;
                const id = visible[0].target.id;
                if (id === "certifications") setActiveId("certs");
                else if (id === "home") setActiveId("journey");
                else setActiveId(id);
            },
            { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] },
        );

        for (const el of elements) observer.observe(el);
        return () => observer.disconnect();
    }, [dragging]);

    // Pointer-drag liquid droplet across the nav capsule
    const findClosestItem = (clientX: number) => {
        let bestId: string = activeId;
        let bestDist = Infinity;
        for (const item of NAV_ITEMS) {
            const el = itemRefs.current[item.id];
            if (!el) continue;
            const r = el.getBoundingClientRect();
            const center = r.left + r.width / 2;
            const d = Math.abs(clientX - center);
            if (d < bestDist) {
                bestDist = d;
                bestId = item.id;
            }
        }
        return bestId;
    };

    const onTrackPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        const track = trackRef.current;
        if (!track) return;
        track.setPointerCapture(e.pointerId);
        setDragging(true);
        if (!reduce) {
            rawScaleX.set(1.14);
            rawScaleY.set(0.88);
        }
    };

    const onTrackPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (!dragging || !trackRef.current) return;
        const tRect = trackRef.current.getBoundingClientRect();
        const currentW = rawW.get();
        const clampedX = Math.max(0, Math.min(tRect.width - currentW, e.clientX - tRect.left - currentW / 2));
        rawX.set(clampedX);

        const closest = findClosestItem(e.clientX);
        if (closest !== activeId) {
            setActiveId(closest);
            const el = itemRefs.current[closest];
            if (el) rawW.set(el.getBoundingClientRect().width);
        }
    };

    const onTrackPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (!dragging) return;
        trackRef.current?.releasePointerCapture(e.pointerId);
        setDragging(false);
        rawScaleX.set(1);
        rawScaleY.set(1);

        const closest = findClosestItem(e.clientX);
        // Lock observer immediately BEFORE smooth scroll starts so the droplet stays magnetically on target
        scrollLockUntilRef.current = performance.now() + 950;
        setActiveId(closest);
        snapDropletTo(closest, true);

        const target = NAV_ITEMS.find((item) => item.id === closest);
        if (target) {
            const el = document.querySelector(target.href);
            el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        }
    };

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

            <motion.nav
                aria-label="Primary"
                animate={reduce ? undefined : { y: hidden ? -110 : 0, opacity: hidden ? 0.8 : 1 }}
                transition={{ type: "spring", stiffness: 280, damping: 30, mass: 0.75 }}
                className="liquid-pill pointer-events-auto relative flex w-full max-w-5xl items-center justify-between gap-2 rounded-full p-1.5 pl-2.5"
            >
                <a
                    href="#home"
                    onClick={() => setIsOpen(false)}
                    className="liquid-press flex items-center gap-2 rounded-full py-1 pr-2 text-slate-900 dark:text-white"
                    aria-label={t("home")}
                >
                    <BrandMark className="h-7 w-7 text-slate-900 dark:text-white" />
                    <span className="hidden text-sm font-semibold tracking-[-0.02em] sm:inline">
                        Naufal Arif
                    </span>
                </a>

                {/* Draggable liquid-water droplet navigation track */}
                <div
                    ref={trackRef}
                    onPointerDown={onTrackPointerDown}
                    onPointerMove={onTrackPointerMove}
                    onPointerUp={onTrackPointerUp}
                    onPointerCancel={onTrackPointerUp}
                    className={`relative hidden touch-none select-none items-center gap-0.5 rounded-full p-0.5 md:flex ${
                        dragging ? "cursor-grabbing" : "cursor-grab"
                    }`}
                >
                    {/* Liquid glass droplet */}
                    <motion.span
                        aria-hidden
                        style={{
                            x: dropX,
                            width: dropW,
                            scaleX: dropScaleX,
                            scaleY: dropScaleY,
                        }}
                        className="pointer-events-none absolute bottom-0.5 left-0 top-0.5 rounded-full border border-white/60 bg-linear-to-b from-white/85 via-white/55 to-blue-50/45 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.16),inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-2px_4px_rgba(59,130,246,0.12)] dark:border-white/25 dark:from-white/22 dark:via-white/12 dark:to-blue-400/12 dark:shadow-[0_4px_14px_-2px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.35),inset_0_-2px_4px_rgba(96,165,250,0.18)]"
                    />

                    {NAV_ITEMS.map((item) => {
                        const active = activeId === item.id;
                        return (
                            <a
                                key={item.id}
                                ref={(el) => {
                                    itemRefs.current[item.id] = el;
                                }}
                                href={item.href}
                                draggable={false}
                                onClick={(e) => {
                                    if (dragging) {
                                        e.preventDefault();
                                        return;
                                    }
                                    scrollLockUntilRef.current = performance.now() + 950;
                                    setActiveId(item.id);
                                    snapDropletTo(item.id, true);
                                }}
                                className={`relative z-10 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                                    active
                                        ? "text-slate-900 dark:text-white"
                                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                                }`}
                            >
                                {t(item.id)}
                            </a>
                        );
                    })}
                </div>

                {/* Controls + flagship ShelfUI link */}
                <div className="flex items-center gap-1">
                    <a
                        href={SHELFUI_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="liquid-press hidden items-center gap-1 rounded-full border border-apple-electric/25 bg-apple-electric/10 px-3 py-1.5 text-xs font-semibold text-apple-electric hover:bg-apple-electric/16 sm:inline-flex dark:border-apple-azure/25 dark:bg-apple-azure/12 dark:text-apple-azure"
                    >
                        <span>ShelfUI</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </a>

                    <button
                        type="button"
                        onClick={switchLanguage}
                        aria-label={t("switchLang")}
                        className="liquid-press inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-slate-700 hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10"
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
            </motion.nav>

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
                            <li>
                                <a
                                    href={SHELFUI_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setIsOpen(false)}
                                    className="liquid-press mt-1 flex items-center justify-between rounded-2xl bg-apple-electric/10 px-4 py-3 text-sm font-semibold text-apple-electric dark:bg-apple-azure/12 dark:text-apple-azure"
                                >
                                    <span>ShelfUI</span>
                                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                                </a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
