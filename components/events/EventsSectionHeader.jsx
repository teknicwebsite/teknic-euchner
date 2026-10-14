export default function EventsSectionHeader({
    id,
    tag,
    heading = [],
    paragraphs = [],
    theme = "light",
}) {
    const lines = Array.isArray(heading) ? heading : [heading];

    return (
        <div className="overview-s4-head" data-theme={theme}>
            <div className="overview-s4-title-col">
                <div className="about-s4-tag">
                    <span className="about-s4-tag-text">{tag}</span>
                    <span className="about-s4-corner about-s4-corner--tl" aria-hidden="true" />
                    <span className="about-s4-corner about-s4-corner--tr" aria-hidden="true" />
                    <span className="about-s4-corner about-s4-corner--bl" aria-hidden="true" />
                    <span className="about-s4-corner about-s4-corner--br" aria-hidden="true" />
                </div>

                <h2 id={id} className="overview-s4-heading">
                    {lines.map((line, i) => (
                        <span key={i}>{line}</span>
                    ))}
                </h2>
            </div>

            <div className="overview-s4-side">
                <span className="red-line" aria-hidden="true" />
                <div className="overview-s4-text">
                    {paragraphs.map((text, i) => (
                        <p key={i}>{text}</p>
                    ))}
                </div>
            </div>
        </div>
    );
}