const CARDS = [
    {
        src: "/assets/about/about-s6-customer-satisfaction.jpg",
        alt: "Robotic arm and automated assembly line in a manufacturing facility",
        title: "Customer Satisfaction",
        text: "Providing products and services designed to meet or exceed customer requirements and expectations.",
    },
    {
        src: "/assets/about/about-s6-right-first-time.jpg",
        alt: "Engineer pointing at a control panel while a colleague looks on",
        title: "Right-First-Time Quality",
        text: "Working towards achieving the right quality first time and every time.",
    },
    {
        src: "/assets/about/about-s6-continuous-improvement.jpg",
        alt: "Team of engineers reviewing technical drawings around a table",
        title: "Continuous Improvement",
        text: "Continually improving the effectiveness of our quality management system through the involvement of our organisation and suppliers.",
    },
];

export default function AboutQuality() {
    return (
        <section className="about-s6-section" aria-labelledby="about-s6-title">
            <div className="about-s6-inner">
                {/* ---------- Header row ---------- */}
                <div className="about-s6-head">
                    <div className="about-s6-title-col">
                        <div className="about-s4-tag">
                            <span className="about-s4-corner about-s4-corner--tl" />
                            <span className="about-s4-corner about-s4-corner--tr" />
                            <span className="about-s4-corner about-s4-corner--bl" />
                            <span className="about-s4-corner about-s4-corner--br" />
                            <span className="about-s4-tag-text">QUALITY</span>
                        </div>

                        <h2 id="about-s6-title" className="about-s6-heading">
                            Quality Comes First.
                        </h2>
                    </div>

                    <div className="about-s6-side">
                        <div className="red-line"></div>
                        <div className="about-s6-intro">
                            <p>
                                For industrial components, quality is about more than meeting a
                                specification. It is about delivering products and services that
                                meet customer requirements and expectations.
                            </p>
                            <p>
                                These principles reflect our commitment to consistent quality,
                                reliable products and long-term customer confidence.
                            </p>
                        </div>
                    </div>
                </div>

                {/* ---------- Cards + button ---------- */}
                <div className="about-s6-main">
                    <div className="about-s6-cards">
                        {CARDS.map((card) => (
                            <article className="about-s6-card" key={card.title}>
                                <img
                                    className="about-s6-photo"
                                    src={card.src}
                                    alt={card.alt}
                                />
                                <div className="about-s6-card-text">
                                    <h3 className="about-s6-card-title">{card.title}</h3>
                                    <p className="about-s6-card-desc">{card.text}</p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="about-s6-action">
                        <a href="#" className="quality-button about-s6-button">
                            View Our Quality Policy
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}