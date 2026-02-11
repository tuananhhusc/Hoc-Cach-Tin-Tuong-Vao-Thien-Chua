"use client";

import { useState, useEffect, useCallback } from "react";
import { List, X, ChevronRight } from "lucide-react";

interface TocItem {
    id: string;
    label: string;
    level: number;
}

interface TableOfContentsProps {
    items: TocItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
    const [activeId, setActiveId] = useState<string>("");
    const [isOpen, setIsOpen] = useState(false);

    // Scroll-spy: track which section is visible
    useEffect(() => {
        const observers: IntersectionObserver[] = [];

        items.forEach((item) => {
            const el = document.getElementById(item.id);
            if (!el) return;

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            setActiveId(item.id);
                        }
                    });
                },
                { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
            );

            observer.observe(el);
            observers.push(observer);
        });

        return () => observers.forEach((o) => o.disconnect());
    }, [items]);

    const scrollTo = useCallback((id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            setIsOpen(false);
        }
    }, []);

    return (
        <>
            {/* Desktop sidebar */}
            <nav className="hidden lg:block sticky top-24 self-start w-56 shrink-0" aria-label="Mục lục">
                <p className="font-heading text-xs font-semibold text-gold uppercase tracking-widest mb-4">
                    Mục Lục
                </p>
                <ul className="space-y-1 border-l-2 border-gold/10">
                    {items.map((item) => (
                        <li key={item.id}>
                            <button
                                onClick={() => scrollTo(item.id)}
                                className={`block w-full text-left text-sm py-1.5 transition-all duration-200 border-l-2 -ml-[2px] ${item.level === 2 ? "pl-4" : "pl-7"
                                    } ${activeId === item.id
                                        ? "border-gold text-royal font-medium"
                                        : "border-transparent text-charcoal/50 hover:text-charcoal/80 hover:border-gold/30"
                                    }`}
                            >
                                {item.label}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Mobile floating button */}
            <button
                onClick={() => setIsOpen(true)}
                className="lg:hidden fixed bottom-6 right-6 z-40 w-12 h-12 bg-royal text-white rounded-full shadow-lg shadow-royal/30 flex items-center justify-center hover:bg-royal-light transition-colors"
                aria-label="Mở mục lục"
            >
                <List className="w-5 h-5" />
            </button>

            {/* Mobile slide-up panel */}
            {isOpen && (
                <div className="lg:hidden fixed inset-0 z-50">
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/40" onClick={() => setIsOpen(false)} />
                    {/* Panel */}
                    <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-midnight rounded-t-2xl p-6 max-h-[70vh] overflow-y-auto shadow-2xl animate-slide-up">
                        <div className="flex items-center justify-between mb-4">
                            <p className="font-heading text-sm font-semibold text-royal">Mục Lục</p>
                            <button onClick={() => setIsOpen(false)} className="p-1 text-charcoal/40 hover:text-charcoal">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <ul className="space-y-1">
                            {items.map((item) => (
                                <li key={item.id}>
                                    <button
                                        onClick={() => scrollTo(item.id)}
                                        className={`flex items-center gap-2 w-full text-left py-2.5 px-3 rounded-lg text-sm transition-colors ${item.level === 2 ? "" : "pl-6"
                                            } ${activeId === item.id
                                                ? "bg-royal/5 text-royal font-medium"
                                                : "text-charcoal/60 hover:bg-parchment"
                                            }`}
                                    >
                                        <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${activeId === item.id ? "text-gold" : "text-charcoal/20"}`} />
                                        {item.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </>
    );
}
