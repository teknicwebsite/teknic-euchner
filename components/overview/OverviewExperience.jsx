export default function OverviewExperience() {
    return (
        <section
            className="overview-s9-section"
            aria-labelledby="overview-s9-heading"
        >
            <div className="overview-s9-inner">
                <div className="overview-s9-media">
                    <img
                        src="/assets/overview/overview-s9-experience.webp"
                        alt="Teknic Euchner team member reviewing production on the factory floor"
                        width="610"
                        height="408"
                        loading="lazy"
                    />
                </div>

                <div className="overview-s9-content">
                    <div className="overview-s9-head">
                        <div className="about-s1-tag">
                            <span className="about-s1-corner about-s1-corner--tl" aria-hidden="true" />
                            <span className="about-s1-corner about-s1-corner--tr" aria-hidden="true" />
                            <span className="about-s1-corner about-s1-corner--bl" aria-hidden="true" />
                            <span className="about-s1-corner about-s1-corner--br" aria-hidden="true" />
                            <span className="about-s1-tag-text">OUR EXPERIENCE</span>
                        </div>

                        <h2 id="overview-s9-heading" className="overview-s9-heading">
                            <span>Decades of Industrial</span>
                            <span>Manufacturing Experience.</span>
                        </h2>
                    </div>

                    <div className="overview-s9-body">
                        <div className="red-line" />

                        <div className="overview-s9-main">
                            <div className="overview-s9-text">
                                <p>
                                    Teknic Euchner continues to build on its long-standing
                                    experience in industrial manufacturing, supported by
                                    engineering expertise, manufacturing capability and a
                                    strong focus on quality.
                                </p>
                                <p>
                                    Recognition received by the company for its work in
                                    industrial manufacturing.
                                </p>
                            </div>

                            <div className="overview-s9-stat">
                                <span className="overview-s9-stat-num">10+</span>

                                <div className="overview-s9-awards">
                                    <span className="overview-s9-icon" aria-hidden="true">
                                        <span className="overview-s9-sq overview-s9-sq--white" />
                                        <span className="overview-s9-sq overview-s9-sq--red" />
                                    </span>
                                    <span className="overview-s9-awards-label">Awards</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}