"use client";

import FadeInSection from "@/components/FadeInSection";
import SectionDivider from "@/components/SectionDivider";
import SectionHeading from "@/components/SectionHeading";
import TableOfContents from "@/components/TableOfContents";
import ApaReferences from "@/components/ApaReferences";
import { Eye, Flame, Heart, Moon, Shield } from "lucide-react";

const tocItems = [
    { id: "silence", label: "Sự im lặng của Thiên Chúa", level: 2 },
    { id: "darknight", label: "Đêm tối tâm hồn", level: 2 },
    { id: "reminders", label: "Bốn lời nhắc nhở", level: 2 },
];

const references = [
    { id: "john-cross", text: "Gioan Thánh Giá. (1578–1585). <em>Đêm tối tâm hồn</em> [La Noche Oscura]. Trong <em>Toàn tập Gioan Thánh Giá</em>, (K. Kavanaugh & O. Rodriguez dịch). ICS Publications." },
    { id: "moltmann1974", text: "Moltmann, J. (1974). <em>The crucified God: The cross of Christ as the foundation and criticism of Christian theology.</em> SCM Press." },
    { id: "soelle1975", text: "Sölle, D. (1975). <em>Suffering</em> (E. R. Kalin dịch). Fortress Press." },
    { id: "nouwen1972", text: "Nouwen, H. J. M. (1972). <em>The wounded healer: Ministry in contemporary society.</em> Doubleday." },
    { id: "teresa2007", text: "Têrêsa Calcutta, Mẹ. (2007). <em>Come be my light: The private writings of the Saint of Calcutta</em> (B. Kolodiejchuk biên tập). Doubleday." },
    { id: "ccc-evil", text: "Giáo Hội Công Giáo. (1992). <em>Sách Giáo Lý Của Hội Thánh Công Giáo</em> (số 309–314, về sự dữ và Quan Phòng). Libreria Editrice Vaticana." },
    { id: "frankl1946", text: "Frankl, V. E. (1946). <em>Man's search for meaning</em> [Con người đi tìm ý nghĩa]. Beacon Press." },
    { id: "lewis1940", text: "Lewis, C. S. (1940). <em>The problem of pain</em> [Vấn nạn đau khổ]. Geoffrey Bles." },
];

