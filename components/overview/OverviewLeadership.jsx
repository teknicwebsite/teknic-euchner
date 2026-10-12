const LEADERS = [
    {
        id: "rajesh",
        name: "Rajesh Jaising",
        role: "Managing Director",
        photo: "/assets/overview/overview-s3-rajesh.jpg",
        bio: [
            "Mr. Rajesh Jaising, Managing Director of Teknic Euchner, brings decades of experience and knowledge to the company.",
            "Educated at Manipal Tech University and with professional experience in Germany, he has developed a strong understanding of engineering, manufacturing and business. His approach is guided by hard work, perseverance and a continuous commitment to improvement.",
            "Under his leadership, Teknic Euchner continues to focus on quality, innovation and long-term growth.",
        ],
    },
    {
        id: "shyam",
        name: "Late Shyam Jaising",
        role: "Founder",
        photo: "/assets/overview/overview-s3-shyam.jpg",
        bio: [
            "The late Mr. Shyam Jaising was the founder of Teknic Euchner.",
            "His commitment to quality, industrial products and long-term business development established the foundation on which the company continues to grow today.",
            "His vision and values remain part of the company's approach to engineering, manufacturing and customer service.",
        ],
    },
    {
        id: "rashi",
        name: "Rashi Jaising",
        role: "Head of Operations",
        photo: "/assets/overview/overview-s3-rashi.jpg",
        bio: [
            "Ms. Rashi Jaising, Head of Operations at Teknic Euchner, represents the third generation of the Jaising family in the business.",
            "Her role focuses on operational excellence, process improvement, automation and employee development, supporting the company's continued growth and evolution.",
        ],
    },
];

export default function OverviewLeadership() {
    return (
        <section
            className="overview-s3-section"
            aria-labelledby="overview-s3-title"
        >
            <div className="overview-s3-inner">
                <div className="overview-s3-head">
                    <div className="about-s1-tag">
                        <span className="about-s1-tag-text">OUR LEADERSHIP</span>
                        <span className="about-s1-corner about-s1-corner--tl" aria-hidden="true" />
                        <span className="about-s1-corner about-s1-corner--tr" aria-hidden="true" />
                        <span className="about-s1-corner about-s1-corner--bl" aria-hidden="true" />
                        <span className="about-s1-corner about-s1-corner--br" aria-hidden="true" />
                    </div>

                    <h2 id="overview-s3-title" className="overview-s3-heading">
                        <span>Building on Experience.</span>
                        <span>Preparing for the Future.</span>
                    </h2>
                </div>

                <ul className="overview-s3-cards">
                    {LEADERS.map((person) => (
                        <li key={person.id} className="overview-s3-card">
                            {/* Photo (hover / keyboard focus target) */}
                            <div className="overview-s3-media" tabIndex={0}>
                                <img
                                    className="overview-s3-photo"
                                    src={person.photo}
                                    alt={`${person.name}, ${person.role}`}
                                />
                                <span className="overview-s3-corner overview-s3-corner--tl" aria-hidden="true" />
                                <span className="overview-s3-corner overview-s3-corner--tr" aria-hidden="true" />
                                <span className="overview-s3-corner overview-s3-corner--bl" aria-hidden="true" />
                                <span className="overview-s3-corner overview-s3-corner--br" aria-hidden="true" />
                            </div>

                            {/* Red panel: slides up over the photo */}
                            <div className="overview-s3-clip">
                                <div className="overview-s3-panel">
                                    <div className="overview-s3-panel-head">
                                        <h3 className="overview-s3-panel-name">{person.name}</h3>
                                        <p className="overview-s3-panel-role">{person.role}</p>
                                    </div>
                                    <div className="overview-s3-panel-bio">
                                        {person.bio.map((text) => (
                                            <p key={text}>{text}</p>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Name + role under the photo */}
                            <div className="overview-s3-info">
                                <h3 className="overview-s3-name">{person.name}</h3>
                                <p className="overview-s3-role">{person.role}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}