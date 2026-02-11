"use client";

import { BookOpen } from "lucide-react";
import FadeInSection from "@/components/FadeInSection";
import SectionDivider from "@/components/SectionDivider";
import TableOfContents from "@/components/TableOfContents";
import ApaReferences from "@/components/ApaReferences";

const tocItems = [
    { id: "context", label: "Bối cảnh hiện đại", level: 2 },
    { id: "statistics", label: "Số liệu thống kê", level: 2 },
    { id: "scope", label: "Phạm vi nghiên cứu", level: 2 },
    { id: "methodology", label: "Phương pháp luận", level: 2 },
    { id: "question", label: "Câu hỏi nghiên cứu", level: 2 },
];

const references = [
    { id: "pew2018", text: "Pew Research Center. (2018). <em>The age gap in religion around the world.</em> Pew Research Center's Religion & Public Life Project." },
    { id: "taylor2007", text: "Taylor, C. (2007). <em>A secular age.</em> Harvard University Press." },
    { id: "benedict2007", text: "Bênêđíctô XVI. (2007). <em>Spe Salvi</em> [Thông điệp về niềm hy vọng Kitô giáo]. Libreria Editrice Vaticana." },
    { id: "gallup2023", text: "Gallup. (2023). <em>Religion.</em> Gallup Historical Trends.", url: "https://news.gallup.com/poll/1690/religion.aspx" },
    { id: "berger1967", text: "Berger, P. L. (1967). <em>The sacred canopy: Elements of a sociological theory of religion.</em> Doubleday." },
    { id: "ccc", text: "Giáo Hội Công Giáo. (1992). <em>Sách Giáo Lý Của Hội Thánh Công Giáo</em> (số 142–175). Libreria Editrice Vaticana." },
    { id: "win2012", text: "WIN-Gallup International. (2012). <em>Global Index of Religiosity and Atheism.</em> WIN-Gallup International Association." },
];

