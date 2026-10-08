export default function AboutIntro() {
    return (
        <section className="about-s2-section">
            <div className="about-s2-inner">
                <div className="about-s2-left">
                    <h2 className="about-s2-heading">
                        <span>German Engineering Know-How.</span>{" "}
                        <span>Indian Manufacturing Expertise.</span>
                    </h2>

                    <div className="about-s2-body">
                        <div className="red-line"></div>

                        <div className="about-s2-text">
                            <p>
                                Teknic Euchner Electronics Pvt. Ltd. is a joint venture between
                                Euchner Germany and Teknic India, combining Euchner&apos;s
                                engineering know-how with Teknic&apos;s manufacturing expertise
                                in India.
                            </p>
                            <p>
                                The joint venture was approved by the Government of India in
                                1989 and established in Bangalore with technology transfer from
                                Euchner Germany.
                            </p>
                            <p>
                                Since then, Teknic Euchner has focused on developing and
                                manufacturing industrial control gear and switching solutions
                                for the requirements of Indian industry, with particular
                                expertise in machine tools and industrial equipment.
                            </p>
                            <p>
                                Our products support applications involving sensing, switching,
                                positioning, control and machine safety, with a focus on
                                quality, reliability and customer requirements.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="about-s2-media">
                    <img
                        src="/assets/about/about-s2-engineer.jpg"
                        alt="Engineer checking machine data on a tablet in a manufacturing facility"
                    />
                </div>
            </div>
        </section>
    );
}