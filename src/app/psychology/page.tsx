"use client";

import SectionHeading from "@/components/SectionHeading";
import SectionDivider from "@/components/SectionDivider";
import ScriptureBlock from "@/components/ScriptureBlock";
import FadeInSection from "@/components/FadeInSection";
import TableOfContents from "@/components/TableOfContents";
import ApaReferences from "@/components/ApaReferences";
import { Brain, AlertTriangle, Smartphone, HeartCrack, ShieldCheck } from "lucide-react";

const tocItems = [
    { id: "trauma", label: "Chấn thương và hình ảnh Chúa", level: 2 },
    { id: "scrupulosity", label: "Bối rối lương tâm (OCD)", level: 2 },
    { id: "digital", label: "Lo âu thời đại số", level: 2 },
];

const references = [
    { id: "bowlby1969", text: "Bowlby, J. (1969). <em>Attachment and loss: Vol. 1. Attachment.</em> Basic Books." },
    { id: "kirkpatrick2005", text: "Kirkpatrick, L. A. (2005). <em>Attachment, evolution, and the psychology of religion.</em> Guilford Press." },
    { id: "granqvist2010", text: "Granqvist, P., & Kirkpatrick, L. A. (2010). Attachment and religious representations and behavior. Trong J. Cassidy & P. R. Shaver (Eds.), <em>Handbook of attachment</em> (3rd ed., pp. 707–727). Guilford Press." },
    { id: "apa2013", text: "American Psychiatric Association. (2013). <em>Diagnostic and statistical manual of mental disorders</em> (5th ed.). American Psychiatric Publishing." },
    { id: "abramowitz2001", text: "Abramowitz, J. S., Huppert, J. D., Cohen, A. B., Tolin, D. F., & Cahill, S. P. (2002). Religious obsessions and compulsions in a non-clinical sample: The Penn Inventory of Scrupulosity. <em>Behaviour Research and Therapy, 40</em>(7), 825–838." },
    { id: "twenge2017", text: "Twenge, J. M. (2017). <em>iGen: Why today's super-connected kids are growing up less rebellious, more tolerant, less happy and completely unprepared for adulthood.</em> Atria Books." },
    { id: "rizzuto1979", text: "Rizzuto, A.-M. (1979). <em>The birth of the living God: A psychoanalytic study.</em> University of Chicago Press." },
    { id: "pargament1997", text: "Pargament, K. I. (1997). <em>The psychology of religion and coping: Theory, research, practice.</em> Guilford Press." },
];

