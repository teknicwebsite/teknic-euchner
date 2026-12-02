import Link from "next/link";

const CARDS = [
    {
        src: "/assets/about/about-s6-customer-satisfaction.webp",
        alt: "Robotic arm and automated assembly line in a manufacturing facility",
        title: "Customer Satisfaction",
        text: "We aim to build such confidence in our customers that Teknic Euchner becomes their clear & preferred choice. We listen to requirements, deliver on them reliably and support customers long after the order ships.",
    },
    {
        src: "/assets/about/about-s6-right-first-time.webp",
        alt: "Engineer pointing at a control panel while a colleague looks on",
        title: "Right First Time Quality",
        text: "Our goal is 100% right, first time and every time. Continual testing and computer controlled inspection help us catch issues early, and every product is checked before dispatch.",
    },
    {
        src: "/assets/about/about-s6-continuous-improvement.webp",
        alt: "Team of engineers reviewing technical drawings around a table",
        title: "Continuous Improvement",
        text: "We continually improve the effectiveness of our quality system through the total involvement of everyone in the organisation, including our suppliers.",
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
                        <div className="about-s6-intro about-chg-6-intro">
                            <p>
                                For industrial components, quality means more than meeting a
                                specification. Our quality policy is to provide products and
                                services that meet and exceed customer requirements and
                                expectations. Every Teknic Euchner product is built, tested and
                                inspected with that standard in mind, under an ISO 9001:2015
                                certified quality management system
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
                                    <p className="about-s6-card-desc about-chg-6-desc">{card.text}</p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="about-s6-action">
                        <Link href="/quality-policy" className="quality-button about-s6-button">
                            View Our Quality Policy
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
