"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

/**
 * Lightweight 3D Wireframe Terrain / LiDAR Elevation Canvas.
 * Pure 2D canvas projection (zero Three.js bundle) inspired by spatial terrain meshes.
 * Pauses automatically on hidden tabs and respects prefers-reduced-motion.
 */
export function AmbientBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { resolvedTheme } = useTheme();
    const themeRef = useRef(resolvedTheme);

    useEffect(() => {
        themeRef.current = resolvedTheme;
    }, [resolvedTheme]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let raf = 0;
        let width = 0;
        let height = 0;
        let time = 0;
        let pointerX = 0;
        let pointerY = 0;
        let smoothX = 0;
        let smoothY = 0;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const heightAt = (nx: number, nz: number, t: number) => {
            const w1 = Math.sin(nx * 3.1 + t * 0.42 + nz * 1.4) * Math.cos(nz * 2.2 - t * 0.25);
            const w2 = Math.sin(nx * 6.4 - nz * 3.8 + t * 0.35) * 0.42;
            const w3 = Math.cos(nx * 2.1 + nz * 5.2 - t * 0.2) * 0.55;
            const ridge = Math.abs(Math.sin(nx * 2.4 + nz * 1.6 + t * 0.16)) * 0.45;
            return w1 * 0.85 + w2 + w3 + ridge;
        };

        const draw = () => {
            const isDark = themeRef.current !== "light";
            ctx.clearRect(0, 0, width, height);

            smoothX += (pointerX - smoothX) * 0.04;
            smoothY += (pointerY - smoothY) * 0.04;

            const isMobile = width < 768;
            const rows = isMobile ? 24 : 36;
            const cols = isMobile ? 28 : 48;
            const horizonY = height * (isMobile ? 0.22 : 0.16) + smoothY * 18;
            const spanY = height * 0.94;
            const fov = isMobile ? 420 : 620;
            const baseScale = isMobile ? 34 : 52;

            // Project vertices once per frame
            const pts: { x: number; y: number; h: number }[][] = [];
            for (let r = 0; r < rows; r++) {
                const depth = r / (rows - 1); // 0 = far, 1 = near
                const z = 1.6 + (1 - depth) * 6.2;
                const perspective = fov / (z * 140);
                const rowPts: { x: number; y: number; h: number }[] = [];

                for (let c = 0; c < cols; c++) {
                    const u = c / (cols - 1) - 0.5;
                    const worldX = u * width * (1.28 + (1 - depth) * 0.8) + smoothX * 26 * (1 - depth * 0.6);
                    const h = heightAt(u * 2.6 + smoothX * 0.25, (1 - depth) * 2.6 + time * 0.22, time);
                    const sx = width * 0.5 + worldX * perspective * 1.15;
                    const sy = horizonY + Math.pow(depth, 1.38) * spanY - h * baseScale * perspective;
                    rowPts.push({ x: sx, y: sy, h });
                }
                pts.push(rowPts);
            }

            ctx.lineWidth = isMobile ? 0.75 : 0.9;

            // Horizontal elevation contours (foreground -> background feel via alpha)
            for (let r = 0; r < rows; r++) {
                const depth = r / (rows - 1);
                const alpha = (0.04 + Math.pow(depth, 1.15) * (isDark ? 0.24 : 0.14));
                const isAccent = r % 6 === 0;
                ctx.strokeStyle = isAccent
                    ? isDark
                        ? `rgba(91, 155, 255, ${alpha * 1.15})`
                        : `rgba(27, 95, 209, ${alpha * 1.15})`
                    : isDark
                      ? `rgba(226, 232, 240, ${alpha})`
                      : `rgba(15, 20, 28, ${alpha})`;

                ctx.beginPath();
                const row = pts[r];
                ctx.moveTo(row[0].x, row[0].y);
                for (let c = 1; c < cols; c++) {
                    ctx.lineTo(row[c].x, row[c].y);
                }
                ctx.stroke();
            }

            // Cross wireframe grid ribs for true 3D terrain mesh depth
            const colStep = isMobile ? 2 : 2;
            ctx.lineWidth = isMobile ? 0.55 : 0.65;
            for (let c = 0; c < cols; c += colStep) {
                ctx.strokeStyle = isDark
                    ? "rgba(148, 163, 184, 0.085)"
                    : "rgba(15, 20, 28, 0.055)";
                ctx.beginPath();
                ctx.moveTo(pts[0][c].x, pts[0][c].y);
                for (let r = 1; r < rows; r++) {
                    ctx.lineTo(pts[r][c].x, pts[r][c].y);
                }
                ctx.stroke();
            }

            // Top atmospheric fade so terrain recedes smoothly into the sky
            const grad = ctx.createLinearGradient(0, 0, 0, height * 0.42);
            if (isDark) {
                grad.addColorStop(0, "rgba(9, 12, 17, 0.92)");
                grad.addColorStop(1, "rgba(9, 12, 17, 0)");
            } else {
                grad.addColorStop(0, "rgba(248, 250, 252, 0.92)");
                grad.addColorStop(1, "rgba(248, 250, 252, 0)");
            }
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height * 0.42);
        };

        const tick = () => {
            if (!document.hidden && !reduceMotion) {
                time += 0.012;
                draw();
            }
            raf = requestAnimationFrame(tick);
        };

        const onPointerMove = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            pointerX = (e.clientX / width) * 2 - 1;
            pointerY = (e.clientY / height) * 2 - 1;
        };

        resize();
        draw();
        if (!reduceMotion) {
            raf = requestAnimationFrame(tick);
        }

        window.addEventListener("resize", resize);
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
            window.removeEventListener("pointermove", onPointerMove);
        };
    }, []);

    return (
        <>
            <canvas
                ref={canvasRef}
                aria-hidden
                className="pointer-events-none fixed inset-0 z-0 h-full w-full"
            />
            <div
                aria-hidden
                className="pointer-events-none fixed inset-0 z-0 opacity-[0.025] dark:opacity-[0.032]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                }}
            />
        </>
    );
}
