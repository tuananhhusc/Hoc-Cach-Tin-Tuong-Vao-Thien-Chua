interface ScriptureBlockProps {
    verse: string;
    source: string;
}

export default function ScriptureBlock({ verse, source }: ScriptureBlockProps) {
    return (
        <blockquote className="scripture-block rounded-r-lg">
            <p>{verse}</p>
            <cite className="scripture-source">{source}</cite>
        </blockquote>
    );
}
