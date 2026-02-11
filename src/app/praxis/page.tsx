"use client";

import SectionHeading from "@/components/SectionHeading";
import SectionDivider from "@/components/SectionDivider";
import ScriptureBlock from "@/components/ScriptureBlock";
import LectioDivinaGuide from "@/components/LectioDivinaGuide";
import FadeInSection from "@/components/FadeInSection";
import TableOfContents from "@/components/TableOfContents";
import ApaReferences from "@/components/ApaReferences";
import { BookMarked, Wind, Search, Compass, Target } from "lucide-react";

const tocItems = [
    { id: "traditions", label: "Linh đạo phó thác", level: 2 },
    { id: "caussade", label: "De Caussade", level: 3 },
    { id: "philippe", label: "Jacques Philippe", level: 3 },
    { id: "thuan", label: "ĐHY Nguyễn Văn Thuận", level: 3 },
    { id: "methods", label: "Phương pháp thực hành", level: 2 },
    { id: "lectio", label: "Lectio Divina", level: 3 },
    { id: "prayers", label: "Kinh nguyện", level: 3 },
    { id: "examen", label: "Phút hồi tâm", level: 3 },
    { id: "action", label: "Đức tin hành động", level: 2 },
    { id: "conclusion", label: "Kết luận", level: 2 },
];

const references = [
    { id: "caussade1741", text: "de Caussade, J.-P. (1741/1861). <em>L'Abandon à la Providence Divine</em> [Phó thác vào Sự Quan Phòng Thiên Chúa]. (J. Ramière biên tập, 1861). Librairie V. Lecoffre." },
    { id: "philippe2002", text: "Philippe, J. (2002). <em>Interior freedom</em> [Sự tự do nội tâm]. Scepter Publishers." },
    { id: "thuan2000", text: "Nguyễn Văn Thuận, F. X. (2000). <em>Đường hy vọng.</em> Nhà xuất bản Tôn Giáo." },
    { id: "guigo1150", text: "Guigo II. (khoảng 1150). <em>Scala Claustralium</em> [Thang tu đức]. Trong E. Colledge & J. Walsh (dịch), <em>The Ladder of Monks and Twelve Meditations</em> (1981). Cistercian Publications." },
    { id: "ignatius1548", text: "Ignatius Loyola. (1548). <em>Linh thao</em> [Exercitia Spiritualia]. (L. J. Puhl dịch, 1951). Loyola Press." },
    { id: "foucauld1897", text: "de Foucauld, C. (1897). <em>Méditations sur les passages des saints Évangiles</em> [Suy niệm các đoạn Tin Mừng]. Nouvelle Cité." },
    { id: "gaudiumetspes", text: "Công Đồng Vaticanô II. (1965). <em>Gaudium et Spes</em> [Hiến chế mục vụ về Giáo Hội trong thế giới ngày nay], số 22, 43. Acta Apostolicae Sedis, 58, 1025–1120." },
    { id: "benedict2007b", text: "Bênêđíctô XVI. (2007). <em>Spe Salvi</em> [Thông điệp về niềm hy vọng Kitô giáo], số 1–4. Libreria Editrice Vaticana." },
];

