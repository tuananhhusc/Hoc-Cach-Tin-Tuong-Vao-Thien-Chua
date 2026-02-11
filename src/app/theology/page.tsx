"use client";

import { Crown, Lightbulb, Heart } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import SectionDivider from "@/components/SectionDivider";
import ScriptureBlock from "@/components/ScriptureBlock";
import TheologicalCard from "@/components/TheologicalCard";
import FadeInSection from "@/components/FadeInSection";
import TableOfContents from "@/components/TableOfContents";
import ApaReferences from "@/components/ApaReferences";

const tocItems = [
    { id: "nature", label: "Bản chất đức tin", level: 2 },
    { id: "dialectic", label: "Tự nhiên vs. Siêu nhiên", level: 2 },
    { id: "combat", label: "Đức tin là cuộc chiến", level: 2 },
    { id: "pillars", label: "Tam giác nền tảng", level: 2 },
    { id: "sovereignty", label: "Chủ Quyền", level: 3 },
    { id: "wisdom", label: "Khôn Ngoan", level: 3 },
    { id: "love", label: "Tình Yêu", level: 3 },
];

const references = [
    { id: "ccc-faith", text: "Giáo Hội Công Giáo. (1992). <em>Sách Giáo Lý Của Hội Thánh Công Giáo</em> (số 142–175, 1814–1816). Libreria Editrice Vaticana." },
    { id: "benedict2005", text: "Bênêđíctô XVI. (2005). <em>Deus Caritas Est</em> [Thông điệp về tình yêu Kitô giáo], số 1. Libreria Editrice Vaticana." },
    { id: "pascal1670", text: "Pascal, B. (1670). <em>Pensées</em> [Suy tưởng], mục 277. Éditions Brunschvicg." },
    { id: "bridges1988", text: "Bridges, J. (1988). <em>Trusting God: Even when life hurts.</em> NavPress." },
    { id: "aquinas", text: "Thomas Aquinas. (1265–1274). <em>Summa Theologiae</em>, II-II, q. 1–16 [Về đức tin]. Leonine Edition." },
    { id: "ratzinger2004", text: "Ratzinger, J. (2004). <em>Introduction to Christianity</em> (2nd ed.). Ignatius Press." },
    { id: "vatican2-dv", text: "Công Đồng Vaticanô II. (1965). <em>Dei Verbum</em> [Hiến chế tín lý về Mạc Khải], số 5. Acta Apostolicae Sedis, 58, 817–835." },
    { id: "pieper1997", text: "Pieper, J. (1997). <em>Faith, hope, love.</em> Ignatius Press." },
];

