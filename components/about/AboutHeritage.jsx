const COLUMNS = [
    {
        title: "Euchner Germany ( Pillar 1)",
        items: [
            {
                lead: "1940:",
                text: "Euchner is founded and begins its journey in industrial switching and control technology.",
            },
            {
                lead: "1952:",
                text: "Euchner produces the world’s first multiple limit switch, a milestone in precision switching.",
            },
        ],
    },
    {
        title: "Teknic India (Pillar 2)",
        items: [
            {
                lead: "1970:",
                text: "Mr. Shyam Jaising founded Teknic to develop high quality electromechanical products for industry.",
            },
            {
                lead: "1980:",
                text: "Teknic begins pioneering the development of high quality electromechanical products.",
            },
        ],
    },
    {
        title: "Teknic Euchner ( Pillar 3)",
        items: [
            {
                lead: "1989:",
                text: "The joint venture is approved by the Government of India and established in Bangalore, with technology transfer from Euchner Germany. Production begins with inductive proximity switches and single and multiple limit switches.",
            },
            {
                lead: "2013:",
                text: "The Navi Mumbai unit opens, manufacturing M12 connectors for sensor applications and solenoids for safety switches.",
            },
            {
                lead: "Today:",
                text: "Under Managing Director Mr. Rajesh Jaising, the company offers limit switches, proximity and photoelectric sensors, cable connectors and safety switch components.",
            },
        ],
    },
];

export default function AboutHeritage() {
    return (
        <section className="about-s3-section" aria-labelledby="about-s3-title">
            <div className="about-s3-inner">
                <div className="about-s3-head">
                    <div className="about-s1-tag">
                        <span className="about-s1-corner about-s1-corner--tl" />
                        <span className="about-s1-corner about-s1-corner--tr" />
                        <span className="about-s1-corner about-s1-corner--bl" />
                        <span className="about-s1-corner about-s1-corner--br" />
                        <span className="about-s1-tag-text">OUR HERITAGE TO BE CHANGED TO OUR HISTORY</span>
                    </div>

                    <h2
                        id="about-s3-title"
                        className="about-s3-heading about-chg-3-heading"
                    >
                        <span>A Legacy of Engineering</span>{" "}
                        <span>and Innovation.</span>
                    </h2>
                </div>

                <div className="about-s3-cols about-chg-3-cols">
                    {COLUMNS.map((col) => (
                        <div className="about-chg-3-col" key={col.title}>
                            <h3 className="about-s3-col-title">{col.title}</h3>
                            <span className="about-s3-vline" aria-hidden="true" />
                            <div className="about-chg-3-card">
                                <span className="about-chg-3-corner about-chg-3-corner--tl" />
                                <span className="about-chg-3-corner about-chg-3-corner--tr" />
                                <span className="about-chg-3-corner about-chg-3-corner--bl" />
                                <span className="about-chg-3-corner about-chg-3-corner--br" />
                                {col.items.map((item) => (
                                    <p className="about-chg-3-p" key={item.lead}>
                                        <strong>{item.lead}</strong> {item.text}
                                    </p>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}