import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import FadeInSection from "@/components/FadeInSection";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[calc(100vh-80px)] flex items-center justify-center">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-royal/5 via-alabaster to-alabaster" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-gold/5 blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center z-10">
          <FadeInSection>
            <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold text-royal leading-tight mb-8">
              Học Cách Tin Tưởng
              <br />
              <span className="text-gold">Vào Thiên Chúa</span>
            </h1>
          </FadeInSection>

          <FadeInSection delay={200}>
            <div className="flex flex-col items-center gap-6">
              <blockquote className="max-w-xl mx-auto mb-10 text-charcoal/50 italic text-base leading-relaxed">
                &ldquo;Ở khởi đầu của việc là người Kitô hữu không phải là một quyết định đạo đức hay một ý tưởng vĩ đại, mà là sự gặp gỡ với một biến cố, một Con Người&rdquo;
                <footer className="text-gold/80 not-italic mt-2 font-medium text-xs uppercase tracking-wider">Đức Bênêđíctô XVI</footer>
              </blockquote>

              <Link
                href="/introduction"
                className="inline-flex items-center gap-2 bg-royal text-white px-8 py-4 rounded-full
                           font-medium text-lg hover:bg-royal-light transition-all duration-300 shadow-lg shadow-royal/20
                           hover:shadow-xl hover:shadow-royal/30 hover:scale-105 group relative overflow-hidden animate-pulse hover:animate-none ring-4 ring-royal/20"
              >
                Bắt Đầu Hành Trình
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeInSection>
        </div>
      </section>
    </>
  );
}
