import { Heart } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-royal text-white/80 mt-12 sm:mt-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-10 text-center sm:text-left">

                    {/* Left: Prayer (Compact) */}
                    <div className="flex-1">
                        <p className="font-heading text-gold text-base sm:text-lg italic leading-relaxed">
                            &ldquo;Lạy Chúa, con tin, xin giúp lòng tin yếu kém của con&rdquo;
                        </p>
                        <p className="text-white/40 text-xs mt-1">Mc 9:24</p>
                    </div>

                    {/* Right: Info (Compact) */}
                    <div className="flex-1 flex flex-col items-center sm:items-end gap-1">
                        <div className="flex items-center gap-2 mb-1">
                            <Heart className="w-3 h-3 text-gold/50" />
                            <span className="text-xs font-heading text-white/50 uppercase tracking-widest">
                                2026
                            </span>
                        </div>
                        <p className="text-[10px] sm:text-xs text-white/30 max-w-xs leading-relaxed">
                            Học Cách Tin Tưởng Vào Thiên Chúa
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
