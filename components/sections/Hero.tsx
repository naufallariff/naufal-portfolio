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
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";

const ENTER_EASE = [0.22, 1, 0.36, 1] as const;
const SHELFUI_URL = "https://shelfui.pages.dev";

export function Hero() {
    const t = useTranslations("Hero");
    const reduce = useReducedMotion();
    const sectionRef = useRef<HTMLElement>(null);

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
    const bgOrbX = useTransform(sx, [-1, 1], [32, -32]);
    const bgOrbY = useTransform(sy, [-1, 1], [22, -22]);
    const bgOrbScroll = useTransform(scrollYProgress, [0, 1], [0, 80]);

    const wordX = useTransform(sx, [-1, 1], [24, -24]);
    const wordY = useTransform(sy, [-1, 1], [12, -12]);
    const wordScroll = useTransform(scrollYProgress, [0, 1], [0, 100]);

    const subjectX = useTransform(sx, [-1, 1], [-18, 18]);
    const subjectY = useTransform(sy, [-1, 1], [-10, 10]);
    const subjectScroll = useTransform(scrollYProgress, [0, 1], [0, 52]);
    const subjectRotateY = useTransform(sx, [-1, 1], [-3, 3]);

    const copyX = useTransform(sx, [-1, 1], [-8, 8]);
    const copyScroll = useTransform(scrollYProgress, [0, 1], [0, -24]);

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

    const enter = (delay: number) => ({
        initial: reduce ? false : { opacity: 0, y: 12, filter: "blur(4px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        transition: reduce ? { duration: 0 } : { duration: 0.36, delay, ease: ENTER_EASE },
    });

    return (
        <section
            ref={sectionRef}
            id="home"
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-6 pb-16 pt-28 md:px-8 md:pb-20 md:pt-32"
        >
            {/* Layer 0: Dual-tone optical field matching the portrait's warm rim light */}
            <motion.div
                aria-hidden
                style={reduce ? undefined : { x: bgOrbX, y: bgOrbScroll }}
                className="pointer-events-none absolute inset-0 -z-10"
            >
                <motion.div
                    style={reduce ? undefined : { y: bgOrbY }}
                    className="absolute right-[6%] top-[12%] h-[48vw] max-h-[600px] w-[48vw] max-w-[600px] rounded-full opacity-85"
                >
                    <div
                        className="h-full w-full rounded-full"
                        style={{
                            background:
                                "radial-gradient(circle at 46% 48%, rgba(245, 158, 11, 0.24) 0%, rgba(59, 130, 246, 0.14) 44%, transparent 72%)",
                        }}
                    />
                </motion.div>

                <div
                    className="absolute left-[4%] top-[22%] h-[38vw] max-h-[460px] w-[38vw] max-w-[460px] rounded-full opacity-70"
                    style={{
                        background:
                            "radial-gradient(circle at center, rgba(59, 130, 246, 0.2) 0%, transparent 68%)",
                    }}
                />
            </motion.div>

            {/* Layer 1: Subtle translucent display watermark */}
            <motion.div
                aria-hidden
                style={reduce ? undefined : { x: wordX, y: wordScroll }}
                className="pointer-events-none absolute inset-x-0 top-[18%] -z-10 flex select-none justify-center overflow-hidden md:top-[15%]"
            >
                <motion.span
                    style={reduce ? undefined : { y: wordY }}
                    className="whitespace-nowrap text-[clamp(4.5rem,17vw,14rem)] font-extrabold leading-none tracking-[-0.06em] text-slate-900/[0.04] dark:text-white/[0.038]"
                >
                    NAUFAL ARIF
                </motion.span>
            </motion.div>

            <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
                {/* Text column */}
                <motion.div
                    style={reduce ? undefined : { x: copyX, y: copyScroll }}
                    className="relative z-20 order-2 flex flex-col items-start lg:order-1 lg:col-span-6"
                >
                    {/* Understated founder link — no pulsing dot or generic badge */}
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

                    <motion.h1
                        {...enter(0.08)}
                        className="text-[clamp(2.75rem,5.8vw,4.95rem)] font-extrabold leading-[1.01] tracking-[-0.045em] text-slate-900 dark:text-white"
                    >
                        {t("name")}
                    </motion.h1>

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

                {/* Seamless feathered 2.5D portrait cutout — zero rectangular box edges */}
                <div className="relative order-1 flex items-end justify-center lg:order-2 lg:col-span-6">
                    <motion.div
                        initial={reduce ? false : { opacity: 0, scale: 0.97, y: 18 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={reduce ? { duration: 0 } : { duration: 0.6, ease: ENTER_EASE }}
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
                        className="relative z-10 w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[540px]"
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
                                sizes="(min-width: 1024px) 540px, (min-width: 640px) 440px, 380px"
                                className="select-none object-contain object-bottom"
                                draggable={false}
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom smooth blend into next section */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[var(--bg)] to-transparent"
            />
        </section>
    );
}
