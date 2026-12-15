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
                        "linear-gradient(135deg, #070a10 0%, #0f192d 55%, #172540 100%)",
                    color: "#f8fafc",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                    <div
                        style={{
                            width: 64,
                            height: 64,
                            borderRadius: 18,
                            background: "rgba(255,255,255,0.08)",
                            border: "2px solid rgba(255,255,255,0.22)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <svg width="38" height="38" viewBox="0 0 32 32" fill="none">
                            <path
                                d="M6.5 24V8L15.5 24V8"
                                stroke="#F8FAFC"
                                strokeWidth="3.1"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M19 24L22.5 8L26 24"
                                stroke="#60A5FA"
                                strokeWidth="2.9"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <circle cx="22.5" cy="18.6" r="1.8" fill="#F59E0B" />
                        </svg>
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 600, color: "#60a5fa", letterSpacing: 1.5 }}>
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
