type BrandMarkProps = {
    className?: string;
    title?: string;
};

/**
 * Modern Apple Liquid Glass monogram mark ("N" fluid ribbon inside a soft squircle).
 * Uses currentColor with balanced optical weight so it stays crisp from 16px to large displays.
 */
export function BrandMark({ className = "h-7 w-7", title }: BrandMarkProps) {
    return (
        <svg
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            role={title ? "img" : undefined}
            aria-label={title}
            aria-hidden={title ? undefined : true}
        >
            {/* Soft liquid squircle glass capsule */}
            <rect
                x="1.5"
                y="1.5"
                width="29"
                height="29"
                rx="9.5"
                fill="currentColor"
                fillOpacity="0.07"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1.25"
            />
            {/* Delicate top specular reflection arc */}
            <path
                d="M8.5 5.2H23.5"
                stroke="currentColor"
                strokeOpacity="0.32"
                strokeWidth="1"
                strokeLinecap="round"
            />
            {/* Fluid continuous "N" liquid ribbon */}
            <path
                d="M9.5 22.2V11.8C9.5 9.6 12.1 8.6 13.6 10.2L18.4 21.8C19.9 23.4 22.5 22.4 22.5 20.2V9.8"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Subtle optical refraction droplet */}
            <circle cx="22.5" cy="9.8" r="1.4" fill="currentColor" fillOpacity="0.45" />
        </svg>
    );
}
