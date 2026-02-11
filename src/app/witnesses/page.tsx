"use client";

import SectionHeading from "@/components/SectionHeading";
import SectionDivider from "@/components/SectionDivider";
import WitnessCard from "@/components/WitnessCard";
import FadeInSection from "@/components/FadeInSection";
import TableOfContents from "@/components/TableOfContents";
import ApaReferences from "@/components/ApaReferences";
import { Compass, Crown, BookOpen, Heart } from "lucide-react";

const tocItems = [
    { id: "abraham", label: "Abraham", level: 2 },
    { id: "david", label: "Vua Đa-vít", level: 2 },
    { id: "job", label: "Gióp", level: 2 },
    { id: "mary", label: "Đức Maria", level: 2 },
];

const references = [
    { id: "kierkegaard1843", text: "Kierkegaard, S. (1843). <em>Fear and trembling</em> [Sợ hãi và run rẩy] (H. V. Hong & E. H. Hong dịch, 1983). Princeton University Press." },
    { id: "vonrad1965", text: "von Rad, G. (1965). <em>Old Testament theology: Vol. 1. The theology of Israel's historical traditions.</em> Harper & Row." },
    { id: "brueggemann1984", text: "Brueggemann, W. (1984). <em>The message of the Psalms: A theological commentary.</em> Augsburg Publishing House." },
    { id: "gutierrez1987", text: "Gutiérrez, G. (1987). <em>On Job: God-talk and the suffering of the innocent.</em> Orbis Books." },
    { id: "brown2004", text: "Brown, R. E. (2004). <em>An introduction to the New Testament.</em> Yale University Press." },
    { id: "ccc-faith", text: "Giáo Hội Công Giáo. (1992). <em>Sách Giáo Lý Của Hội Thánh Công Giáo</em> (số 144–149, 494, 2617). Libreria Editrice Vaticana." },
    { id: "balthasar1988", text: "von Balthasar, H. U. (1988). <em>Theo-drama: Theological dramatic theory: Vol. 3. The dramatis personae: Persons in Christ.</em> Ignatius Press." },
];

