import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "transparent",
                }}
            >
                <div
                    style={{
                        width: 488,
                        height: 488,
                        borderRadius: 136,
                        background:
                            "radial-gradient(120% 100% at 24% 16%, rgba(91, 155, 255, 0.55) 0%, rgba(27, 95, 209, 0.18) 38%, rgba(9, 14, 24, 0) 68%), radial-gradient(90% 90% at 82% 86%, rgba(52, 195, 154, 0.34) 0%, rgba(9, 14, 24, 0) 62%), linear-gradient(148deg, #13223d 0%, #09101d 54%, #10203a 100%)",
                        border: "5px solid rgba(255, 255, 255, 0.28)",
                        boxShadow:
                            "inset 0 10px 28px rgba(255, 255, 255, 0.22), inset 0 -10px 24px rgba(0, 0, 0, 0.35)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                    }}
                >
                    <div
                        style={{
                            position: "absolute",
                            top: 26,
                            left: 92,
                            width: 304,
                            height: 18,
                            borderRadius: 999,
                            background:
                                "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.42) 50%, rgba(255,255,255,0) 100%)",
                        }}
                    />

                    <svg
                        width="304"
                        height="304"
                        viewBox="0 0 32 32"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <defs>
                            <linearGradient id="liquidRibbon" x1="8" y1="8" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#FFFFFF" />
                                <stop offset="55%" stopColor="#CFE2FF" />
                                <stop offset="100%" stopColor="#5B9BFF" />
                            </linearGradient>
                        </defs>
                        <path
                            d="M8.5 23.2V11.4C8.5 8.8 11.7 7.6 13.5 9.5L18.5 22.5C20.3 24.4 23.5 23.2 23.5 20.6V8.8"
                            stroke="url(#liquidRibbon)"
                            strokeWidth="3.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <circle cx="23.5" cy="8.8" r="2" fill="#34C39A" />
                    </svg>
                </div>
            </div>
        ),
        size,
    );
}
