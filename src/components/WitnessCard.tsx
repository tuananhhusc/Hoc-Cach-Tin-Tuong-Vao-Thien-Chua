import { type LucideIcon } from "lucide-react";

interface WitnessCardProps {
    icon: LucideIcon;
    name: string;
    title: string;
    lesson: string;
    detail: string;
    verse?: string;
}

export default function WitnessCard({
    icon: Icon,
    name,
    title,
    lesson,
    detail,
    verse,
}: WitnessCardProps) {
    return (
        <div className="relative group">
            {/* Timeline connector */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gold/20 group-last:hidden hidden sm:block" />

            <div className="flex gap-6">
                {/* Timeline dot */}
                <div className="hidden sm:flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-royal flex items-center justify-center
                          shadow-lg shadow-royal/20 group-hover:scale-110 transition-transform duration-300 z-10">
                        <Icon className="w-7 h-7 text-gold" />
                    </div>
                </div>

                {/* Content card */}
                <div className="flex-1 bg-white dark:bg-parchment rounded-2xl border border-gold/15 p-6 sm:p-8
                        shadow-sm hover:shadow-lg transition-all duration-300">
                    {/* Mobile icon */}
                    <div className="sm:hidden w-12 h-12 rounded-full bg-royal flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5 text-gold" />
                    </div>

                    <div className="flex items-start gap-3 mb-3">
                        <h3 className="font-heading text-xl sm:text-2xl font-bold text-royal">{name}</h3>
                    </div>
                    <p className="text-gold text-sm font-medium mb-3 italic">{title}</p>

                    <p className="text-charcoal/80 text-sm leading-relaxed mb-4">{lesson}</p>

                    <div className="bg-parchment/60 rounded-xl p-4">
                        <p className="text-charcoal/70 text-sm leading-relaxed">{detail}</p>
                    </div>

                    {verse && (
                        <div className="mt-4 pt-4 border-t border-gold/10">
                            <p className="font-heading text-sm italic text-royal/70">&ldquo;{verse}&rdquo;</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
