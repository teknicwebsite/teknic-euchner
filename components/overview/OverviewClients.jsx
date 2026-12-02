import Image from "next/image";

const CLIENTS = [
    { src: "bfw", width: 320, height: 166, alt: "Bharat Fritz Werner" },
    { src: "schwing-stetter", width: 320, height: 104, alt: "Schwing Stetter" },
    { src: "kennametal-1", width: 320, height: 60, alt: "Kennametal" },
    { src: "micromatic", width: 320, height: 150, alt: "Micromatic Grinding" },
    { src: "corob", width: 320, height: 98, alt: "Corob" },

    { src: "pragati-1", width: 320, height: 148, alt: "Pragati" },
    { src: "pragati-2", width: 320, height: 148, alt: "Pragati" },
    { src: "jyoti", width: 320, height: 86, alt: "Jyoti" },
    { src: "ams", width: 320, height: 164, alt: "AMS" },
    { src: "electro-pneumatics", width: 320, height: 238, alt: "Electro Pneumatics" },

    { src: "ace-designers", width: 320, height: 240, alt: "ACE Designers" },
    { src: "ambuja-cement", width: 280, height: 280, alt: "Ambuja Cement" },
    { src: "ashok-leyland", width: 320, height: 214, alt: "Ashok Leyland" },
    { src: "hero", width: 320, height: 214, alt: "Hero" },
    { src: "kennametal-2", width: 320, height: 178, alt: "Kennametal" },

    { src: "tata-motors", width: 320, height: 204, alt: "Tata Motors" },
    { src: "bajaj", width: 320, height: 208, alt: "Bajaj" },
    { src: "hyt", width: 320, height: 178, alt: "HYT Engineering Company" },
    { src: "honda", width: 320, height: 168, alt: "Honda" },
    { src: "tvs", width: 320, height: 114, alt: "TVS" },

    { src: "wirtgen", width: 320, height: 320, alt: "Wirtgen Group" },
    { src: "maruti-suzuki", width: 320, height: 134, alt: "Maruti Suzuki" },
    { src: "mahindra", width: 320, height: 178, alt: "Mahindra" },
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
                            <Image
                                className="overview-s7-logo"
                                src={`/assets/overview/overview-s7-${client.src}.png`}
                                alt={client.alt}
                                width={client.width}
                                height={client.height}
                                sizes="(max-width: 600px) 40vw, 160px"
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}