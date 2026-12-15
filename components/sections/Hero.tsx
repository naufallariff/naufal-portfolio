"use client";

import { useRef, type PointerEvent } from "react";
import {
    motion,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { ArrowRight, Download, Sparkles } from "lucide-react";

const ENTER_EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
    const t = useTranslations("Hero");
    const reduce = useReducedMotion();
    const sectionRef = useRef<HTMLElement>(null);

    // Normalized pointer position (-1..1) for smooth 2.5D parallax
    const px = useMotionValue(0);
    const py = useMotionValue(0);
    const sx = useSpring(px, { stiffness: 120, damping: 24, mass: 0.7 });
    const sy = useSpring(py, { stiffness: 120, damping: 24, mass: 0.7 });

    // Scroll-linked depth parallax across the hero
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });

    // Multi-plane 2.5D layer transforms
    const bgOrbX = useTransform(sx, [-1, 1], [32, -32]);
    const bgOrbY = useTransform(sy, [-1, 1], [22, -22]);
    const bgOrbScroll = useTransform(scrollYProgress, [0, 1], [0, 80]);

    const wordX = useTransform(sx, [-1, 1], [24, -24]);
    const wordY = useTransform(sy, [-1, 1], [14, -14]);
    const wordScroll = useTransform(scrollYProgress, [0, 1], [0, 110]);

    const subjectX = useTransform(sx, [-1, 1], [-18, 18]);
    const subjectY = useTransform(sy, [-1, 1], [-12, 12]);
    const subjectScroll = useTransform(scrollYProgress, [0, 1], [0, 56]);
    const subjectRotateY = useTransform(sx, [-1, 1], [-3.5, 3.5]);

    const copyX = useTransform(sx, [-1, 1], [-10, 10]);
    const copyY = useTransform(sy, [-1, 1], [-6, 6]);
    const copyScroll = useTransform(scrollYProgress, [0, 1], [0, -28]);

    const chipAX = useTransform(sx, [-1, 1], [-30, 30]);
    const chipAY = useTransform(sy, [-1, 1], [-20, 20]);
    const chipBX = useTransform(sx, [-1, 1], [22, -22]);
    const chipBY = useTransform(sy, [-1, 1], [-24, 24]);

    const onPointerMove = (e: PointerEvent<HTMLElement>) => {
        if (e.pointerType !== "mouse" || reduce || !sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        px.set(nx);
        py.set(ny);
    };

    const onPointerLeave = () => {
        px.set(0);
        py.set(0);
    };

    const enter = (delay: number) => ({
        initial: reduce ? false : { opacity: 0, y: 12, filter: "blur(4px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        transition: reduce ? { duration: 0 } : { duration: 0.38, delay, ease: ENTER_EASE },
    });

    return (
        <section
            ref={sectionRef}
            id="home"
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-6 pb-16 pt-28 md:px-8 md:pb-20 md:pt-32"
        >
            {/* Layer 0: Atmospheric dual-tone optical light behind the subject */}
            <motion.div
                aria-hidden
                style={reduce ? undefined : { x: bgOrbX, y: bgOrbScroll }}
                className="pointer-events-none absolute inset-0 -z-10"
            >
                <motion.div
                    style={reduce ? undefined : { y: bgOrbY }}
                    className="absolute right-[8%] top-[14%] h-[46vw] max-h-[560px] w-[46vw] max-w-[560px] rounded-full opacity-80"
                >
                    <div
                        className="h-full w-full rounded-full"
                        style={{
                            background:
                                "radial-gradient(circle at 42% 45%, rgba(245, 158, 11, 0.28) 0%, rgba(59, 130, 246, 0.16) 44%, transparent 72%)",
                        }}
                    />
                </motion.div>

                <div
                    className="absolute left-[4%] top-[24%] h-[38vw] max-h-[460px] w-[38vw] max-w-[460px] rounded-full opacity-70"
                    style={{
                        background:
                            "radial-gradient(circle at center, rgba(59, 130, 246, 0.22) 0%, transparent 68%)",
                    }}
                />
            </motion.div>

            {/* Layer 1: Monumental translucent typographic watermark (reverse depth) */}
            <motion.div
                aria-hidden
                style={reduce ? undefined : { x: wordX, y: wordScroll }}
                className="pointer-events-none absolute inset-x-0 top-[18%] -z-10 flex select-none justify-center overflow-hidden md:top-[16%]"
            >
                <motion.span
                    style={reduce ? undefined : { y: wordY }}
                    className="whitespace-nowrap text-[clamp(4.5rem,17vw,14rem)] font-extrabold leading-none tracking-[-0.06em] text-slate-900/[0.045] dark:text-white/[0.04]"
                >
                    NAUFAL ARIF
                </motion.span>
            </motion.div>

            {/* Main 2.5D editorial stage */}
            <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
                {/* Left / Text layer (slightly forward in 2.5D space) */}
                <motion.div
                    style={reduce ? undefined : { x: copyX, y: copyScroll }}
                    className="relative z-20 order-2 flex flex-col items-start lg:order-1 lg:col-span-6"
                >
                    <motion.div
                        style={reduce ? undefined : { y: copyY }}
                        className="flex flex-col items-start"
                    >
                        <motion.span
                            {...enter(0)}
                            className="liquid-pill mb-6 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                            </span>
                            <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                                {t("badge")}
                            </span>
                        </motion.span>

                        <motion.h1
                            {...enter(0.1)}
                            className="text-[clamp(2.65rem,5.8vw,4.9rem)] font-extrabold leading-[1.01] tracking-[-0.045em] text-slate-900 dark:text-white"
                        >
                            {t("name")}
                        </motion.h1>

                        <motion.p
                            {...enter(0.18)}
                            className="mt-4 text-base font-semibold tracking-[-0.01em] text-apple-electric md:text-xl dark:text-apple-azure"
                        >
                            {t("role")}
                        </motion.p>

                        <motion.p
                            {...enter(0.24)}
                            className="mt-5 max-w-lg text-sm leading-relaxed text-slate-600 md:text-base dark:text-slate-300"
                        >
                            {t("about")}
                        </motion.p>

                        <motion.div {...enter(0.32)} className="mt-8 flex flex-wrap items-center gap-3">
                            <a
                                href="#journey"
                                className="liquid-press group inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(15,23,42,0.55)] hover:opacity-92 md:text-base dark:bg-white dark:text-slate-900 dark:shadow-[0_12px_32px_-10px_rgba(255,255,255,0.28)]"
                            >
                                <span>{t("btnExplore")}</span>
                                <ArrowRight
                                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                                    strokeWidth={2}
                                />
                            </a>

                            <button
                                type="button"
                                disabled
                                className="liquid-pill liquid-press inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-slate-700 md:text-base dark:text-slate-200"
                            >
                                <Download className="h-4 w-4 text-slate-500 dark:text-slate-400" strokeWidth={1.75} />
                                <span>{t("btnDownload")}</span>
                            </button>
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Right / Subject cutout layer (2.5D floating portrait without background) */}
                <div className="relative order-1 flex items-end justify-center lg:order-2 lg:col-span-6">
                    {/* Optical glass halo ring behind cutout */}
                    <motion.div
                        aria-hidden
                        style={reduce ? undefined : { x: wordX, y: wordY }}
                        className="pointer-events-none absolute left-1/2 top-1/2 h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-linear-to-b from-white/15 to-transparent backdrop-blur-[2px] dark:border-white/10 dark:from-white/[0.06]"
                    />

                    {/* Transparent cutout subject */}
                    <motion.div
                        initial={reduce ? false : { opacity: 0, scale: 0.96, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={reduce ? { duration: 0 } : { duration: 0.65, ease: ENTER_EASE }}
                        style={
                            reduce
                                ? undefined
                                : {
                                      x: subjectX,
                                      y: subjectScroll,
                                      rotateY: subjectRotateY,
                                      transformPerspective: 1100,
                                  }
                        }
                        className="relative z-10 w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[500px]"
                    >
                        <motion.div
                            style={reduce ? undefined : { y: subjectY }}
                            className="relative aspect-square w-full"
                        >
                            <Image
                                src="/images/profile/naufal-portrait.webp"
                                alt={t("name")}
                                fill
                                priority
                                sizes="(min-width: 1024px) 500px, (min-width: 640px) 420px, 360px"
                                className="object-contain object-bottom drop-shadow-[0_28px_48px_rgba(7,10,16,0.45)] [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
                            />
                        </motion.div>
                    </motion.div>

                    {/* Layer 3: Foreground floating liquid glass depth chips */}
                    <motion.div
                        aria-hidden
                        style={reduce ? undefined : { x: chipAX, y: chipAY }}
                        className="liquid-pill pointer-events-none absolute bottom-[18%] left-2 z-20 hidden items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-medium text-slate-800 shadow-xl sm:flex dark:text-slate-100"
                    >
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-apple-electric/15 text-apple-electric dark:text-apple-azure">
                            <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
                        </span>
                        <span>3D LiDAR &amp; QA</span>
                    </motion.div>

                    <motion.div
                        aria-hidden
                        style={reduce ? undefined : { x: chipBX, y: chipBY }}
                        className="liquid-pill pointer-events-none absolute right-2 top-[22%] z-20 hidden items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-medium text-slate-800 shadow-xl sm:flex dark:text-slate-100"
                    >
                        <span className="h-2 w-2 rounded-full bg-apple-amber" />
                        <span>Next.js · Tauri</span>
                    </motion.div>
                </div>
            </div>

            {/* Bottom atmospheric optical fade into next section */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-[var(--bg)] to-transparent"
            />
        </section>
    );
}
