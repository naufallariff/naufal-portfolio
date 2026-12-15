import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background:
                        "linear-gradient(145deg, #162238 0%, #0b111d 55%, #1d2c48 100%)",
                }}
            >
                <svg
                    width="112"
                    height="112"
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
        ),
        size,
    );
}
