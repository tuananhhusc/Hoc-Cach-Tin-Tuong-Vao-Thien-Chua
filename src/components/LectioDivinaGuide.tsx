"use client";

import { useState } from "react";
import { BookOpen, Brain, MessageCircle, Eye } from "lucide-react";

const steps = [
    {
        id: "lectio",
        icon: BookOpen,
        latin: "Lectio",
        vietnamese: "Đọc",
        action:
            "Đọc chậm rãi một đoạn Kinh Thánh (vd: Tv 23, Mt 6:25-34). Đọc to hoặc thầm, lặp lại nhiều lần.",
        purpose:
            "Để Lời Chúa thấm vào tâm trí, thay thế tiếng ồn của lo âu.",
    },
    {
        id: "meditatio",
        icon: Brain,
        latin: "Meditatio",
        vietnamese: "Suy Niệm",
        action:
            'Dừng lại ở một từ hoặc câu chạm đến trái tim. "Tại sao Chúa nói điều này với tôi lúc này?"',
        purpose:
            "Nhận ra lời hứa cá nhân của Chúa dành cho hoàn cảnh hiện tại của mình.",
    },
    {
        id: "oratio",
        icon: MessageCircle,
        latin: "Oratio",
        vietnamese: "Cầu Nguyện",
        action:
            "Đáp lời Chúa. Dãi bày nỗi sợ, xin ơn tin cậy. Dùng chính Lời Chúa để cầu nguyện.",
        purpose: "Chuyển hóa nỗi lo thành cuộc đối thoại tin cậy.",
    },
    {
        id: "contemplatio",
        icon: Eye,
        latin: "Contemplatio",
        vietnamese: "Chiêm Niệm",
        action:
            'Buông bỏ mọi suy nghĩ, chỉ "nghỉ ngơi" trong sự hiện diện của Chúa.',
        purpose:
            "Trải nghiệm sự bình an sâu thẳm vượt quá trí hiểu (Phil 4:7).",
    },
];

export default function LectioDivinaGuide() {
    const [activeStep, setActiveStep] = useState(0);
    const current = steps[activeStep];
    const Icon = current.icon;

    return (
        <div className="bg-white dark:bg-parchment rounded-2xl border border-gold/20 shadow-lg overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-gold/10">
                {steps.map((step, i) => {
                    const StepIcon = step.icon;
                    const isActive = i === activeStep;
                    return (
                        <button
                            key={step.id}
                            onClick={() => setActiveStep(i)}
                            className={`flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-4 px-2
                         text-xs sm:text-sm font-medium transition-all duration-300 relative
                         ${isActive ? "text-royal bg-parchment/50" : "text-charcoal/40 hover:text-charcoal/60 hover:bg-alabaster"}`}
                        >
                            <StepIcon className="w-4 h-4" />
                            <span className="hidden sm:inline">{step.latin}</span>
                            <span className="sm:hidden">{step.vietnamese}</span>
                            {isActive && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold" />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Content */}
            <div className="p-6 sm:p-10">
                {/* Step header */}
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-full bg-royal flex items-center justify-center shadow-md">
                        <Icon className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                        <p className="text-xs text-gold font-medium uppercase tracking-wider">
                            Bước {activeStep + 1}/4
                        </p>
                        <h3 className="font-heading text-2xl font-bold text-royal">
                            {current.latin}{" "}
                            <span className="text-charcoal/40 font-body text-base">
                                ({current.vietnamese})
                            </span>
                        </h3>
                    </div>
                </div>

                {/* Action */}
                <div className="mb-6">
                    <h4 className="text-sm font-semibold text-charcoal/50 uppercase tracking-wider mb-2">
                        Hành Động
                    </h4>
                    <p className="text-charcoal/80 leading-relaxed">{current.action}</p>
                </div>

                {/* Purpose */}
                <div className="bg-parchment/60 rounded-xl p-5">
                    <h4 className="text-sm font-semibold text-gold uppercase tracking-wider mb-2">
                        Mục Đích
                    </h4>
                    <p className="text-charcoal/70 leading-relaxed italic">
                        {current.purpose}
                    </p>
                </div>

                {/* Step dots */}
                <div className="flex justify-center gap-2 mt-8">
                    {steps.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveStep(i)}
                            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === activeStep
                                ? "bg-gold w-8"
                                : "bg-charcoal/15 hover:bg-charcoal/30"
                                }`}
                            aria-label={`Step ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