export default function SufferingPage() {
    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
            <div className="flex gap-10">
                <TableOfContents items={tocItems} />

                <main className="min-w-0 flex-1 max-w-3xl">
                    <FadeInSection>
                        <div className="flex items-center gap-3 mb-2">
                            <Moon className="w-6 h-6 text-gold" />
                            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-royal dark:text-white">
                                Đau Khổ và Sự Im Lặng
                            </h1>
                        </div>
                        <p className="text-charcoal/50 dark:text-white/50 font-body text-sm mb-10 ml-9">
                            Hiện tượng luận về đêm tối tâm hồn
                        </p>
                    </FadeInSection>

                    {/* 4.1 The Silence */}
                    <section id="silence">
                        <FadeInSection>
                            <h2 className="font-heading text-xl font-semibold text-royal dark:text-white mb-4">
                                Sự Im Lặng: Mầu Nhiệm và Lời Mời Gọi
                            </h2>
                            <div className="space-y-4 text-charcoal/80 dark:text-white/70 leading-relaxed font-body">
                                <p>
                                    Trong lịch sử cứu độ, sự im lặng của Thiên Chúa không phải là sự vắng mặt <em>(absence)</em> mà là một dạng hiện diện ẩn giấu. Jürgen Moltmann (1974), trong <em>The Crucified God</em>, lập luận rằng Thiên Chúa không đứng ngoài đau khổ của con người Ngài ở trong đó. Thập giá là bằng chứng: Thiên Chúa chịu đau khổ <em>cùng với</em> và <em>vì</em> con người.
                                </p>

                                <div className="bg-white dark:bg-parchment rounded-xl border border-gold/15 p-5 shadow-sm transition-colors">
                                    <h4 className="font-heading text-base text-royal dark:text-gold font-semibold mb-3 flex items-center gap-2">
                                        <Flame className="w-4 h-4" /> Tiếng Kêu Của Đức Giêsu
                                    </h4>
                                    <p className="text-charcoal/70 dark:text-white/60 text-sm leading-relaxed">
                                        Trên thập giá, Chúa Giêsu đã thốt lên: &ldquo;Lạy Chúa, lạy Chúa, tại sao Ngài bỏ rơi con?&rdquo; (Mt 27:46). Đây không chỉ là sự đồng cảm với nỗi đau nhân loại theo Moltmann (1974), đây là sự <em>đồng-chịu-khổ</em> <em>(com-passion)</em> theo nghĩa nguyên thủy nhất. Chúa Giêsu đã đi vào tận cùng của sự im lặng, sự cô đơn và cảm giác bị ruồng bỏ để thánh hóa nó.
                                    </p>
                                    <p className="text-charcoal/70 dark:text-white/60 text-sm leading-relaxed mt-3">
                                        Sự im lặng của Chúa Cha trong ngày Thứ Sáu Tuần Thánh không phải là sự dửng dưng, mà là theo cách diễn đạt của Dorothee Sölle (1975)&ldquo;sự thai nghén cho sự bùng nổ của sự sống vào ngày Phục Sinh.&rdquo;
                                    </p>
                                </div>

                                <p>
                                    Đôi khi Chúa im lặng để mời gọi chúng ta trưởng thành hơn. Nếu Chúa luôn trả lời tức thì, đức tin của ta sẽ mãi là đứa trẻ dựa dẫm. C. S. Lewis (1940) viết rằng đau khổ là &ldquo;chiếc loa phóng thanh của Thiên Chúa để đánh thức một thế giới điếc lác.&rdquo; Sự im lặng buộc ta phải tìm kiếm Ngài sâu hơn, thanh lọc động cơ tìm Chúa tìm Chúa vì Chúa, hay tìm Chúa vì quà tặng của Ngài?
                                </p>

                                <p>
                                    Viktor Frankl (1946), dựa trên kinh nghiệm sống sót tại trại tập trung Auschwitz, khẳng định rằng con người có thể chịu đựng bất kỳ &ldquo;thế nào&rdquo; nếu có một &ldquo;tại sao&rdquo;. Đức tin cung cấp chiều kích &ldquo;tại sao&rdquo; siêu việt đó.
                                </p>
                            </div>
                        </FadeInSection>
                    </section>

                    <SectionDivider />

                    {/* 4.2 Dark Night */}
                    <section id="darknight">
                        <FadeInSection>
                            <h2 className="font-heading text-xl font-semibold text-royal dark:text-white mb-4 flex items-center gap-2">
                                <Eye className="w-5 h-5 text-gold" /> Đêm Tối Của Tâm Hồn
                            </h2>
                            <p className="text-charcoal/50 dark:text-white/50 text-sm italic mb-4 font-body ml-9">
                                The Dark Night of the Soul Thánh Gioan Thánh Giá (Juan de la Cruz, 1542–1591)
                            </p>
                            <div className="space-y-4 text-charcoal/80 dark:text-white/70 leading-relaxed font-body">
                                <p>
                                    Thánh Gioan Thánh Giá (1578–1585) phân biệt hai giai đoạn thanh luyện. Mẹ Têrêsa Calcutta (1910–1997) đã trải qua đêm tối tinh thần kéo dài gần 50 năm điều chỉ được tiết lộ sau khi Mẹ qua đời qua các thư từ riêng tư (Teresa, 2007). Dù không cảm nhận được sự hiện diện của Chúa, Mẹ vẫn phục vụ người nghèo với lòng yêu thương phi thường.
                                </p>

                                <div className="grid sm:grid-cols-2 gap-4 my-6">
                                    {/* Dark Night of the Senses */}
                                    <div className="bg-white dark:bg-parchment rounded-xl border border-gold/15 p-5 shadow-sm transition-colors hover:border-gold/30">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold font-heading text-sm font-bold">I</div>
                                            <h4 className="font-heading text-base text-royal dark:text-white/90 font-semibold">Đêm Tối Giác Quan</h4>
                                        </div>
                                        <div className="space-y-3 text-sm text-charcoal/60 dark:text-white/50 font-body">
                                            <div>
                                                <p className="text-gold font-medium text-xs uppercase tracking-wider mb-1">Hiện tượng</p>
                                                <p>Người tín hữu mất đi mọi sự an ủi, hứng thú trong việc cầu nguyện và các việc đạo đức.</p>
                                            </div>
                                            <div>
                                                <p className="text-gold font-medium text-xs uppercase tracking-wider mb-1">Mục đích</p>
                                                <p>Chúa &ldquo;cai sữa&rdquo; cho linh hồn, rèn luyện yêu mến Chúa bằng ý chí thuần túy.</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Dark Night of the Spirit */}
                                    <div className="bg-white dark:bg-parchment rounded-xl border border-gold/15 p-5 shadow-sm transition-colors hover:border-gold/30">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold font-heading text-sm font-bold">II</div>
                                            <h4 className="font-heading text-base text-royal dark:text-white/90 font-semibold">Đêm Tối Tinh Thần</h4>
                                        </div>
                                        <div className="space-y-3 text-sm text-charcoal/60 dark:text-white/50 font-body">
                                            <div>
                                                <p className="text-gold font-medium text-xs uppercase tracking-wider mb-1">Hiện tượng</p>
                                                <p>Linh hồn cảm thấy bị Chúa từ bỏ hoàn toàn, nghi ngờ về ơn cứu độ.</p>
                                            </div>
                                            <div>
                                                <p className="text-gold font-medium text-xs uppercase tracking-wider mb-1">Mục đích</p>
                                                <p>Thanh luyện tận căn bản ngã <em>(ego)</em> để dọn chỗ cho sự kết hiệp trọn vẹn.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </FadeInSection>
                    </section>

                    <SectionDivider />

                    {/* 4.3 Four Reminders */}
                    <section id="reminders">
                        <FadeInSection>
                            <h2 className="font-heading text-xl font-semibold text-royal dark:text-white mb-6">
                                Bốn Lời Nhắc Nhở Khi Chúa Dường Như Im Lặng
                            </h2>

                            <div className="space-y-4">
                                {[
                                    {
                                        icon: Shield,
                                        title: "Thành Thật Với Chúa",
                                        content: "Đừng đeo mặt nạ đạo đức giả. Hãy như vua Đa-vít, dốc đổ nỗi lòng, sự giận dữ, thất vọng trước mặt Chúa (Tv 62:8). Sự than vãn (Lament) là một hình thức cầu nguyện tin tưởng sâu sắc Sölle (1975) gọi đây là \"sự phản kháng trong đức tin.\"",
                                    },
                                    {
                                        icon: Flame,
                                        title: "Nhận Biết Giá Trị Của Thử Thách",
                                        content: "Thử thách sinh ra sự kiên nhẫn và nghị lực (Rm 5:3-5). Đau khổ làm vỡ vỏ bọc cứng nhắc của bản ngã để ân sủng có thể thấm vào. Lewis (1940) viết: \"Thiên Chúa thì thầm trong niềm vui, nói bằng lương tâm, nhưng hét lên trong đau khổ.\"",
                                    },
                                    {
                                        icon: Heart,
                                        title: "Hướng Đến Tha Nhân",
                                        content: "Đau khổ giúp ta đồng cảm. Henri Nouwen (1972) trong The Wounded Healer viết rằng khi chính mình bị tổn thương, ta trở nên nhạy cảm hơn với nỗi đau của người khác và trở thành \"người chữa lành bị thương\".",
                                    },
                                    {
                                        icon: Eye,
                                        title: "Chúa Giêsu Thấu Hiểu",
                                        content: "Luôn nhớ rằng ta không thờ phượng một Thiên Chúa xa lạ với nỗi đau. Moltmann (1974) nhấn mạnh: Chúa Giêsu là \"Thiên Chúa bị đóng đinh\" (the crucified God).",
                                    },
                                ].map((item, i) => {
                                    const Icon = item.icon;
                                    return (
                                        <FadeInSection key={i} delay={i * 100}>
                                            <div className="flex gap-4 bg-white dark:bg-parchment rounded-xl border border-gold/15 p-5 shadow-sm transition-colors hover:border-gold/30">
                                                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                                                    <Icon className="w-5 h-5 text-gold" />
                                                </div>
                                                <div>
                                                    <h4 className="font-heading text-base text-royal dark:text-white/90 font-semibold mb-2">{item.title}</h4>
                                                    <p className="text-sm text-charcoal/70 dark:text-white/60 leading-relaxed font-body">{item.content}</p>
                                                </div>
                                            </div>
                                        </FadeInSection>
                                    );
                                })}
                            </div>

                            {/* Closing scripture */}
                            <div className="mt-12 bg-white dark:bg-parchment border border-gold/20 rounded-xl p-8 text-center shadow-sm">
                                <p className="font-heading text-lg sm:text-xl italic text-royal dark:text-white/90 leading-relaxed">
                                    &ldquo;Lạy Chúa, lạy Chúa, tại sao Ngài bỏ rơi con?&rdquo;
                                </p>
                                <p className="text-charcoal/50 dark:text-white/40 text-sm mt-3">Mt 27:46</p>
                                <p className="text-charcoal/70 dark:text-white/60 text-sm mt-4 max-w-xl mx-auto font-body">
                                    Sự im lặng của Chúa Cha trong ngày Thứ Sáu Tuần Thánh không phải là sự dửng dưng, mà là sự thai nghén cho sự bùng nổ của sự sống vào ngày Phục Sinh.
                                </p>
                            </div>
                        </FadeInSection>
                    </section>

                    <SectionDivider />

                    {/* APA References */}
                    <ApaReferences references={references} />
                </main>
            </div>
        </div>
    );
}
