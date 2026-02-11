"use client";

import { type LucideIcon } from "lucide-react";
import { useState } from "react";

interface TheologicalCardProps {
    icon: LucideIcon;
    title: string;
    question: string;
    answer: string;
    description: string;
}

export default function TheologicalCard({
    icon: Icon,
    title,
    question,
    answer,
    description,
}: TheologicalCardProps) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div
            className="group relative bg-white dark:bg-parchment rounded-2xl border border-gold/20 shadow-sm hover:shadow-xl
                 transition-all duration-500 cursor-pointer overflow-hidden"
            onClick={() => setExpanded(!expanded)}
        >
            {/* Gold accent top border */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold/40 via-gold to-gold/40" />

            <div className="p-6 sm:p-8">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-royal/5 flex items-center justify-center mb-5
                        group-hover:bg-royal group-hover:text-white transition-all duration-300">
                    <Icon className="w-7 h-7 text-royal group-hover:text-white transition-colors" />
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-royal mb-3">
                    {title}
                </h3>

                {/* Question */}
                <p className="text-charcoal/50 text-sm italic mb-3">
                    &ldquo;{question}&rdquo;
                </p>

                {/* Answer summary */}
                <p className="text-charcoal/80 text-sm leading-relaxed mb-4">
                    {answer}
                </p>

                {/* Expandable description */}
                <div
                    className={`overflow-hidden transition-all duration-500 ${expanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                        }`}
                >
                    <div className="pt-4 border-t border-gold/10">
                        <p className="text-charcoal/70 text-sm leading-relaxed">
                            {description}
                        </p>
                    </div>
                </div>

                {/* Expand indicator */}
                <div className="flex items-center gap-2 mt-4">
                    <span className="text-xs text-gold font-medium">
                        {expanded ? "Thu gọn" : "Đọc thêm"}
                    </span>
                    <div
                        className={`w-4 h-4 text-gold transition-transform duration-300 ${expanded ? "rotate-180" : ""
                            }`}
                    >
                        ▼
                    </div>
                </div>
            </div>
        </div>
    );
}
