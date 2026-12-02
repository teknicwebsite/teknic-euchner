import Image from "next/image";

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
                                EUCHNER Germany and TEKNIC India, established in Bangalore in
                                1989 with technology transfer from EUCHNER.
                            </p>
                            <p>
                                From our Bangalore and Navi Mumbai facilities, we manufacture
                                limit switches, proximity and photoelectric sensors, connectors
                                and safety switch components for machine tools and industrial
                                equipment, built to EN and IEC standards for reliability and
                                precision.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="about-s2-media">
                    <Image
                        src="/assets/about/about-s2-engineer.webp"
                        alt="Engineer checking machine data on a tablet in a manufacturing facility"
                        width={736}
                        height={736}
                        sizes="(max-width: 1100px) 100vw, 595px"
                    />
                </div>
            </div>
        </section>
    );
}