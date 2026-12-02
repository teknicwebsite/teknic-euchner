const LOCATIONS = [
    {
        title: "Head Office",
        lines: [
            "No. 36, SNS Chambers,",
            "239, Sankey Road, Bangalore, Karnataka 560080",
        ],
    },
    {
        title: "Bangalore Office",
        lines: [
            "5th Cross Road, Electronics City Phase 1,",
            "Electronic City, Bengaluru, Karnataka 560100",
        ],
    },
    {
        title: "Mumbai Office",
        lines: [
            "EL 77, Electronic Zone, MIDC Industrial Area,",
            "Mahape, Navi Mumbai, Maharashtra 400710",
        ],
    },

];

export default function ContactLocations() {
    return (
        <section
            className="contact-s2-section contact-s3-section"
            aria-labelledby="contact-s3-title"
        >
            <div className="contact-s2-inner">
                <div className="contact-s2-head">
                    <div className="contact-s2-title-col">
                        <div className="about-s4-tag">
                            <span className="about-s4-corner about-s4-corner--tl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--tr" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--bl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--br" aria-hidden="true" />
                            <span className="about-s4-tag-text">OUR LOCATIONS</span>
                        </div>

                        <h2 id="contact-s3-title" className="contact-s2-heading">
                            Find Us in India.
                        </h2>
                    </div>

                    <div className="contact-s2-side">
                        <div className="red-line" aria-hidden="true" />
                        <p className="contact-s2-intro">
                            Whether you need product information, application
                            support or details about our dealer network, our
                            team is available to help.
                        </p>
                    </div>
                </div>

                <ul className="contact-s2-cards">
                    {LOCATIONS.map((loc) => (
                        <li
                            className="contact-s2-card contact-s3-card"
                            key={loc.title}
                        >
                            <span className="about-s4-corner about-s4-corner--tl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--tr" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--bl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--br" aria-hidden="true" />

                            <span className="contact-s2-icon contact-s3-icon">
                                <img
                                    src="/assets/contact/contact-s3-pin.svg"
                                    alt=""
                                    width="14"
                                    height="20"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </span>

                            <div className="contact-s2-card-text">
                                <h3 className="contact-s2-card-title">{loc.title}</h3>
                                <address className="contact-s2-card-value contact-s3-address">
                                    {loc.lines[0]}
                                    <br />
                                    {loc.lines[1]}
                                </address>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}