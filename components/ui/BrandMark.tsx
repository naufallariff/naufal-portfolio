type BrandMarkProps = {
    className?: string;
    title?: string;
};

/**
 * Geometric "NA" monogram designed to stay razor-sharp from 16px favicons to large headers.
 * Single unified stroke language using currentColor for theme consistency.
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
            <rect
                x="1.5"
                y="1.5"
                width="29"
                height="29"
                rx="8.5"
                fill="currentColor"
                fillOpacity="0.08"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1.5"
            />
            <path
                d="M9.5 22.5V9.5L16.5 22.5V9.5"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M19.5 22.5L22.5 9.5L25.5 22.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <circle cx="22.5" cy="18.2" r="1.45" fill="currentColor" />
        </svg>
    );
}