export default function PraxisPage() {
    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
            <div className="flex gap-10">
                <TableOfContents items={tocItems} />

                <main className="min-w-0 flex-1 max-w-3xl">
                    <FadeInSection>
                        <SectionHeading title="Thực Hành Tâm Linh" subtitle="Phương pháp cụ thể để biến lý thuyết thành sự sống" />
                    </FadeInSection>

                    {/* Section 7: Traditions */}
                    <section id="traditions">
                        <FadeInSection>
                            <h3 className="font-heading text-2xl font-bold text-royal mb-6">Linh Đạo Phó Thác</h3>
                        </FadeInSection>

                        {/* 7.1 de Caussade */}
                        <div id="caussade">
                            <FadeInSection>
                                <div className="bg-white dark:bg-parchment rounded-2xl border border-gold/15 p-6 sm:p-8 shadow-sm mb-6">
                                    <h4 className="font-heading text-lg font-semibold text-royal mb-3">Jean-Pierre de Caussade Bí Tích Giây Phút Hiện Tại</h4>
                                    <div className="space-y-4 text-charcoal/80 leading-relaxed font-body">
                                        <p>Jean-Pierre de Caussade (1675–1751), tu sĩ Dòng Tên người Pháp, đã phát triển nền linh đạo &ldquo;phó thác vào sự quan phòng&rdquo; <em>(Abandon à la Providence Divine)</em> mà ảnh hưởng sâu rộng cho đến ngày nay (de Caussade, 1741/1861). Cốt lõi giáo huấn của ông là: Thiên Chúa nói với chúng ta không chỉ qua Kinh Thánh, mà qua từng sự kiện xảy ra ngay bây giờ.</p>
                                        <div className="grid sm:grid-cols-2 gap-3 mb-4">
                                            <div className="bg-parchment/60 rounded-xl p-4">
                                                <p className="text-xs font-semibold text-gold uppercase tracking-wider mb-1">Tuân giữ tích cực</p>
                                                <p className="text-sm text-charcoal/60">Làm tròn bổn phận của đấng bậc mình trong giây phút hiện tại: công việc, trách nhiệm gia đình, bác ái với ý thức rằng đó là thánh ý Chúa cho ta lúc này.</p>
                                            </div>
                                            <div className="bg-parchment/60 rounded-xl p-4">
                                                <p className="text-xs font-semibold text-gold uppercase tracking-wider mb-1">Chấp nhận thụ động</p>
                                                <p className="text-sm text-charcoal/60">Đón nhận những gì xảy ra ngoài ý muốn bệnh tật, thất bại, hiểu lầm như là thánh ý Chúa gửi đến. De Caussade gọi đây là &ldquo;bí tích giây phút hiện tại&rdquo; <em>(Sacrament of the Present Moment)</em>.</p>
                                            </div>
                                        </div>
                                        <ScriptureBlock verse="Lạy Chúa, chính là Ngài! Nhận ra bàn tay Chúa đằng sau mọi bức màn của sự kiện đời thường." source="Jean-Pierre de Caussade, L'Abandon (1741)" />
                                    </div>
                                </div>
                            </FadeInSection>
                        </div>

                        {/* 7.2 Jacques Philippe */}
                        <div id="philippe">
                            <FadeInSection>
                                <div className="bg-white dark:bg-parchment rounded-2xl border border-gold/15 p-6 sm:p-8 shadow-sm mb-6">
                                    <h4 className="font-heading text-lg font-semibold text-royal mb-3">Jacques Philippe Sự Tự Do Nội Tâm</h4>
                                    <div className="space-y-4 text-charcoal/80 leading-relaxed font-body">
                                        <p>Jacques Philippe (sinh 1947), linh mục Cộng đoàn Bát Phúc, trong tác phẩm <em>Interior Freedom</em> (2002), khẳng định rằng chúng ta không thể kiểm soát những gì xảy ra bên ngoài, nhưng ta hoàn toàn tự do trong cách phản ứng lại chúng. Tin tưởng là chọn thái độ chấp nhận và dâng hiến thay vì phản kháng và cay đắng.</p>
                                        <div className="bg-royal/5 rounded-xl p-4 border border-royal/10">
                                            <p className="text-sm text-charcoal/70"><strong className="text-royal">Thước đo:</strong> Mức độ tin cậy được đo bằng mức độ bình an trong tâm hồn. Sự lo âu là dấu hiệu của việc muốn kiểm soát, trong khi bình an là dấu hiệu của sự phó thác (Philippe, 2002).</p>
                                        </div>
                                    </div>
                                </div>
                            </FadeInSection>
                        </div>

                        {/* 7.3 Cardinal Thuan */}
                        <div id="thuan">
                            <FadeInSection>
                                <div className="bg-white dark:bg-parchment rounded-2xl border border-gold/15 p-6 sm:p-8 shadow-sm mb-6">
                                    <h4 className="font-heading text-lg font-semibold text-royal mb-3">ĐHY Nguyễn Văn Thuận Hy Vọng Trong Tù Ngục</h4>
                                    <div className="space-y-4 text-charcoal/80 leading-relaxed font-body">
                                        <p>Đức Hồng Y Phanxicô Xaviê Nguyễn Văn Thuận (1928–2002), trong 13 năm tù ngục tại Việt Nam (1975–1988), đã phát triển nền linh đạo hy vọng sâu sắc được ghi lại trong tác phẩm <em>Đường Hy Vọng</em> (Nguyễn Văn Thuận, 2000). Ngài phân biệt sâu sắc giữa &ldquo;Công việc của Chúa&rdquo; và &ldquo;Chính Thiên Chúa&rdquo;. Khi vào tù, tất cả bị tước bỏ: giáo xứ, giáo phận, quyền hành. Ngài nhận ra tiếng Chúa mời gọi: &ldquo;Ta muốn con chọn Ta, chứ không phải công việc của Ta.&rdquo;</p>
                                        <p>Kinh nghiệm của Đức Hồng Y Thuận minh chứng cho điều Đức Bênêđíctô XVI (2007) viết trong <em>Spe Salvi</em>: niềm hy vọng Kitô giáo không phải là sự lạc quan chung chung, mà là sự gặp gỡ cá nhân với Đấng &ldquo;là chính Niềm Hy Vọng&rdquo;.</p>
                                        <ScriptureBlock verse="Tôi sẽ không chờ đợi. Tôi sẽ sống giây phút hiện tại và làm cho nó đầy tình thương." source="ĐHY Phanxicô Xaviê Nguyễn Văn Thuận, Đường Hy Vọng (2000)" />
                                    </div>
                                </div>
                            </FadeInSection>
                        </div>
                    </section>

                    <SectionDivider />

                    {/* Section 8: Methods */}
                    <section id="methods">
                        <FadeInSection>
                            <h3 className="font-heading text-2xl font-bold text-royal mb-2">Phương Pháp Thực Hành</h3>
                            <p className="text-charcoal/60 mb-8 font-body">Để biến lý thuyết thành sự sống, cần có những bài tập thực hành cụ thể, được thử nghiệm qua nhiều thế kỷ trong truyền thống linh đạo Kitô giáo.</p>
                        </FadeInSection>

                        {/* 8.1 Lectio Divina */}
                        <div id="lectio">
                            <FadeInSection>
                                <div className="mb-10">
                                    <div className="flex items-center gap-3 mb-4">
                                        <BookMarked className="w-6 h-6 text-gold" />
                                        <h4 className="font-heading text-xl font-semibold text-royal">Lectio Divina Lắng Nghe Để Tin Cậy</h4>
                                    </div>
                                    <p className="text-sm text-charcoal/60 mb-4 font-body">Phương pháp đọc và cầu nguyện với Kinh Thánh theo 4 bước cổ điển, bắt nguồn từ tu sĩ Guigo II (khoảng 1150) trong <em>Scala Claustralium</em> (Guigo, 1150/1981). Được Giáo hội gợi ý trong <em>Dei Verbum</em> và Tông huấn <em>Verbum Domini</em>.</p>
                                    <LectioDivinaGuide />
                                </div>
                            </FadeInSection>
                        </div>

                        {/* 8.2 Prayers */}
                        <div id="prayers">
                            <FadeInSection>
                                <div className="mb-10">
                                    <div className="flex items-center gap-3 mb-6">
                                        <Wind className="w-6 h-6 text-gold" />
                                        <h4 className="font-heading text-xl font-semibold text-royal">Kinh Nguyện Phó Thác</h4>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="bg-white dark:bg-parchment rounded-xl border border-gold/15 p-6">
                                            <p className="text-xs font-semibold text-gold uppercase tracking-wider mb-2">Kinh Trông Cậy</p>
                                            <p className="text-sm text-charcoal/70 italic leading-relaxed">&ldquo;Lạy Chúa con, con trông cậy vững vàng vì công nghiệp Đức Chúa Giêsu thì Chúa sẽ ban ơn cho con giữ đạo nên, ở đời này, cho ngày sau được lên thiên đàng, hưởng phúc đời đời.&rdquo;</p>
                                        </div>
                                        <div className="bg-white dark:bg-parchment rounded-xl border border-gold/15 p-6">
                                            <p className="text-xs font-semibold text-gold uppercase tracking-wider mb-2">Kinh Phó Dâng (Thánh Charles de Foucauld)</p>
                                            <p className="text-sm text-charcoal/70 italic leading-relaxed">&ldquo;Lạy Cha, con phó thác linh hồn con trong tay Cha. Xin Cha làm nơi con mọi sự đẹp ý Cha... Con sẵn sàng đón nhận tất cả, miễn là ý Cha được thực hiện nơi con.&rdquo;</p>
                                            <p className="text-xs text-charcoal/40 mt-2">- Charles de Foucauld (1858–1916), phong thánh năm 2022 (de Foucauld, 1897)</p>
                                        </div>
                                        <div className="bg-royal/5 rounded-xl border border-royal/10 p-6">
                                            <p className="text-xs font-semibold text-royal uppercase tracking-wider mb-2">Thực hành hơi thở</p>
                                            <p className="text-sm text-charcoal/70">Hít vào: <strong>&ldquo;Giêsu&rdquo;</strong> Thở ra: <strong>&ldquo;Con tín thác vào Chúa&rdquo;</strong>. Thực hành khi cảm thấy lo âu ập đến. Phương pháp cầu nguyện bằng hơi thở có nguồn gốc từ truyền thống hesychasm của Giáo hội Đông phương.</p>
                                        </div>
                                    </div>
                                </div>
                            </FadeInSection>
                        </div>

                        {/* 8.3 Examen */}
                        <div id="examen">
                            <FadeInSection>
                                <div className="mb-10">
                                    <div className="flex items-center gap-3 mb-6">
                                        <Search className="w-6 h-6 text-gold" />
                                        <h4 className="font-heading text-xl font-semibold text-royal">Phút Hồi Tâm (Examen)</h4>
                                    </div>
                                    <p className="text-charcoal/60 text-sm mb-4 italic font-body">Thực hành của Thánh Ignatius Loyola (1548), trong <em>Linh Thao</em> (<em>Exercitia Spiritualia</em>), số 43 (Ignatius, 1548/1951).</p>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {[
                                            { step: "1", title: "Tạ ơn", desc: "Nhận ra những ơn lành nhỏ bé trong ngày để thấy Chúa vẫn đang quan phòng." },
                                            { step: "2", title: "Xin ơn soi sáng", desc: "Xin Chúa cho thấy nơi nào mình đã tin cậy, nơi nào mình đã sợ hãi." },
                                            { step: "3", title: "Rà soát", desc: "Nhìn lại các sự kiện. Khi gặp khó khăn, tôi phản ứng thế nào? Lo lắng hay cầu nguyện?" },
                                            { step: "4", title: "Sám hối và Hy vọng", desc: "Xin lỗi vì sự thiếu tin cậy và hướng tới ngày mai với niềm phó thác mới." },
                                        ].map((item) => (
                                            <div key={item.step} className="bg-white dark:bg-parchment rounded-xl border border-gold/15 p-5 flex gap-4">
                                                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                                                    <span className="font-heading text-sm text-gold font-bold">{item.step}</span>
                                                </div>
                                                <div>
                                                    <p className="font-heading text-sm font-semibold text-royal mb-1">{item.title}</p>
                                                    <p className="text-xs text-charcoal/60 leading-relaxed">{item.desc}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </FadeInSection>
                        </div>
                    </section>

                    <SectionDivider />

                    {/* Section 9: Faith in Action */}
                    <section id="action">
                        <FadeInSection>
                            <h3 className="font-heading text-2xl font-bold text-royal mb-6">Đức Tin Trong Hành Động</h3>
                        </FadeInSection>

                        <FadeInSection>
                            <p className="text-charcoal/80 leading-relaxed mb-6 font-body">
                                Công Đồng Vaticanô II, trong Hiến chế <em>Gaudium et Spes</em> (số 43), nhấn mạnh rằng &ldquo;sự tách rời giữa đức tin và đời sống hằng ngày phải được coi là một trong những sai lầm nghiêm trọng nhất của thời đại chúng ta.&rdquo; Đức tin không chỉ là sự tĩnh lặng nội tâm mà phải hiện thực hóa trong hành động cụ thể.
                            </p>
                            <div className="grid sm:grid-cols-2 gap-4 mb-10">
                                <div className="bg-white dark:bg-parchment rounded-xl border border-gold/15 p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Compass className="w-5 h-5 text-gold" />
                                        <h4 className="font-heading text-base font-semibold text-royal">Ra Quyết Định</h4>
                                    </div>
                                    <p className="text-sm text-charcoal/70 leading-relaxed mb-3 font-body">Tin tưởng Chúa không có nghĩa là thụ động chờ đợi, mà là cộng tác với Chúa trong việc ra quyết định theo nguyên tắc &ldquo;Phân định Thần loại&rdquo; <em>(Discernment of Spirits)</em> của Thánh Ignatius (1548/1951).</p>
                                    <ol className="text-xs text-charcoal/60 space-y-1 list-decimal list-inside">
                                        <li>Cầu nguyện xin sự bình an</li>
                                        <li>Thu thập thông tin và sử dụng lý trí</li>
                                        <li>Tham vấn người khôn ngoan</li>
                                        <li>Lắng nghe lương tâm và sự bình an nội tâm</li>
                                    </ol>
                                </div>
                                <div className="bg-white dark:bg-parchment rounded-xl border border-gold/15 p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Target className="w-5 h-5 text-gold" />
                                        <h4 className="font-heading text-base font-semibold text-royal">Đời Sống Xã Hội</h4>
                                    </div>
                                    <p className="text-sm text-charcoal/70 leading-relaxed mb-3 font-body">Tin tưởng Chúa đồng nghĩa với việc không gian lận để đạt thành công. Phó thác sự đánh giá của người đời cho Chúa. <em>Gaudium et Spes</em> (số 22) dạy rằng con người &ldquo;chỉ tìm được chính mình qua việc thành tâm trao hiến bản thân.&rdquo;</p>
                                    <p className="text-xs text-charcoal/60 italic">Không sống để làm hài lòng mọi người mà sống trước sự hiện diện của Chúa <em>Coram Deo</em>.</p>
                                </div>
                            </div>
                        </FadeInSection>
                    </section>

                    {/* Conclusion (Section 10) */}
                    <section id="conclusion">
                        <FadeInSection>
                            <div className="bg-royal/5 rounded-2xl border border-royal/10 p-8 sm:p-10 text-center">
                                <h3 className="font-heading text-2xl font-bold text-royal mb-4">Kết Luận</h3>
                                <p className="text-charcoal/80 leading-relaxed mb-6 max-w-2xl mx-auto font-body">
                                    Học cách tin tưởng vào Thiên Chúa là một hành trình hoán cải liên lỉ, một cuộc &ldquo;di cư&rdquo; từ vùng đất của sự kiểm soát, sợ hãi và tự mãn sang miền đất hứa của sự tự do, bình an và phó thác. Đó không phải là liều thuốc giảm đau tức thời cho mọi vấn đề của cuộc sống, nhưng là chiếc neo vững chắc giữ cho con thuyền linh hồn không bị nhấn chìm giữa bão tố (Dt 6:19).
                                </p>
                                <ScriptureBlock
                                    verse="Ai tin tưởng vào Chúa thì vững vàng như núi Sion, không chuyển lay và muôn đời kiên vững."
                                    source="Thánh Vịnh 125:1"
                                />
                                <p className="font-heading text-lg text-royal/70 italic mt-6">
                                    &ldquo;Lạy Chúa, con tin, xin giúp lòng tin yếu kém của con&rdquo;
                                </p>
                                <p className="text-sm text-gold mt-1">- Mc 9:24</p>
                            </div>
                        </FadeInSection>
                    </section>

                    {/* APA References */}
                    <ApaReferences references={references} />
                </main>
            </div>
        </div>
    );
}
