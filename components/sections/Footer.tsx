"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Mail, ArrowUpRight } from "lucide-react";
import { LiquidCard } from "../ui/LiquidCard";
import { BrandMark } from "../ui/BrandMark";

const EMAIL = "naufalarif09@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/muhammadnaufalarif/";
const GITHUB = "https://github.com/naufallariff";
const SHELFUI = "https://shelfui.pages.dev";

const clock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
});

export function Footer() {
    const t = useTranslations("Footer");
    const reduce = useReducedMotion();
    const [time, setTime] = useState("");

    useEffect(() => {
        const tick = () => setTime(clock.format(new Date()));
        tick();
        const id = window.setInterval(tick, 1000);
        return () => window.clearInterval(id);
    }, []);

    return (
        <footer id="contact" className="relative z-10 mx-auto w-full max-w-5xl scroll-mt-24 px-6 pb-12 pt-24 md:px-8 md:pb-16 md:pt-32">
            <motion.div
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
                <LiquidCard className="flex flex-col items-center rounded-5xl px-6 py-14 text-center md:px-14 md:py-20">
                    {/* Soft dual-tone specular glow inside the chamber */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-4/5 -translate-x-1/2 rounded-full opacity-75"
                        style={{
                            background:
                                "radial-gradient(ellipse at center, rgba(59, 130, 246, 0.25) 0%, rgba(245, 158, 11, 0.14) 55%, transparent 78%)",
                        }}
                    />

                    <span className="liquid-pill relative z-10 mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        <span>
                            {t("location")} · <span className="tabular-nums">{time || "--:--:--"}</span> WIB
                        </span>
                    </span>

                    <h2 className="relative z-10 max-w-2xl text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-slate-900 md:text-5xl dark:text-white">
                        {t("headline")}
                    </h2>

                    <div className="relative z-10 mt-9 flex w-full flex-col items-center justify-center gap-3.5 sm:flex-row">
                        <a
                            href={`mailto:${EMAIL}`}
                            className="liquid-press group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(15,23,42,0.55)] hover:opacity-92 sm:w-auto md:text-base dark:bg-white dark:text-slate-900"
                        >
                            <Mail className="h-4 w-4" strokeWidth={1.85} />
                            <span>{t("emailText")}</span>
                            <ArrowUpRight
                                className="h-4 w-4 opacity-75 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                strokeWidth={1.85}
                            />
                        </a>

                        <div className="flex gap-2.5">
                            <a
                                href={LINKEDIN}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="liquid-pill liquid-press flex h-12 w-12 items-center justify-center rounded-full text-slate-700 hover:text-apple-electric dark:text-slate-200 dark:hover:text-apple-azure"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                    <rect x="2" y="9" width="4" height="12" />
                                    <circle cx="4" cy="4" r="2" />
                                </svg>
                            </a>
                            <a
                                href={GITHUB}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="liquid-pill liquid-press flex h-12 w-12 items-center justify-center rounded-full text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <a
                        href={SHELFUI}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="liquid-press relative z-10 mt-8 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm text-slate-500 hover:text-apple-electric dark:text-slate-400 dark:hover:text-apple-azure"
                    >
                        <span>{t("studioText")}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>

                    <div className="relative z-10 mt-12 flex flex-col items-center gap-3 border-t border-black/8 pt-6 text-xs text-slate-500 sm:flex-row sm:justify-between sm:gap-6 md:w-full dark:border-white/10 dark:text-slate-400">
                        <div className="flex items-center gap-2">
                            <BrandMark className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                            <span className="font-medium text-slate-700 dark:text-slate-300">
                                Muhammad Naufal Arif
                            </span>
                        </div>
                        <p>{t("rights")}</p>
                    </div>
                </LiquidCard>
            </motion.div>
        </footer>
    );
}
