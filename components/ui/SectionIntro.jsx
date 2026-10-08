
export default function SectionIntro({
    heading,
    paragraphs = [],
    theme = "light",
    bodyWidth = 617,
    className = "",
}) {
    const lines = Array.isArray(heading) ? heading : [heading];

    return (
        <div
            className={`ui-intro ui-intro--${theme} ${className}`.trim()}
            style={{ "--ui-intro-body-w": `${bodyWidth}px` }}
        >
            <h2 className="ui-intro__heading">
                {lines.map((line, i) => (
                    <span key={i} className="ui-intro__line">
                        {line}
                    </span>
                ))}
            </h2>

            <div className="ui-intro__side">
                <span className="ui-intro__rule" aria-hidden="true" />
                <div className="ui-intro__body">
                    {paragraphs.map((text, i) => (
                        <p key={i}>{text}</p>
                    ))}
                </div>
            </div>
        </div>
    );
}