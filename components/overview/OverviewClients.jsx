const CLIENTS = [
    { src: "bfw", alt: "Bharat Fritz Werner" },
    { src: "schwing-stetter", alt: "Schwing Stetter" },
    { src: "kennametal-1", alt: "Kennametal" },
    { src: "micromatic", alt: "Micromatic Grinding" },
    { src: "corob", alt: "Corob" },

    { src: "pragati-1", alt: "Pragati" },
    { src: "pragati-2", alt: "Pragati" },
    { src: "jyoti", alt: "Jyoti" },
    { src: "ams", alt: "AMS" },
    { src: "electro-pneumatics", alt: "Electro Pneumatics" },

    { src: "ace-designers", alt: "ACE Designers" },
    { src: "ambuja-cement", alt: "Ambuja Cement" },
    { src: "ashok-leyland", alt: "Ashok Leyland" },
    { src: "hero", alt: "Hero" },
    { src: "kennametal-2", alt: "Kennametal" },

    { src: "tata-motors", alt: "Tata Motors" },
    { src: "bajaj", alt: "Bajaj" },
    { src: "hyt", alt: "HYT Engineering Company" },
    { src: "honda", alt: "Honda" },
    { src: "tvs", alt: "TVS" },

    { src: "wirtgen", alt: "Wirtgen Group" },
    { src: "maruti-suzuki", alt: "Maruti Suzuki" },
    { src: "mahindra", alt: "Mahindra" },
];

export default function OverviewClients() {
    return (
        <section className="overview-s7-section" aria-labelledby="overview-s7-title">
            <div className="overview-s7-inner">
                <div className="overview-s7-head">
                    <div className="overview-s7-title-col">
                        <div className="about-s1-tag">
                            <span className="about-s1-tag-text">OUR CLIENTS</span>
                            <span className="about-s1-corner about-s1-corner--tl" aria-hidden="true" />
                            <span className="about-s1-corner about-s1-corner--tr" aria-hidden="true" />
                            <span className="about-s1-corner about-s1-corner--bl" aria-hidden="true" />
                            <span className="about-s1-corner about-s1-corner--br" aria-hidden="true" />
                        </div>

                        <h2 id="overview-s7-title" className="overview-s7-heading">
                            <span>Trusted Across Industrial</span>
                            <span>Applications</span>
                        </h2>
                    </div>

                    <div className="overview-s7-side">
                        <div className="red-line"></div>
                        <p className="overview-s7-text">
                            Our products and solutions support the requirements of industrial
                            customers across applications involving machine tools, automation,
                            sensing, switching and machine control.
                        </p>
                    </div>
                </div>

                <ul className="overview-s7-grid">
                    {CLIENTS.map((client) => (
                        <li key={client.src} className="overview-s7-card">
                            <img
                                className="overview-s7-logo"
                                src={`/assets/overview/overview-s7-${client.src}.png`}
                                alt={client.alt}
                                loading="lazy"
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}