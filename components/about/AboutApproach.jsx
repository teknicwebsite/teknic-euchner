const PARAGRAPHS = [
    "Industrial machinery can have different sensing, switching, positioning and control requirements.",
    "Our approach is to understand the application and identify the appropriate control gear for the required function.",
    "Whether the requirement involves machine positioning, object detection, industrial switching or safety-related applications, Teknic Euchner provides solutions designed for demanding industrial environments.",
];

export default function AboutApproach() {
    return (
        <section className="about-s7-section" aria-labelledby="about-s7-title">
            <div className="about-s7-inner">
                {/* ---------- Left column ---------- */}
                <div className="about-s7-left">
                    <div className="about-s7-head">
                        <div className="about-s1-tag">
                            <span className="about-s1-corner about-s1-corner--tl" />
                            <span className="about-s1-corner about-s1-corner--tr" />
                            <span className="about-s1-corner about-s1-corner--bl" />
                            <span className="about-s1-corner about-s1-corner--br" />
                            <span className="about-s1-tag-text">OUR APPROACH</span>
                        </div>

                        <h2 id="about-s7-title" className="about-s7-heading">
                            Understanding Industry. Delivering the Right Solution.
                        </h2>
                    </div>

                    <div className="about-s7-body">
                        <div className="red-line"></div>
                        <div className="about-s7-text">
                            {PARAGRAPHS.map((p, i) => (
                                <p key={i}>{p}</p>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ---------- Image ---------- */}
                <div className="about-s7-media">
                    <img
                        src="/assets/about/about-s7-approach.jpg"
                        alt="Technician in a hard hat and safety vest checking an industrial control cabinet with a tablet"
                    />
                </div>
            </div>
        </section>
    );
}