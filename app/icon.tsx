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
                        borderRadius: 122,
                        background:
                            "linear-gradient(145deg, #162238 0%, #0b111d 55%, #1d2c48 100%)",
                        border: "4px solid rgba(255,255,255,0.22)",
                        boxShadow: "inset 0 2px 16px rgba(255,255,255,0.18)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                    }}
                >
                    <svg
                        width="290"
                        height="290"
                        viewBox="0 0 32 32"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M6.5 24.5V8.75C6.5 7.45 8.1 6.84 8.96 7.82L16.85 16.8C17.42 17.45 18.5 17.05 18.5 16.18V7.5"
                            stroke="#F8FAFC"
                            strokeWidth="2.9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M15.2 24.5L21.35 8.42C21.74 7.4 23.19 7.4 23.58 8.42L27.5 24.5"
                            stroke="#60A5FA"
                            strokeWidth="2.9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <circle cx="20.6" cy="21" r="1.9" fill="#F59E0B" />
                    </svg>
                </div>
            </div>
        ),
        size,
    );
}
