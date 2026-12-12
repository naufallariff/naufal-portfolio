"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { useDragScroll } from "./useDragScroll";

export type ProjectShot = { src: string; label: string };

export function ProjectSlideshow({ images, title, interval = 6500 }: {
    images: ProjectShot[]; title: string; interval?: number;
}) {
    const t = useTranslations("Gallery");
    const drag = useDragScroll();
    const frame = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);
    const activeRef = useRef(0);
    const [inView, setInView] = useState(false);
    const [visible, setVisible] = useState(false);
    const [reduce, setReduce] = useState(true);
    const [paused, setPaused] = useState(false);
    const [hover, setHover] = useState(false);
    const [focus, setFocus] = useState(false);
    const [touching, setTouching] = useState(false);

    useEffect(() => {
        const media = matchMedia("(prefers-reduced-motion: reduce)");
        const motion = () => setReduce(media.matches);
        const visibility = () => setVisible(document.visibilityState === "visible");
        motion(); visibility();
        media.addEventListener("change", motion);
        document.addEventListener("visibilitychange", visibility);
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
        if (frame.current) observer.observe(frame.current);
        return () => {
            observer.disconnect(); media.removeEventListener("change", motion);
            document.removeEventListener("visibilitychange", visibility);
        };
    }, []);

    useEffect(() => {
        if (reduce || paused || hover || focus || touching || !inView || !visible) return;
        let cancelled = false;
        const timer = window.setInterval(() => {
            const view = drag.ref.current;
            if (!view) return;
            const next = (Math.round(view.scrollLeft / view.clientWidth) + 1) % images.length;
            const image = view.children[next]?.querySelector("img");
            // Never autoplay into an undecoded/empty frame.
            if (image?.complete && image.naturalWidth) {
                void image.decode().then(() => {
                    if (!cancelled) view.scrollTo({ left: next * view.clientWidth, behavior: "smooth" });
                }).catch(() => { /* Keep the current screenshot if decoding fails. */ });
            }
        }, interval);
        return () => { cancelled = true; window.clearInterval(timer); };
    }, [reduce, paused, hover, focus, touching, inView, visible, interval, images.length, drag.ref]);

    useEffect(() => {
        const view = drag.ref.current;
        if (!view) return;
        const observer = new ResizeObserver(() => view.scrollTo({ left: activeRef.current * view.clientWidth, behavior: "instant" }));
        observer.observe(view);
        return () => observer.disconnect();
    }, [drag.ref]);

    return (
        <div ref={frame} className="project-slideshow relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800"
            role="region" aria-label={t("slideshow", { title })}
            onPointerEnter={(event) => { if (event.pointerType === "mouse") setHover(true); }}
            onPointerLeave={() => { setHover(false); setTouching(false); }}
            onPointerDownCapture={() => setTouching(true)} onPointerUpCapture={() => setTouching(false)}
            onPointerCancelCapture={() => setTouching(false)}
            onFocusCapture={() => setFocus(true)}
            onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocus(false); }}>
            <div {...drag} className="project-scroll project-image-track h-full" tabIndex={0} aria-label={t("swipeImages")}
                onScroll={(event) => {
                    const view = event.currentTarget;
                    const next = Math.min(images.length - 1, Math.max(0, Math.round(view.scrollLeft / view.clientWidth)));
                    if (activeRef.current !== next) { activeRef.current = next; setActive(next); }
                }}
                onKeyDown={(event) => {
                    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                    event.preventDefault(); event.stopPropagation();
                    const next = (active + (event.key === "ArrowRight" ? 1 : -1) + images.length) % images.length;
                    event.currentTarget.scrollTo({ left: next * event.currentTarget.clientWidth, behavior: reduce ? "instant" : "smooth" });
                }}>
                {images.map((shot, index) => (
                    <div key={shot.src} className="relative h-full min-w-full snap-center snap-always">
                        <Image src={shot.src} alt={`${title}: ${t(`screens.${shot.label}`)}`} fill draggable={false}
                            sizes="(max-width: 767px) 85vw, 480px" decoding="async"
                            loading={inView && (index === active || index === (active + 1) % images.length) ? "eager" : "lazy"}
                            className="pointer-events-none object-cover" />
                    </div>
                ))}
            </div>
            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center rounded-full bg-slate-950/75 px-1 text-white">
                {images.map((shot, index) => (
                    <button key={shot.src} type="button" className="flex h-10 w-9 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
                        aria-label={t("showImage", { number: index + 1 })} aria-pressed={index === active}
                        onClick={() => drag.ref.current?.scrollTo({ left: index * drag.ref.current.clientWidth, behavior: reduce ? "instant" : "smooth" })}>
                        <span className={`h-1.5 rounded-full ${index === active ? "w-4 bg-white" : "w-1.5 bg-white/50"}`} />
                    </button>
                ))}
                <button type="button" onClick={() => {
                    setPaused((current) => !current);
                    // Explicit Play resumes even while its own control has focus/hover.
                    setFocus(false);
                    setHover(false);
                }} aria-pressed={paused} aria-label={paused ? t("playSlides") : t("pauseSlides")}
                    className="flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white">
                    {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                </button>
            </div>
        </div>
    );
}
