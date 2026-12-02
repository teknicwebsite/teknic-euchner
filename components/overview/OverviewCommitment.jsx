const CARDS = [
    {
        icon: "customer-delight",
        title: "Customer Delight",
        text: "To be an organisation committed to achieving customer delight through continuous improvement in our processes, products and services.",
    },
    {
        icon: "internal-strengths",
        title: "Internal Strengths",
        text: "To build an organisation supported by employee satisfaction, productivity and profitability.",
    },
    {
        icon: "quality-first",
        title: "Quality First",
        text: "To provide the market with high-quality products at fair and competitive prices.",
    },
];

export default function OverviewCommitment() {
    return (
        <section className="overview-s8-section" aria-labelledby="overview-s8-title">
            <div className="overview-s8-inner">
                <div className="overview-s8-head">
                    <div className="about-s4-tag">
                        <span className="about-s4-tag-text">WHAT WE AIM TO BE</span>
                        <span className="about-s4-corner about-s4-corner--tl" aria-hidden="true" />
                        <span className="about-s4-corner about-s4-corner--tr" aria-hidden="true" />
                        <span className="about-s4-corner about-s4-corner--bl" aria-hidden="true" />
                        <span className="about-s4-corner about-s4-corner--br" aria-hidden="true" />
                    </div>

                    <h2 id="overview-s8-title" className="overview-s8-heading">
                        <span>Our Commitment to</span>
                        <span>Continuous Improvement.</span>
                    </h2>
                </div>

                <ul className="overview-s8-cards">
                    {CARDS.map((card) => (
                        <li key={card.icon} className="overview-s8-card">
                            <span className="overview-s8-icon" aria-hidden="true">
                                <img
                                    src={`/assets/overview/overview-s8-icon-${card.icon}.svg`}
                                    width="40"
                                    height="40"
                                    alt=""
                                    loading="lazy"
                                    decoding="async"
                                />
                            </span>

                            <div className="overview-s8-card-text">
                                <h3 className="overview-s8-card-title">{card.title}</h3>
                                <p className="overview-s8-card-desc">{card.text}</p>
                            </div>

                            <span className="about-s4-tile-corner about-s4-tile-corner--tl overview-s8-corner" aria-hidden="true" />
                            <span className="about-s4-tile-corner about-s4-tile-corner--tr overview-s8-corner" aria-hidden="true" />
                            <span className="about-s4-tile-corner about-s4-tile-corner--bl overview-s8-corner" aria-hidden="true" />
                            <span className="about-s4-tile-corner about-s4-tile-corner--br overview-s8-corner" aria-hidden="true" />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}