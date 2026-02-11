interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    light?: boolean;
}

export default function SectionHeading({ title, subtitle, light }: SectionHeadingProps) {
    return (
        <div className="text-center mb-10">
            <h2
                className={`font-heading text-3xl sm:text-4xl font-bold tracking-wide ${light ? "text-white" : "text-royal dark:text-white"
                    }`}
            >
                {title}
            </h2>
            {subtitle && (
                <p
                    className={`mt-3 text-base sm:text-lg italic ${light ? "text-white/60" : "text-charcoal/60 dark:text-white/60"
                        }`}
                >
                    {subtitle}
                </p>
            )}
            <div className="mt-4 mx-auto w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>
    );
}