export default function IntroductionPage() {
    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
            <div className="flex gap-10">
                <TableOfContents items={tocItems} />

                <main className="min-w-0 flex-1 max-w-3xl">
                    <FadeInSection>
                        <div className="flex items-center gap-3 mb-2">
                            <BookOpen className="w-6 h-6 text-gold" />
                            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-royal">
                                Dẫn Nhập
                            </h1>
                        </div>
                        <p className="text-charcoal/50 font-body text-sm mb-10 ml-9">
                            Khủng hoảng niềm tin trong thời đại bất định
                        </p>
                    </FadeInSection>

                    {/* 1.1 Context */}
                    <section id="context">
                        <FadeInSection>
                            <h2 className="font-heading text-xl font-semibold text-royal mb-4">
                                Bối Cảnh Văn Hóa Xã Hội Đương Đại
                            </h2>
                            <div className="space-y-4 text-charcoal/80 leading-relaxed font-body">
                                <p>
                                    Trong bối cảnh văn hóa và xã hội đương đại, khái niệm &ldquo;tin tưởng vào Thiên Chúa&rdquo; đang đối diện với những thách thức chưa từng có. Sự phát triển vũ bão của khoa học kỹ thuật, sự lên ngôi của chủ nghĩa thế tục <em>(secularism)</em>, và đặc biệt là những biến động khôn lường của thời cuộc từ đại dịch toàn cầu, khủng hoảng kinh tế đến sự sụp đổ của các cấu trúc xã hội đã đẩy con người vào một trạng thái âu lo hiện sinh sâu sắc (Taylor, 2007).
                                </p>
                                <p>
                                    Charles Taylor, trong tác phẩm <em>A Secular Age</em> (2007), đã mô tả sự chuyển biến từ một xã hội mà trong đó &ldquo;tin vào Thiên Chúa là điều không thể tranh cãi&rdquo; sang một xã hội mà &ldquo;đức tin chỉ là một lựa chọn trong vô vàn lựa chọn&rdquo;. Peter Berger (1967) gọi hiện tượng này là &ldquo;sự sụp đổ của vòm trời thiêng liêng&rdquo; <em>(the collapse of the sacred canopy)</em> khi các thể chế tôn giáo không còn cung cấp được khung ý nghĩa bao trùm cho toàn xã hội.
                                </p>
                                <p>
                                    Tin tưởng, vốn dĩ là một hành vi tự nhiên của tâm hồn hướng về Đấng Tối Cao, nay trở thành một cuộc vật lộn cam go giữa lý trí và đức tin, giữa những bằng chứng hữu hình của đau khổ và lời hứa vô hình của sự cứu rỗi. Đức Bênêđíctô XVI (2007) đã nhận định trong thông điệp <em>Spe Salvi</em> rằng niềm hy vọng Kitô giáo không phải là sự lạc quan ngây thơ, mà là một sự chắc chắn dựa trên bản tính của Thiên Chúa Đấng trung thành.
                                </p>
                            </div>
                        </FadeInSection>
                    </section>

                    <SectionDivider />

                    {/* 1.2 Statistics */}
                    <section id="statistics">
                        <FadeInSection>
                            <h2 className="font-heading text-xl font-semibold text-royal mb-4">
                                Số Liệu Thống Kê Toàn Cầu
                            </h2>
                            <div className="space-y-4 text-charcoal/80 leading-relaxed font-body">
                                <p>
                                    Các khảo sát quốc tế cho thấy xu hướng suy giảm niềm tin tôn giáo đang diễn ra trên phạm vi toàn cầu, đặc biệt ở các nước phương Tây:
                                </p>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="bg-white dark:bg-parchment rounded-xl border border-gold/15 p-5 shadow-sm">
                                        <p className="text-3xl font-heading font-bold text-royal mb-1">36%</p>
                                        <p className="text-xs text-gold font-semibold uppercase tracking-wider mb-2">Người Mỹ &ldquo;không tôn giáo&rdquo;</p>
                                        <p className="text-xs text-charcoal/50">Tỷ lệ người Mỹ tự nhận &ldquo;không thuộc tôn giáo nào&rdquo; <em>(religious &ldquo;nones&rdquo;)</em> đã tăng từ 16% (2007) lên 29% (2021) theo Pew Research, và đạt 36% năm 2023 theo khảo sát Gallup (Gallup, 2023).</p>
                                    </div>
                                    <div className="bg-white dark:bg-parchment rounded-xl border border-gold/15 p-5 shadow-sm">
                                        <p className="text-3xl font-heading font-bold text-royal mb-1">59%</p>
                                        <p className="text-xs text-gold font-semibold uppercase tracking-wider mb-2">Thế giới tự nhận &ldquo;có tôn giáo&rdquo;</p>
                                        <p className="text-xs text-charcoal/50">Theo WIN-Gallup International (2012), chỉ 59% dân số thế giới tự nhận là &ldquo;có tôn giáo&rdquo;, giảm đáng kể so với thập niên trước. Khoảng cách thế hệ về tôn giáo đang ngày càng rộng (Pew, 2018).</p>
                                    </div>
                                </div>
                                <p>
                                    Tuy nhiên, sự suy giảm về thể chế tôn giáo không đồng nghĩa với sự biến mất của nhu cầu tâm linh. Nhiều nghiên cứu chỉ ra rằng con người hiện đại vẫn khao khát ý nghĩa, kết nối và siêu việt nhưng tìm kiếm nó qua những con đường khác nhau.
                                </p>
                            </div>
                        </FadeInSection>
                    </section>

                    <SectionDivider />

                    {/* 1.3 Scope */}
                    <section id="scope">
                        <FadeInSection>
                            <h2 className="font-heading text-xl font-semibold text-royal mb-4">
                                Phạm Vi và Mục Đích Nghiên Cứu
                            </h2>
                            <div className="space-y-4 text-charcoal/80 leading-relaxed font-body">
                                <p>
                                    Báo cáo này không chỉ dừng lại ở việc định nghĩa niềm tin dưới góc độ giáo lý, mà còn đi sâu phân tích cơ chế vận hành của lòng tin cậy trong tâm lý con người, những rào cản tinh thần do chấn thương <em>(trauma)</em> và lo âu <em>(anxiety)</em> gây ra, cũng như cung cấp một lộ trình thực hành tâm linh cụ thể dựa trên kho tàng khôn ngoan của Kitô giáo.
                                </p>
                                <div className="bg-parchment/60 rounded-xl p-5 border border-gold/10">
                                    <h3 className="font-heading text-sm font-semibold text-royal uppercase tracking-wider mb-3">Cấu trúc báo cáo</h3>
                                    <ol className="text-sm text-charcoal/70 space-y-2 list-decimal list-inside">
                                        <li><strong>Nền tảng thần học</strong> Bản chất hữu thể học và tam giác nền tảng (Chương 2–3)</li>
                                        <li><strong>Đau khổ và im lặng</strong> Hiện tượng luận về đêm tối tâm hồn (Chương 4)</li>
                                        <li><strong>Tâm lý học tôn giáo</strong> Chấn thương, OCD, và thời đại số (Chương 5)</li>
                                        <li><strong>Chứng nhân Kinh Thánh</strong> Các mẫu hình sống động (Chương 6)</li>
                                        <li><strong>Thực hành tâm linh</strong> Lectio Divina, cầu nguyện, và đức tin hành động (Chương 7–9)</li>
                                    </ol>
                                </div>
                            </div>
                        </FadeInSection>
                    </section>

                    <SectionDivider />

                    {/* 1.4 Methodology */}
                    <section id="methodology">
                        <FadeInSection>
                            <h2 className="font-heading text-xl font-semibold text-royal mb-4">
                                Phương Pháp Luận
                            </h2>
                            <div className="space-y-4 text-charcoal/80 leading-relaxed font-body">
                                <p>
                                    Nghiên cứu sử dụng phương pháp tổng hợp liên ngành <em>(interdisciplinary synthesis)</em>, kết hợp:
                                </p>
                                <div className="grid sm:grid-cols-3 gap-3">
                                    <div className="bg-white dark:bg-parchment rounded-xl border border-gold/15 p-4 shadow-sm text-center">
                                        <p className="font-heading text-sm font-semibold text-royal mb-1">Thần học hệ thống</p>
                                        <p className="text-xs text-charcoal/50">Giáo Lý Công Giáo, Thánh Kinh, Huấn quyền</p>
                                    </div>
                                    <div className="bg-white dark:bg-parchment rounded-xl border border-gold/15 p-4 shadow-sm text-center">
                                        <p className="font-heading text-sm font-semibold text-royal mb-1">Tâm lý học</p>
                                        <p className="text-xs text-charcoal/50">Lý thuyết gắn bó, CBT, tâm lý học tôn giáo</p>
                                    </div>
                                    <div className="bg-white dark:bg-parchment rounded-xl border border-gold/15 p-4 shadow-sm text-center">
                                        <p className="font-heading text-sm font-semibold text-royal mb-1">Tu đức học</p>
                                        <p className="text-xs text-charcoal/50">Truyền thống Cát-minh, I-Nhã, Phan-xi-cô</p>
                                    </div>
                                </div>
                                <p>
                                    Nguồn dữ liệu bao gồm Sách Giáo Lý Hội Thánh Công Giáo (số 142–175, về đức tin), các tác phẩm thần học của Ratzinger/Bênêđíctô XVI, nghiên cứu tâm lý tôn giáo đương đại, và các khảo sát xã hội học tôn giáo quốc tế (Pew Research Center, Gallup).
                                </p>
                            </div>
                        </FadeInSection>
                    </section>

                    <SectionDivider />

                    {/* 1.5 Central Question */}
                    <section id="question">
                        <FadeInSection>
                            <h2 className="font-heading text-xl font-semibold text-royal mb-4">
                                Câu Hỏi Nghiên Cứu Trung Tâm
                            </h2>
                            <blockquote className="scripture-block rounded-r-lg">
                                <p>Làm thế nào để con người hiện đại có thể tái thiết lập mối tương quan tin cậy với Thiên Chúa giữa một thế giới đầy rẫy sự im lặng và khổ đau?</p>
                            </blockquote>
                            <p className="text-charcoal/60 text-sm mt-4 font-body leading-relaxed">
                                Câu hỏi này không chỉ mang tính thần học thuần túy mà còn liên quan đến tâm lý học, xã hội học và triết học hiện sinh. Báo cáo sẽ tìm cách trả lời từ nhiều góc độ, với mục đích cung cấp cho người đọc cả nền tảng lý thuyết lẫn phương pháp thực hành cụ thể.
                            </p>
                        </FadeInSection>
                    </section>

                    {/* APA References */}
                    <ApaReferences references={references} />
                </main>
            </div>
        </div>
    );
}
