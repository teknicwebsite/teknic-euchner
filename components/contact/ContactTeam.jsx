const TEAM = [
    {
        region: "South Region",
        name: "A. B. Ravindranath",
        email: "a.b.ravindranath@teknic-euchner.co.in",
        phone: "+91 98455484552",
        image: "/assets/contact/contact-s5-ravindranath.jpg",
    },
    {
        region: "North Region",
        name: "Anil Puri",
        email: "anil.puri@teknic-euchner.co.in",
        phone: "+91 8800672618",
        image: "/assets/contact/contact-s5-puri.jpg",
    },
    {
        region: "West Region",
        name: "M.R. Lokhande",
        email: "mr.lokhande@teknic-euchner.co.in",
        phone: "+91 93703 23923",
        image: "/assets/contact/contact-s5-lokhande.jpg",
    },
    {
        region: "East Region",
        name: "Nishan Shetty",
        email: "nishan.shetty@teknic-euchner.co.in",
        phone: "+91 9611341676",
        image: "/assets/contact/contact-s5-shetty.jpg",
    },
];

export default function ContactTeam() {
    return (
        <section className="contact-s5-section" aria-labelledby="contact-s5-title">
            <div className="contact-s5-inner">
                <div className="contact-s5-head">
                    <div className="about-s4-tag">
                        <span className="about-s4-corner about-s4-corner--tl" />
                        <span className="about-s4-corner about-s4-corner--tr" />
                        <span className="about-s4-corner about-s4-corner--bl" />
                        <span className="about-s4-corner about-s4-corner--br" />
                        <span className="about-s4-tag-text">OUR MARKETING TEAM</span>
                    </div>

                    <h2 id="contact-s5-title" className="contact-s5-heading">
                        <span>Connect with Our</span> <span>Regional Team.</span>
                    </h2>
                </div>

                <ul className="contact-s5-cards">
                    {TEAM.map((person) => (
                        <li key={person.name} className="contact-s5-card">
                            <p className="contact-s5-region">{person.region}</p>

                            <img
                                className="contact-s5-photo"
                                src={person.image}
                                alt={person.name}
                                width="603"
                                height="600"
                                loading="lazy"
                            />

                            <div className="contact-s5-info">
                                <h3 className="contact-s5-name">{person.name}</h3>
                                <div className="contact-s5-contact">
                                    <p className="contact-s5-detail">{person.email}</p>
                                    <p className="contact-s5-detail">{person.phone}</p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}