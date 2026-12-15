type BrandMarkProps = {
    className?: string;
    title?: string;
};

/**
 * Geometric "NA" monogram crafted as a continuous optical ribbon.
 * Uses currentColor so light, dark, and hover states come strictly from CSS.
 */
export function BrandMark({ className = "h-6 w-6", title }: BrandMarkProps) {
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
            <path
                d="M6.5 24.5V8.75C6.5 7.45 8.1 6.84 8.96 7.82L16.85 16.8C17.42 17.45 18.5 17.05 18.5 16.18V7.5"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M15.2 24.5L21.35 8.42C21.74 7.4 23.19 7.4 23.58 8.42L27.5 24.5"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <circle cx="20.6" cy="21" r="1.75" fill="currentColor" />
        </svg>
    );
}