export default function WitnessesPage() {
    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
            <div className="flex gap-10">
                <TableOfContents items={tocItems} />

                <main className="min-w-0 flex-1 max-w-3xl">
                    <FadeInSection>
                        <SectionHeading
                            title="Các Mẫu Hình Kinh Thánh"
                            subtitle="Những nguyên mẫu sống động về hành trình tin tưởng"
                        />
                    </FadeInSection>

                    <FadeInSection>
                        <p className="text-charcoal/80 leading-relaxed mb-12 text-center max-w-2xl mx-auto font-body">
                            Kinh Thánh cung cấp những &ldquo;nguyên mẫu&rdquo; <em>(archetypes)</em> sống động về hành trình tin tưởng những con người đã đi qua bóng tối để tìm thấy ánh sáng. Gerhard von Rad (1965) gọi lịch sử cứu độ là &ldquo;lịch sử lời hứa&rdquo; mỗi nhân vật Kinh Thánh là một mắt xích trong chuỗi lời hứa-ứng nghiệm liên tục.
                        </p>
                    </FadeInSection>

                    <div className="space-y-8">
                        {/* Abraham */}
                        <section id="abraham">
                            <FadeInSection>
                                <WitnessCard
                                    icon={Compass}
                                    name="Abraham"
                                    title="Đức Tin Là Bước Đi Vào Vùng Mờ Tối"
                                    lesson='Abraham là tổ phụ của đức tin vì ông dám đánh cược cuộc đời mình vào Lời Chúa (GLCG, số 145). Khi Chúa gọi Abraham rời Ur và Charan, Ngài không đưa cho ông một bản đồ lộ trình. Ngài chỉ bảo "Hãy đi đến xứ Ta sẽ chỉ cho" (St 12:1). Tin tưởng là chấp nhận rời bỏ những điểm tựa an toàn để bước vào sự bất định.'
                                    detail='Đỉnh điểm là thử thách hiến tế Isaac (St 22). Chúa hứa ban dòng dõi qua Isaac, rồi lại bảo giết Isaac. Søren Kierkegaard (1843) trong Fear and Trembling gọi đây là "bước nhảy của đức tin" (leap of faith) sự treo lửng giữa luân lý phổ quát và mệnh lệnh tuyệt đối của Thiên Chúa. Abraham tin rằng Chúa không mâu thuẫn, và Ngài có quyền năng làm cho kẻ chết sống lại (Dt 11:19).'
                                    verse="Ông tin vào Người ban lời hứa hơn là bám víu vào logic của lời hứa."
                                />
                            </FadeInSection>
                        </section>

                        {/* David */}
                        <section id="david">
                            <FadeInSection delay={100}>
                                <WitnessCard
                                    icon={Crown}
                                    name="Vua Đa-vít"
                                    title="Sự Tin Cậy Giữa Vòng Vây"
                                    lesson='Đa-vít, tác giả phần lớn các Thánh Vịnh, cho thấy tin tưởng không có nghĩa là không sợ hãi. Thánh Vịnh 23: "Dù qua thung lũng âm u con sợ chi nguy khốn" sự tin cậy đến từ sự hiện diện của Chúa ("vì Ngài ở cùng con"). Brueggemann (1984) phân loại Thánh Vịnh thành ba nhóm: định hướng, mất phương hướng, và tái định hướng hành trình đức tin luôn bao gồm cả ba giai đoạn này.'
                                    detail='Thánh Vịnh 31 & 37: Đa-vít dạy cách đối diện với kẻ thù và sự bất công. Thay vì trả thù hay tuyệt vọng, ông "ký thác đường đời cho Chúa" (Tv 37:5). Lòng tin cậy mang tính chiến đấu: tin rằng sự công chính của Chúa cuối cùng sẽ chiến thắng sự dữ. Sách Thánh Vịnh không che giấu sự giận dữ hay thất vọng đó là sự trung thực cầu nguyện (Brueggemann, 1984).'
                                    verse="Dù qua thung lũng âm u con sợ chi nguy khốn, vì Ngài ở cùng con."
                                />
                            </FadeInSection>
                        </section>

                        {/* Job */}
                        <section id="job">
                            <FadeInSection delay={200}>
                                <WitnessCard
                                    icon={BookOpen}
                                    name="Gióp"
                                    title="Từ Nghe Nói Đến Mắt Thấy"
                                    lesson='Câu chuyện của Gióp giải quyết vấn đề tin tưởng khi đau khổ là vô cớ. Gióp mất tất cả không phải vì ông phạm tội. Gustavo Gutiérrez (1987) trong On Job lập luận rằng Gióp đại diện cho "thần học giải phóng" đích thực: từ chối thần học của sự trừng phạt, đòi hỏi một câu trả lời từ chính Thiên Chúa.'
                                    detail='Khi Chúa hiện ra trong cơn bão (Gb 38–41), Ngài không giải thích "tại sao" Gióp khổ. Ngài chỉ cho Gióp thấy sự vĩ đại của công trình tạo dựng. Gióp nhận ra rằng trí tuệ con người quá nhỏ bé để phán xét công việc của Chúa. Gutiérrez (1987) gọi đây là "sự chuyển đổi từ thần học công lý sang thần học ân sủng."'
                                    verse="Trước kia tai con nghe đồn về Chúa, nhưng nay mắt con đã thấy Ngài (Gb 42:5)"
                                />
                            </FadeInSection>
                        </section>

                        {/* Mary */}
                        <section id="mary">
                            <FadeInSection delay={300}>
                                <WitnessCard
                                    icon={Heart}
                                    name="Đức Maria"
                                    title='Tiếng "Xin Vâng" (Fiat) và Sự Tín Thác'
                                    lesson='Đức Maria là mẫu gương tuyệt hảo của sự phó thác (GLCG, số 494, 2617). Trong biến cố Truyền Tin (Lc 1:26-38), Mẹ đối diện với một tương lai đầy rủi ro: mang thai ngoài hôn nhân trong xã hội Do Thái cổ đại có thể bị ném đá. Mẹ không đòi hỏi sự đảm bảo an toàn, mà chỉ cần biết đó là ý Chúa. Hans Urs von Balthasar (1988) gọi tiếng Fiat của Maria là "sự đồng ý mang tính kịch tín" (dramatic consent) quyết định thay đổi lịch sử cứu độ.'
                                    detail='Stabat Mater Mẹ Đứng: Dưới chân thập giá (Ga 19:25), Mẹ không gào thét, không oán trách. Mẹ "đứng" vững trong niềm tin khi mọi hy vọng dường như sụp đổ. Brown (2004) nhận xét rằng sự "đứng" của Maria dưới thập giá là hành vi đức tin anh hùng nhất trong Tân Ước tin rằng lời hứa của Chúa sẽ được thực hiện theo cách vượt qua cái chết.'
                                    verse="Này tôi là tôi tớ Chúa, xin hãy thành sự cho tôi theo lời Ngài. (Lc 1:38)"
                                />
                            </FadeInSection>
                        </section>
                    </div>

                    <SectionDivider />

                    <FadeInSection>
                        <div className="text-center">
                            <p className="font-heading text-lg text-charcoal/50 italic max-w-xl mx-auto">
                                Mỗi nhân vật Kinh Thánh là một tấm gương phản chiếu cho thấy rằng đức tin không phải là sự vắng mặt của nghi ngờ, mà là sự can đảm tiến bước giữa nghi ngờ.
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
