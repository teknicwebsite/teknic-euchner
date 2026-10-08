const APPLICATIONS = [
    "Machine Positioning",
    "Object Detection",
    "Automation",
    "Machine Safety",
    "Industrial Switching",
    "Machine Control",
];

export default function AboutApplications() {
    return (
        <section
            className="about-s4-section"
            aria-labelledby="about-s4-title"
        >
            <div className="about-s4-inner">
                {/* ---------- Top row: tag + heading | line + intro ---------- */}
                <div className="about-s4-top">
                    <div className="about-s4-head">
                        <div className="about-s4-tag">
                            <span className="about-s4-corner about-s4-corner--tl" />
                            <span className="about-s4-corner about-s4-corner--tr" />
                            <span className="about-s4-corner about-s4-corner--bl" />
                            <span className="about-s4-corner about-s4-corner--br" />
                            <span className="about-s4-tag-text">OUR HERITAGE</span>
                        </div>

                        <h2 id="about-s4-title" className="about-s4-heading">
                            <span>Industrial Control Gear for</span>{" "}
                            <span>Demanding Applications.</span>
                        </h2>
                    </div>

                    <div className="about-s4-side">
                        <div className="red-line"></div>
                        <p className="about-s4-intro">
                            Teknic Euchner specialises in industrial switching and control
                            solutions designed for machines, machine tools and industrial
                            equipment.
                        </p>
                    </div>
                </div>

                {/* ---------- Bottom row: image | applications ---------- */}
                <div className="about-s4-bottom">
                    <div className="about-s4-media">
                        <img
                            src="/assets/about/about-s4-control-gear.jpg"
                            alt="Technician connecting a cable to an industrial control panel"
                        />
                    </div>

                    <div className="about-s4-detail">
                        <p className="about-s4-label">
                            Our expertise supports applications such as:
                        </p>

                        <ul className="about-s4-grid">
                            {APPLICATIONS.map((name) => (
                                <li className="about-s4-tile" key={name}>
                                    <span className="about-s4-tile-corner about-s4-tile-corner--tl" />
                                    <span className="about-s4-tile-corner about-s4-tile-corner--tr" />
                                    <span className="about-s4-tile-corner about-s4-tile-corner--bl" />
                                    <span className="about-s4-tile-corner about-s4-tile-corner--br" />

                                    <span className="about-s4-icon" aria-hidden="true">
                                        <span className="about-s4-sq about-s4-sq--grey" />
                                        <span className="about-s4-sq about-s4-sq--red" />
                                    </span>

                                    <span className="about-s4-tile-text">{name}</span>
                                </li>
                            ))}
                        </ul>

                        <p className="about-s4-note">
                            From inductive proximity switches and limit switches to
                            photoelectric sensors, cable connectors and safety switches, our
                            products are developed around the practical requirements of
                            industrial applications.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}