import { BookOpen } from "lucide-react";

interface Reference {
    id: string;
    text: string;
    url?: string;
}

interface ApaReferencesProps {
    references: Reference[];
}

export default function ApaReferences({ references }: ApaReferencesProps) {
    return (
        <section className="mt-16 pt-8 border-t-2 border-gold/15">
            <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-5 h-5 text-gold" />
                <h2 className="font-heading text-lg font-semibold text-royal">
                    Tài Liệu Tham Khảo
                </h2>
            </div>
            <ol className="space-y-3">
                {references.map((ref, index) => (
                    <li
                        key={ref.id}
                        id={`ref-${ref.id}`}
                        className="text-sm text-charcoal/70 leading-relaxed pl-8 -indent-8 font-body"
                    >
                        <span className="text-gold/60 font-medium mr-1">[{index + 1}]</span>
                        {ref.url ? (
                            <>
                                <span dangerouslySetInnerHTML={{ __html: ref.text }} />{" "}
                                <a
                                    href={ref.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-royal/60 hover:text-royal underline decoration-dotted break-all"
                                >
                                    {ref.url}
                                </a>
                            </>
                        ) : (
                            <span dangerouslySetInnerHTML={{ __html: ref.text }} />
                        )}
                    </li>
                ))}
            </ol>
        </section>
    );
}