export default function TheologyPage() {
    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
            <div className="flex gap-10">
                <TableOfContents items={tocItems} />

                <main className="min-w-0 flex-1 max-w-3xl">
                    <FadeInSection>
                        <SectionHeading
                            title="Bản Chất Hữu Thể Học và Thần Học Của Đức Tin"
                            subtitle="Vượt lên trên hành vi trí tuệ đơn thuần"
                        />
                    </FadeInSection>

                    {/* 2.1 */}
                    <section id="nature">
                        <FadeInSection>
                            <div className="mb-10">
                                <h3 className="font-heading text-xl font-semibold text-royal mb-4">
                                    Đức Tin: Vượt Lên Trên Hành Vi Trí Tuệ Đơn Thuần
                                </h3>
                                <div className="space-y-4 text-charcoal/80 leading-relaxed font-body">
                                    <p>
                                        Theo truyền thống thần học kinh viện, đặc biệt là Thánh Tôma Aquinô (<em>Summa Theologiae</em>, II-II, q. 1–16), đức tin <em>(fides)</em> không chỉ là sự &ldquo;đồng ý của trí khôn với chân lý được mặc khải&rdquo; mà còn là một nhân đức đối thần <em>(theological virtue)</em>tức là ân ban trực tiếp từ Thiên Chúa, giúp con người tham dự vào sự sống của Ngài (GLCG, số 1814).
                                    </p>
                                    <p>
                                        Sách Giáo Lý Hội Thánh Công Giáo (số 150) khẳng định: &ldquo;Đức tin trước hết là sự gắn bó bản thân của con người với Thiên Chúa. Đồng thời và không thể tách rời, đức tin là sự tự do đồng ý với toàn bộ chân lý mà Thiên Chúa đã mặc khải.&rdquo; Công Đồng Vaticanô II, trong Hiến chế <em>Dei Verbum</em> (số 5), mô tả đức tin như &ldquo;sự tuân phục hoàn toàn của lý trí và ý chí đối với Thiên Chúa, Đấng mặc khải.&rdquo;
                                    </p>
                                    <ScriptureBlock
                                        verse="Con tim có những lý lẽ mà lý trí không hề biết Le cœur a ses raisons que la raison ne connaît point"
                                        source="Blaise Pascal, Pensées (1670), mục 277"
                                    />
                                    <p>
                                        Tin tưởng vào Thiên Chúa, do đó, là một hành động mang tính tương quan <em>(relational act)</em>. Đó không phải là chấp nhận một hệ thống tư tưởng, mà là đi vào mối quan hệ với một Ngôi Vị. Joseph Ratzinger (2004) nhấn mạnh rằng: tin không phải là tin vào &ldquo;cái gì&rdquo; <em>(what)</em> mà là tin vào &ldquo;Ai&rdquo; <em>(Whom)</em>.
                                    </p>
                                    <ScriptureBlock
                                        verse="Ở khởi đầu của việc là người Kitô hữu không phải là một quyết định đạo đức hay một ý tưởng vĩ đại, mà là sự gặp gỡ với một biến cố, một Con Người."
                                        source="Đức Bênêđíctô XVI, Deus Caritas Est (2005), số 1"
                                    />
                                    <p>
                                        Sự tin tưởng này đòi hỏi một sự &ldquo;đáp trả&rdquo; <em>(response)</em> tự do trước mặc khải của Thiên Chúa. Thiên Chúa không áp đặt sự hiện diện của Ngài; Ngài mời gọi. Và đức tin chính là lời đáp trả &ldquo;Xin Vâng&rdquo; <em>(Fiat)</em> trước lời mời gọi đi vào hiệp thông sự sống đó (GLCG, số 160).
                                    </p>
                                </div>
                            </div>
                        </FadeInSection>
                    </section>

                    {/* 2.2 */}
                    <section id="dialectic">
                        <FadeInSection>
                            <div className="mb-10">
                                <h3 className="font-heading text-xl font-semibold text-royal mb-4">
                                    Sự Biện Chứng Giữa Đức Tin Tự Nhiên và Đức Tin Siêu Nhiên
                                </h3>
                                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                                    <div className="bg-white dark:bg-parchment rounded-xl border border-gold/15 p-6">
                                        <h4 className="font-heading text-sm font-semibold text-gold uppercase tracking-wider mb-3">
                                            Lòng Tin Tự Nhiên <em>(Natural Trust)</em>
                                        </h4>
                                        <p className="text-sm text-charcoal/70 leading-relaxed">
                                            Đây là nền tảng tâm lý của con người. Chúng ta tin bác sĩ khi khám bệnh, tin phi công khi đi máy bay, tin người thân trong gia đình. Lòng tin này dựa trên kinh nghiệm, bằng chứng và xác suất an toàn. Tuy nhiên, lòng tin này dễ vỡ vụn khi bằng chứng thay đổi hoặc khi con người phản bội. Theo Josef Pieper (1997), đây là nền tảng tự nhiên mà đức tin siêu nhiên xây dựng trên đó.
                                        </p>
                                    </div>
                                    <div className="bg-royal/5 rounded-xl border border-royal/15 p-6">
                                        <h4 className="font-heading text-sm font-semibold text-royal uppercase tracking-wider mb-3">
                                            Đức Tin Siêu Nhiên <em>(Supernatural Faith)</em>
                                        </h4>
                                        <p className="text-sm text-charcoal/70 leading-relaxed">
                                            Đây là ân ban <em>(donum)</em> của Thiên Chúa (GLCG, số 153), cho phép con người tin vào những điều không thấy và hy vọng vào những điều dường như không thể. Đức tin này không dựa trên sự đảm bảo của hoàn cảnh bên ngoài mà dựa trên chính bản tính trung thành <em>(fidelitas)</em> của Thiên Chúa. Thánh Tôma Aquinô gọi đây là <em>habitus fidei</em>một thói quen siêu nhiên được Chúa ban.
                                        </p>
                                    </div>
                                </div>
                                <p className="text-charcoal/80 leading-relaxed font-body">
                                    Sự chuyển dịch từ lòng tin tự nhiên sang đức tin siêu nhiên thường diễn ra trong lò lửa của thử thách, khi các điểm tựa tự nhiên (sức khỏe, tiền bạc, danh vọng) bị tước bỏ, buộc con người phải bám víu vào một thực tại siêu việt duy nhất là Thiên Chúa. Bridges (1988) gọi đây là &ldquo;cuộc thanh tẩy qua hoang mạc&rdquo;.
                                </p>
                            </div>
                        </FadeInSection>
                    </section>

                    {/* 2.3 */}
                    <section id="combat">
                        <FadeInSection>
                            <div className="mb-10">
                                <h3 className="font-heading text-xl font-semibold text-royal mb-4">
                                    Đức Tin Là Một Cuộc Chiến Đấu
                                </h3>
                                <div className="space-y-4 text-charcoal/80 leading-relaxed font-body">
                                    <p>
                                        Tin tưởng không phải là trạng thái tĩnh tại của sự bình an không xao động. Ngược lại, Sách Giáo Lý (số 162) và các nhà tu đức mô tả đức tin như một cuộc chiến đấu nội tâm gay gắt. Đó là cuộc chiến chống lại sự &ldquo;tục hóa&rdquo; của tâm hồn, chống lại xu hướng muốn kiểm soát <em>(control)</em> và sở hữu.
                                    </p>
                                    <p>
                                        Tin tưởng vào Thiên Chúa đồng nghĩa với việc tuyên chiến với các &ldquo;ngẫu tượng&rdquo; <em>(idols)</em>những thứ ta thường dựa dẫm để tìm cảm giác an toàn như tài khoản ngân hàng, địa vị xã hội, hay thậm chí là sự đạo đức của chính mình. Khi chọn tin Thiên Chúa, con người chấp nhận rủi ro của việc &ldquo;buông tay&rdquo; <em>(letting go)</em> để rơi vào bàn tay quan phòng của Đấng Vô Hình (Ratzinger, 2004).
                                    </p>
                                    <ScriptureBlock
                                        verse="Đức tin là bảo đảm cho những điều ta hy vọng, là bằng chứng cho những thực tại mắt không thấy."
                                        source="Thư Do Thái 11:1"
                                    />
                                </div>
                            </div>
                        </FadeInSection>
                    </section>

                    <SectionDivider />

                    {/* Section 3: Three Pillars */}
                    <section id="pillars">
                        <FadeInSection>
                            <SectionHeading
                                title="Tam Giác Nền Tảng Của Sự Tin Cậy"
                                subtitle="Chủ Quyền Khôn Ngoan Tình Yêu"
                            />
                        </FadeInSection>

                        <FadeInSection>
                            <p className="text-charcoal/80 leading-relaxed mb-10 text-center max-w-2xl mx-auto font-body">
                                Jerry Bridges (1988) đề xuất rằng sự tin cậy vào Thiên Chúa phải được xây dựng trên ba trụ cột chân lý vững chắc về bản tính của Thiên Chúa. Nếu thiếu một trong ba trụ cột này, niềm tin sẽ sụp đổ khi đối diện với nghịch cảnh.
                            </p>
                        </FadeInSection>

                        <div className="grid md:grid-cols-3 gap-6 mb-12">
                            <FadeInSection delay={0}>
                                <div id="sovereignty">
                                    <TheologicalCard
                                        icon={Crown}
                                        title="Chủ Quyền"
                                        question="Chúa có thực sự kiểm soát tình hình hỗn loạn này không?"
                                        answer="Chúa nắm giữ mọi sự; không một nguyên tử nào nằm ngoài quyền năng Ngài."
                                        description="Khái niệm Chủ quyền của Thiên Chúa (GLCG, số 268–274) là nền tảng đá tảng của đức tin. Nó khẳng định rằng Thiên Chúa nắm quyền kiểm soát tuyệt đối trên mọi chi tiết của vũ trụ, từ sự vận hành của các thiên hà cho đến cái chết của một con chim sẻ (Mt 10:29). Sự Quan Phòng không phải là thuyết định mệnh lạnh lùng, mà là sự chăm sóc tỉ mỉ và đầy quyền năng. Ngay cả trong 'ý muốn cho phép' (voluntas permissiva), Chúa vẫn nắm quyền kiểm soát hậu quả cuối cùng và có quyền năng 'rút tỉa sự lành từ sự dữ' (St 50:20; Rm 8:28)như Bridges (1988) nhấn mạnh."
                                    />
                                </div>
                            </FadeInSection>

                            <FadeInSection delay={150}>
                                <div id="wisdom">
                                    <TheologicalCard
                                        icon={Lightbulb}
                                        title="Khôn Ngoan"
                                        question="Tại sao Chúa lại để chuyện này xảy ra? Nó thật vô lý!"
                                        answer="Sự hiểu biết của Chúa bao trùm quá khứ, hiện tại và tương lai; Ngài biết điều gì tốt nhất cho sự cứu rỗi đời đời."
                                        description="Quyền năng mà thiếu khôn ngoan sẽ trở thành sức mạnh tàn phá. Nhưng Thiên Chúa không chỉ mạnh mẽ mà còn khôn ngoan tuyệt đối (Is 55:8-9). Bridges (1988) so sánh sự khôn ngoan của Chúa với cái nhìn của người thợ dệt thảm: con người chỉ nhìn thấy mặt sau của tấm thảm với những nút thắt rối rắm và màu sắc hỗn độn, trong khi Chúa nhìn thấy mặt trước với hoa văn hoàn hảo. Thánh Phaolô viết: 'Ôi sự giàu sang, khôn ngoan và thông suốt của Thiên Chúa thẳm sâu dường nào!' (Rm 11:33)."
                                    />
                                </div>
                            </FadeInSection>

                            <FadeInSection delay={300}>
                                <div id="love">
                                    <TheologicalCard
                                        icon={Heart}
                                        title="Tình Yêu"
                                        question="Chúa có còn thương tôi không khi để tôi chịu khổ thế này?"
                                        answer="Thập giá là bằng chứng vĩnh cửu. Đau khổ hiện tại là phương tiện để thánh hóa, không phải dấu hiệu bị bỏ rơi."
                                        description="Khi nghi ngờ tình yêu của Chúa trong đau khổ, người Kitô hữu được mời gọi nhìn lên Thập Giá. Việc Thiên Chúa không tha cho chính Con Một mình nhưng phó nộp Người vì chúng ta (Rm 8:32) là bằng chứng tối hậu như Đức Bênêđíctô XVI (2005) đã xác quyết trong Deus Caritas Est. Tình yêu của Chúa không phải là sự nuông chiều mà là tình yêu của người cha muốn con mình trưởng thành: 'Chúa sửa phạt kẻ Ngài yêu' (Dt 12:6). Bridges gọi đây là 'tình yêu sửa dạy' (disciplinary love)."
                                    />
                                </div>
                            </FadeInSection>
                        </div>

                        <FadeInSection>
                            <ScriptureBlock
                                verse="Khi tin rằng Chúa tể trị, người tín hữu không còn nhìn nghịch cảnh như là sự trừng phạt ngẫu nhiên hay sự xui xẻo vô nghĩa, mà là một phần của kế hoạch lớn lao hơn mà họ chưa thấu hiểu."
                                source="Jerry Bridges, Trusting God (1988), chương 2"
                            />
                        </FadeInSection>
                    </section>

                    {/* APA References */}
                    <ApaReferences references={references} />
                </main>
            </div>
        </div>
    );
}
