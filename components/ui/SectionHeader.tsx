type Props = {
    tag: string;
    title: string;
    subtitle?: string;
    align?: "center" | "left";
};

export function SectionHeader({ tag, title, subtitle, align = "center" }: Props) {
    const center = align === "center";

    return (
        <header
            className={`mb-10 flex flex-col gap-3 md:mb-12 ${center ? "items-center text-center" : "items-start text-left"}`}
        >
            <span className="liquid-pill inline-flex items-center rounded-full px-3.5 py-1 text-xs font-medium text-apple-electric dark:text-apple-azure">
                {tag}
            </span>
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-slate-900 md:text-5xl dark:text-white">
                {title}
            </h2>
            {subtitle && (
                <p className="max-w-xl text-sm leading-relaxed text-slate-600 md:text-base dark:text-slate-400">
                    {subtitle}
                </p>
            )}
        </header>
    );
}
