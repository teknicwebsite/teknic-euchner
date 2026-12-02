import Image from "next/image";

const ITEMS = [
    {
        label: "Understand:",
        text: (<>We learn the application, the environment and the<br />function required.</>),
    },
    {
        label: "Recommend:",
        text: "We match the right product and specification, from standard ranges or customised options.",
    },
    {
        label: "Support:",
        text: "We stay involved through supply and long term use.",
    },
];

export default function AboutApproach() {
    return (
        <section className="about-s7-section" aria-labelledby="about-s7-title">
            <div className="about-s7-inner about-chg-7-inner">
                {/* ---------- Left column ---------- */}
                <div className="about-s7-left about-chg-7-left">
                    <div className="about-s7-head">
                        <div className="about-s1-tag">
                            <span className="about-s1-corner about-s1-corner--tl" />
                            <span className="about-s1-corner about-s1-corner--tr" />
                            <span className="about-s1-corner about-s1-corner--bl" />
                            <span className="about-s1-corner about-s1-corner--br" />
                            <span className="about-s1-tag-text">OUR APPROACH</span>
                        </div>

                        <h2
                            id="about-s7-title"
                            className="about-s7-heading about-chg-7-heading"
                        >
                            <span>Understanding Industry.</span>{" "}
                            <span>Delivering the Right Solution.</span>
                        </h2>
                    </div>

                    <ul className="about-chg-7-list">
                        {ITEMS.map((item) => (
                            <li className="about-chg-7-item" key={item.label}>
                                <span className="about-s4-icon about-chg-7-icon" aria-hidden="true">
                                    <span className="about-s4-sq about-chg-7-sq--red" />
                                    <span className="about-s4-sq about-chg-7-sq--white" />
                                </span>
                                <p className="about-chg-7-text">
                                    <strong>{item.label}</strong> {item.text}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* ---------- Image ---------- */}
                <div className="about-s7-media">
                    <Image
                        src="/assets/about/about-s7-approach.webp"
                        alt="Technician in a hard hat and safety vest checking an industrial control cabinet with a tablet"
                        width={1024}
                        height={1024}
                        sizes="(max-width: 1100px) 100vw, 610px"
                    />
                </div>
            </div>
        </section>
    );
}