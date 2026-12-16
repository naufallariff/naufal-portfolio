"use client";

import { useRef, useState, useEffect, type PointerEvent } from "react";
import {
    AnimatePresence,
    motion,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronDown, Download, FileText } from "lucide-react";
import { Magnetic } from "../ui/MagneticButton";

const ENTER_EASE = [0.22, 1, 0.36, 1] as const;
const SHELFUI_URL = "https://shelfui.pages.dev";
const CV_OPTIONS = [
    { key: "cvWeb", href: "/docs/naufal-arif-web-cv.pdf", size: "194 KB" },
    { key: "cvData", href: "/docs/naufal-arif-data-qa-cv.pdf", size: "194 KB" },
] as const;

export function Hero() {
    const t = useTranslations("Hero");
    const reduce = useReducedMotion();
    const sectionRef = useRef<HTMLElement>(null);
    const cvMenuRef = useRef<HTMLDivElement>(null);
    const [cvOpen, setCvOpen] = useState(false);

    useEffect(() => {
        if (!cvOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setCvOpen(false);
        };
        const onClick = (e: MouseEvent) => {
            if (cvMenuRef.current && !cvMenuRef.current.contains(e.target as Node)) {
                setCvOpen(false);
            }
        };
        window.addEventListener("keydown", onKey);
        window.addEventListener("mousedown", onClick);
        return () => {
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("mousedown", onClick);
        };
    }, [cvOpen]);

    // Smooth pointer-tracked 2.5D parallax
    const px = useMotionValue(0);
    const py = useMotionValue(0);
    const sx = useSpring(px, { stiffness: 120, damping: 24, mass: 0.7 });
    const sy = useSpring(py, { stiffness: 120, damping: 24, mass: 0.7 });

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });

    // Multi-plane depth layers
    const auraX = useTransform(sx, [-1, 1], [28, -28]);
    const auraY = useTransform(sy, [-1, 1], [18, -18]);
    const auraScroll = useTransform(scrollYProgress, [0, 1], [0, 64]);

    const subjectX = useTransform(sx, [-1, 1], [-18, 18]);
    const subjectY = useTransform(sy, [-1, 1], [-10, 10]);
    const subjectScroll = useTransform(scrollYProgress, [0, 1], [0, 72]);
    const subjectScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
    const subjectRotateY = useTransform(sx, [-1, 1], [-3, 3]);

    const copyX = useTransform(sx, [-1, 1], [-8, 8]);
    const copyScroll = useTransform(scrollYProgress, [0, 1], [0, -48]);
    const heroFade = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

    const onPointerMove = (e: PointerEvent<HTMLElement>) => {
        if (e.pointerType !== "mouse" || reduce || !sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        px.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
        py.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const onPointerLeave = () => {
        px.set(0);
        py.set(0);
    };

    const nameWords = t("name").split(" ");
    const enter = (delay: number) => ({
        initial: reduce ? false : { opacity: 0, y: 14, filter: "blur(4px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        transition: reduce
            ? { duration: 0 }
            : { type: "spring" as const, stiffness: 190, damping: 24, mass: 0.7, delay },
    });

    return (
        <section
            ref={sectionRef}
            id="home"
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            className="relative flex min-h-[84svh] w-full items-center justify-center overflow-x-clip px-4 pb-8 pt-24 sm:px-6 md:px-8 md:pb-10 md:pt-28"
        >
            {/* Layer 0: Subtle accent aura over ShelfUI dot-matrix canvas */}
            <motion.div
                aria-hidden
                style={reduce ? undefined : { x: auraX, y: auraScroll }}
                className="pointer-events-none absolute inset-0 -z-10"
            >
                <motion.div
                    style={reduce ? undefined : { y: auraY }}
                    className="absolute right-[8%] top-[14%] h-[42vw] max-h-[520px] w-[42vw] max-w-[520px] rounded-full opacity-75"
                >
                    <div
                        className="h-full w-full rounded-full"
                        style={{
                            background:
                                "radial-gradient(circle at 48% 50%, color-mix(in srgb, var(--accent) 16%, transparent) 0%, color-mix(in srgb, var(--emerald) 8%, transparent) 46%, transparent 72%)",
                        }}
                    />
                </motion.div>
            </motion.div>

            <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
                {/* Text column first on mobile so headline and CTAs appear immediately above the fold */}
                <motion.div
                    style={reduce ? undefined : { x: copyX, y: copyScroll, opacity: heroFade }}
                    className="relative z-20 order-1 flex flex-col items-start lg:col-span-6"
                >
                    {/* Understated founder link */}
                    <motion.a
                        {...enter(0)}
                        href={SHELFUI_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mb-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-500 transition-colors hover:text-apple-electric md:text-sm dark:text-slate-400 dark:hover:text-apple-azure"
                    >
                        <span>{t("founderLine")}</span>
                        <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            strokeWidth={2}
                        />
                    </motion.a>

                    {/* Staggered masked kinetic display headline */}
                    <h1 className="text-[clamp(2.75rem,5.8vw,4.95rem)] font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-900 dark:text-white">
                        {nameWords.map((word, idx) => (
                            <span key={`${word}-${idx}`} className="inline-block overflow-hidden pr-[0.22em] align-bottom">
                                <motion.span
                                    initial={reduce ? false : { y: "108%", opacity: 0 }}
                                    animate={{ y: "0%", opacity: 1 }}
                                    transition={
                                        reduce
                                            ? { duration: 0 }
                                            : {
                                                  type: "spring",
                                                  stiffness: 185,
                                                  damping: 24,
                                                  mass: 0.72,
                                                  delay: 0.06 + idx * 0.07,
                                              }
                                    }
                                    className="inline-block"
                                >
                                    {word}
                                </motion.span>
                            </span>
                        ))}
                    </h1>

                    <motion.p
                        {...enter(0.16)}
                        className="mt-4 text-base font-semibold tracking-[-0.01em] text-apple-electric md:text-xl dark:text-apple-azure"
                    >
                        {t("role")}
                    </motion.p>

                    <motion.p
                        {...enter(0.22)}
                        className="mt-5 max-w-lg text-sm leading-relaxed text-slate-600 md:text-base dark:text-slate-300"
                    >
                        {t("about")}
                    </motion.p>

                    <motion.div {...enter(0.3)} className="mt-9 flex flex-wrap items-center gap-3">
                        <Magnetic>
                            <a
                                href="#contact"
                                className="liquid-press group inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(15,23,42,0.5)] hover:opacity-92 md:text-base dark:bg-white dark:text-slate-900 dark:shadow-[0_12px_32px_-10px_rgba(255,255,255,0.24)]"
                            >
                                <span>{t("btnExplore")}</span>
                                <ArrowRight
                                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                                    strokeWidth={2}
                                />
                            </a>
                        </Magnetic>

                        <div ref={cvMenuRef} className="relative">
                            <button
                                type="button"
                                onClick={() => setCvOpen((v) => !v)}
                                aria-expanded={cvOpen}
                                aria-haspopup="menu"
                                className="liquid-pill liquid-press inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-slate-700 hover:text-slate-900 md:text-base dark:text-slate-200 dark:hover:text-white"
                            >
                                <Download className="h-4 w-4 text-slate-500 dark:text-slate-400" strokeWidth={1.75} />
                                <span>{t("btnDownload")}</span>
                                <ChevronDown
                                    className={`h-4 w-4 text-slate-500 transition-transform duration-150 dark:text-slate-400 ${cvOpen ? "rotate-180" : ""}`}
                                    strokeWidth={1.75}
                                />
                            </button>

                            {/* Separate absolute wrapper so .liquid-glass relative never pushes the trigger button up */}
                            <AnimatePresence>
                                {cvOpen && (
                                    <motion.div
                                        role="menu"
                                        initial={reduce ? false : { opacity: 0, y: 6, scale: 0.97 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.97 }}
                                        transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                                        className="absolute left-0 top-full z-40 mt-2.5 w-64 max-w-[calc(100vw-2rem)] origin-top-left sm:left-0"
                                    >
                                        <div className="liquid-glass rounded-2xl p-1.5">
                                            {CV_OPTIONS.map((item) => (
                                                <a
                                                    key={item.key}
                                                    role="menuitem"
                                                    href={item.href}
                                                    download
                                                    onClick={() => setCvOpen(false)}
                                                    className="liquid-press relative z-10 flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-black/5 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
                                                >
                                                    <span className="flex items-center gap-2.5">
                                                        <FileText className="h-4 w-4 text-apple-electric dark:text-apple-azure" strokeWidth={1.75} />
                                                        <span>{t(item.key)}</span>
                                                    </span>
                                                    <span className="text-[11px] font-medium tabular-nums text-slate-500 dark:text-slate-400">
                                                        {item.size}
                                                    </span>
                                                </a>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Seamless feathered 2.5D portrait cutout */}
                <div className="relative order-2 flex items-end justify-center lg:col-span-6">
                    <motion.div
                        initial={reduce ? false : { opacity: 0, scale: 0.96, y: 18 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={reduce ? { duration: 0 } : { duration: 0.55, ease: ENTER_EASE }}
                        style={
                            reduce
                                ? undefined
                                : {
                                      x: subjectX,
                                      y: subjectScroll,
                                      scale: subjectScale,
                                      rotateY: subjectRotateY,
                                      opacity: heroFade,
                                      transformPerspective: 1100,
                                  }
                        }
                        className="relative z-10 w-full max-w-[290px] sm:max-w-[380px] lg:max-w-[540px]"
                    >
                        <motion.div
                            style={reduce ? undefined : { y: subjectY }}
                            className="relative aspect-square w-full"
                        >
                            <Image
                                src="/images/profile/naufal-portrait-v2.webp"
                                alt={t("name")}
                                fill
                                priority
                                unoptimized
                                sizes="(min-width: 1024px) 540px, (min-width: 640px) 440px, 380px"
                                className="select-none object-contain object-bottom contrast-[1.06] saturate-[1.06]"
                                draggable={false}
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