export default function PsychologyPage() {
    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
            <div className="flex gap-10">
                <TableOfContents items={tocItems} />

                <main className="min-w-0 flex-1 max-w-3xl">
                    <FadeInSection>
                        <SectionHeading title="Tâm Lý Học Tôn Giáo" subtitle="Chấn thương, lo âu và bối rối lương tâm" />
                    </FadeInSection>

                    <FadeInSection>
                        <p className="text-charcoal/80 leading-relaxed mb-12 text-center max-w-2xl mx-auto font-body">
                            Sự tin tưởng không chỉ là vấn đề tâm linh mà còn liên quan mật thiết đến cấu trúc tâm lý. Kenneth Pargament (1997) chỉ ra rằng mối quan hệ giữa tôn giáo và sức khỏe tâm thần mang tính phức hợp tôn giáo có thể vừa là nguồn chữa lành, vừa là nguồn đau khổ tùy thuộc vào cách cá nhân trải nghiệm Thiên Chúa.
                        </p>
                    </FadeInSection>

                    {/* 5.1 Trauma */}
                    <section id="trauma">
                        <FadeInSection>
                            <div className="bg-white dark:bg-parchment rounded-2xl border border-gold/15 p-6 sm:p-10 shadow-sm mb-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-royal/5 flex items-center justify-center">
                                        <HeartCrack className="w-6 h-6 text-royal" />
                                    </div>
                                    <h3 className="font-heading text-xl font-semibold text-royal">Chấn Thương và Hình Ảnh Thiên Chúa</h3>
                                </div>
                                <div className="space-y-4 text-charcoal/80 leading-relaxed font-body">
                                    <p>Những người trải qua chấn thương, đặc biệt là chấn thương gắn bó <em>(attachment trauma)</em> với cha mẹ, thường gặp khó khăn lớn trong việc tin Chúa. John Bowlby (1969), cha đẻ của lý thuyết gắn bó <em>(Attachment Theory)</em>, đã chứng minh rằng mô hình gắn bó thời thơ ấu ảnh hưởng sâu sắc đến khả năng thiết lập các mối quan hệ tin cậy trong suốt cuộc đời bao gồm cả mối quan hệ với Thiên Chúa.</p>

                                    <div className="bg-parchment/60 rounded-xl p-5">
                                        <h4 className="font-heading text-sm font-semibold text-royal uppercase tracking-wider mb-3">Cơ Chế Phóng Chiếu <em>(Projection)</em></h4>
                                        <p className="text-sm text-charcoal/70 leading-relaxed">Ana-María Rizzuto (1979) trong <em>The Birth of the Living God</em> đã chỉ ra rằng con người có xu hướng &ldquo;phóng chiếu&rdquo; hình ảnh người cha/mẹ trần thế lên Thiên Chúa. Nếu cha mẹ là người bạo hành, lạnh lùng, hoặc hay bỏ rơi, người đó sẽ vô thức hình dung Chúa cũng độc đoán, hay trừng phạt và không đáng tin. Kirkpatrick (2005) mở rộng lý thuyết này trong bối cảnh tôn giáo và cho thấy rằng kiểu gắn bó bất an <em>(insecure attachment)</em> tương quan mạnh với hình ảnh Thiên Chúa đáng sợ.</p>
                                    </div>

                                    <div className="bg-parchment/60 rounded-xl p-5">
                                        <h4 className="font-heading text-sm font-semibold text-royal uppercase tracking-wider mb-3">Dữ liệu nghiên cứu</h4>
                                        <div className="grid sm:grid-cols-2 gap-3">
                                            <div className="bg-white dark:bg-parchment rounded-lg p-3 border border-gold/10">
                                                <p className="text-2xl font-heading font-bold text-royal">72%</p>
                                                <p className="text-xs text-charcoal/50 mt-1">Người có gắn bó an toàn với cha mẹ có xu hướng hình dung Thiên Chúa là Đấng yêu thương và đáng tin cậy (Granqvist & Kirkpatrick, 2010).</p>
                                            </div>
                                            <div className="bg-white dark:bg-parchment rounded-lg p-3 border border-gold/10">
                                                <p className="text-2xl font-heading font-bold text-royal">2.5×</p>
                                                <p className="text-xs text-charcoal/50 mt-1">Người có trải nghiệm bất lợi thời thơ ấu <em>(ACEs)</em> có nguy cơ cao gấp 2.5 lần bỏ đạo khi trưởng thành (Pargament, 1997).</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-royal/5 rounded-xl p-5 border border-royal/10">
                                        <h4 className="font-heading text-sm font-semibold text-gold uppercase tracking-wider mb-2 flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Hướng Chữa Lành</h4>
                                        <p className="text-sm text-charcoal/70 leading-relaxed">Quá trình &ldquo;học cách tin tưởng&rdquo; đồng nghĩa với việc &ldquo;giải cấu trúc&rdquo; hình ảnh sai lệch về Chúa và tái xây dựng hình ảnh Thiên Chúa đích thực: Người Cha nhân hậu, Đấng Chăn Chiên kiên nhẫn. Điều này đòi hỏi sự kiên nhẫn và đôi khi cần sự hỗ trợ của trị liệu tâm lý chuyên nghiệp <em>(psychotherapy)</em> kết hợp với linh hướng <em>(spiritual direction)</em>một phương pháp mà Pargament (1997) gọi là &ldquo;tích hợp tâm lý-tâm linh&rdquo; <em>(psycho-spiritual integration)</em>.</p>
                                    </div>
                                </div>
                            </div>
                        </FadeInSection>
                    </section>

                    {/* 5.2 Scrupulosity */}
                    <section id="scrupulosity">
                        <FadeInSection>
                            <div className="bg-white dark:bg-parchment rounded-2xl border border-gold/15 p-6 sm:p-10 shadow-sm mb-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-royal/5 flex items-center justify-center">
                                        <AlertTriangle className="w-6 h-6 text-royal" />
                                    </div>
                                    <h3 className="font-heading text-xl font-semibold text-royal">Bối Rối Lương Tâm <em>(Scrupulosity / Religious OCD)</em></h3>
                                </div>
                                <div className="space-y-4 text-charcoal/80 leading-relaxed font-body">
                                    <p>Bối rối lương tâm <em>(scrupulosity)</em> được phân loại trong DSM-5 (APA, 2013) như một biểu hiện phụ của Rối loạn Ám ảnh Cưỡng chế <em>(OCD)</em>. Người mắc chứng này bị ám ảnh bởi tội lỗi, luôn sợ mình phạm tội trọng, sợ Chúa trừng phạt vì những sai sót nhỏ nhặt.</p>
                                    <p>Abramowitz và cộng sự (2002) phát triển thang đo Penn Inventory of Scrupulosity và phát hiện rằng 5–33% bệnh nhân OCD có triệu chứng tôn giáo nổi bật, tùy thuộc vào bối cảnh văn hóa và tôn giáo.</p>

                                    <div className="grid sm:grid-cols-3 gap-3">
                                        <div className="bg-parchment/60 rounded-xl p-4">
                                            <p className="text-xs font-semibold text-gold uppercase tracking-wider mb-2">Triệu chứng</p>
                                            <p className="text-sm text-charcoal/60">Cầu nguyện lặp đi lặp lại, xưng tội liên tục về cùng một vấn đề, luôn bất an về ơn cứu độ, sợ hãi quá mức về phạm thánh.</p>
                                        </div>
                                        <div className="bg-parchment/60 rounded-xl p-4">
                                            <p className="text-xs font-semibold text-gold uppercase tracking-wider mb-2">Nguyên nhân</p>
                                            <p className="text-sm text-charcoal/60">Thiếu lòng tin vào lòng thương xót. Tìm an toàn nơi sự hoàn hảo bản thân thay vì công nghiệp Đức Kitô. Hình ảnh Chúa méo mó (Rizzuto, 1979).</p>
                                        </div>
                                        <div className="bg-royal/5 rounded-xl p-4 border border-royal/10">
                                            <p className="text-xs font-semibold text-royal uppercase tracking-wider mb-2">Giải pháp</p>
                                            <p className="text-sm text-charcoal/60">Liệu pháp CBT/ERP <em>(Exposure and Response Prevention)</em> kết hợp liệu pháp đức tin: tập chấp nhận sự không chắc chắn (Abramowitz et al., 2002).</p>
                                        </div>
                                    </div>
                                    <ScriptureBlock verse="Lạy Chúa, con không chắc mình có làm đúng hoàn toàn không, nhưng con tin vào Lòng Thương Xót của Ngài hơn là sự hoàn hảo của con." source="Lời nguyện chữa lành" />
                                </div>
                            </div>
                        </FadeInSection>
                    </section>

                    {/* 5.3 Digital Anxiety */}
                    <section id="digital">
                        <FadeInSection>
                            <div className="bg-white dark:bg-parchment rounded-2xl border border-gold/15 p-6 sm:p-10 shadow-sm mb-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-royal/5 flex items-center justify-center">
                                        <Smartphone className="w-6 h-6 text-royal" />
                                    </div>
                                    <h3 className="font-heading text-xl font-semibold text-royal">Lo Âu Trong Thời Đại Số</h3>
                                </div>
                                <div className="space-y-4 text-charcoal/80 leading-relaxed font-body">
                                    <p>Jean Twenge (2017), trong nghiên cứu về thế hệ iGen, chỉ ra rằng thời đại kỹ thuật số tạo ra sự so sánh và ghen tị ở mức chưa từng có. Khi nhìn thấy cuộc sống &ldquo;hoàn hảo&rdquo; của người khác trên mạng xã hội, người tín hữu dễ nảy sinh nghi ngờ về sự tốt lành của Chúa đối với mình.</p>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        <div className="bg-parchment/60 rounded-xl p-5">
                                            <h4 className="font-heading text-sm font-semibold text-gold uppercase tracking-wider mb-2">Tác động</h4>
                                            <p className="text-sm text-charcoal/70 leading-relaxed">Twenge (2017) ghi nhận tỷ lệ lo âu và trầm cảm ở thanh thiếu niên tăng 31% trong giai đoạn 2010–2015, song song với sự phổ biến của smartphone. Điều này ảnh hưởng trực tiếp đến khả năng dành thời gian tĩnh lặng điều kiện tiên quyết cho đời sống đức tin.</p>
                                        </div>
                                        <div className="bg-parchment/60 rounded-xl p-5">
                                            <h4 className="font-heading text-sm font-semibold text-gold uppercase tracking-wider mb-2">Thực Hành</h4>
                                            <p className="text-sm text-charcoal/70 leading-relaxed">&ldquo;Cai nghiện kỹ thuật số&rdquo; <em>(Digital Fasting)</em> để dành không gian cho sự tĩnh lặng. Chuyển từ &ldquo;kết nối ảo&rdquo; sang &ldquo;kết nối thực&rdquo; với Chúa qua cầu nguyện, Lectio Divina, và thinh lặng nội tâm.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </FadeInSection>
                    </section>

                    <SectionDivider />

                    <FadeInSection>
                        <div className="text-center">
                            <Brain className="w-8 h-8 text-gold/40 mx-auto mb-4" />
                            <p className="font-heading text-lg text-charcoal/50 italic max-w-xl mx-auto">
                                Những tổn thương tâm lý có thể làm méo mó khả năng tin cậy Chúa nhưng ân sủng của Ngài đủ sức chữa lành mọi vết thương.
                            </p>
                        </div>
                    </FadeInSection>

                    {/* APA References */}
                    <ApaReferences references={references} />
                </main>
            </div>
        </div>
    );
}
