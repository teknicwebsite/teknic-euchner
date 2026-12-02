const TEAM = [
    {
        region: "South Region",
        name: "Mr. A. B. Ravindranath",
        email: "a.b.ravindranath@teknic-euchner.co.in",
        phone: "+91 98454 84552",
    },
    {
        region: "South Region",
        name: "Mr. Nishan Shetty",
        email: "nishan.shetty@teknic-euchner.co.in",
        phone: "+91 96113 41676",
    },
    {
        region: "North Region",
        name: "Mr. Anil Puri",
        email: "anil.puri@teknic-euchner.co.in",
        phone: "+91 88006 72618",
    },
    {
        region: "West Region",
        name: "Mr. M. R. Lokhande",
        email: "mr.lokhande@teknic-euchner.co.in",
        phone: "+91 93703 23923",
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
                        <li
                            key={person.name}
                            className="contact-s2-card contact-s5-team-card"
                        >
                            <span className="about-s4-corner about-s4-corner--tl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--tr" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--bl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--br" aria-hidden="true" />

                            {/* Pin icon = region. For a call icon use
                                /assets/contact/contact-s2-phone.svg (18 x 18) and drop contact-s3-icon */}
                            <span className="contact-s2-icon contact-s3-icon">
                                <img
                                    src="/assets/contact/contact-s3-pin.svg"
                                    alt=""
                                    width="14"
                                    height="20"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </span>

                            <div className="contact-s5-info">
                                <p className="contact-s5-region">{person.region}</p>
                                <h3 className="contact-s5-name">{person.name}</h3>
                                <div className="contact-s5-contact">
                                    <p className="contact-s5-detail">{person.email}</p>
                                    <p className="contact-s5-detail">{person.phone}</p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="contact-s5-note">
                    <p className="contact-s5-detail">
                        For enquiries specific to your region, please reach out to your
                        regional marketing contact above.
                    </p>
                    <p className="contact-s5-detail">
                        For all other queries, write to us at
                        <a href="mailto:[EMAIL_ADDRESS]"> marketing@teknic-euchner.co.in</a>.
                    </p>
                </div>
            </div>
        </section>
    );
}