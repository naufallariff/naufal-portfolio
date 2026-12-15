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
                        width: 492,
                        height: 492,
                        borderRadius: 128,
                        background:
                            "linear-gradient(145deg, #162238 0%, #090e18 55%, #1c2c4a 100%)",
                        border: "6px solid rgba(255,255,255,0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <svg
                        width="320"
                        height="320"
                        viewBox="0 0 32 32"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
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
            </div>
        ),
        size,
    );
}
