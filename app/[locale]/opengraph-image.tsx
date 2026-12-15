import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: 84,
                    background:
                        "radial-gradient(90% 90% at 18% 14%, rgba(91, 155, 255, 0.28) 0%, rgba(9, 12, 17, 0) 60%), radial-gradient(80% 80% at 86% 88%, rgba(52, 195, 154, 0.2) 0%, rgba(9, 12, 17, 0) 58%), linear-gradient(135deg, #070a10 0%, #0d1526 54%, #111c32 100%)",
                    color: "#f8fafc",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <div
                        style={{
                            width: 72,
                            height: 72,
                            borderRadius: 22,
                            background:
                                "radial-gradient(120% 100% at 24% 16%, rgba(91, 155, 255, 0.45) 0%, rgba(9, 14, 24, 0.2) 60%), rgba(255,255,255,0.06)",
                            border: "2px solid rgba(255,255,255,0.26)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <svg width="42" height="42" viewBox="0 0 32 32" fill="none">
                            <path
                                d="M8.5 23.2V11.4C8.5 8.8 11.7 7.6 13.5 9.5L18.5 22.5C20.3 24.4 23.5 23.2 23.5 20.6V8.8"
                                stroke="#E8F1FF"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <circle cx="23.5" cy="8.8" r="2" fill="#34C39A" />
                        </svg>
                    </div>
                    <div style={{ fontSize: 23, fontWeight: 600, color: "#60a5fa", letterSpacing: 1.5 }}>
                        SOFTWARE ENGINEER · FOUNDER OF SHELFUI
                    </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                    <div style={{ fontSize: 88, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>
                        Muhammad Naufal Arif
                    </div>
                    <div style={{ fontSize: 30, color: "#94a3b8", maxWidth: 820 }}>
                        Product-minded web engineering, desktop systems, and precision 3D LiDAR data QA.
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#64748b" }}>
                    <span>naufalarif.vercel.app</span>
                    <span>shelfui.pages.dev</span>
                </div>
            </div>
        ),
        size,
    );
}
