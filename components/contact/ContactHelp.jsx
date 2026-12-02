const CARDS = [
    {
        icon: "/assets/contact/contact-s2-email.svg",
        title: "Email",
        value: "marketing@teknic-euchner.co.in",
    },
    {
        icon: "/assets/contact/contact-s2-phone.svg",
        title: "Bangalore",
        value: "+91 (080) 28520713 / 28522717",
    },
    {
        icon: "/assets/contact/contact-s2-phone.svg",
        title: "Mumbai",
        value: "+91 (022) 45767712",
    },
];

export default function ContactHelp() {
    return (
        <section
            className="contact-s2-section"
            aria-labelledby="contact-s2-title"
        >
            <div className="contact-s2-inner">
                <div className="contact-s2-head">
                    <div className="contact-s2-title-col">
                        <div className="about-s4-tag">
                            <span className="about-s4-corner about-s4-corner--tl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--tr" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--bl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--br" aria-hidden="true" />
                            <span className="about-s4-tag-text">GET IN TOUCH</span>
                        </div>

                        <h2 id="contact-s2-title" className="contact-s2-heading">
                            We’re Here to Help.
                        </h2>
                    </div>

                    <div className="contact-s2-side">
                        <div className="red-line" aria-hidden="true" />
                        <p className="contact-s2-intro">
                            We'd love to hear from you. Whether you have a technical query, need a custom quote, or want
                            to discuss a project, our team is here to help.
                        </p>
                    </div>
                </div>

                <ul className="contact-s2-cards">
                    {CARDS.map((card) => (
                        <li className="contact-s2-card" key={card.title}>
                            <span className="about-s4-corner about-s4-corner--tl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--tr" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--bl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--br" aria-hidden="true" />

                            <span className="contact-s2-icon">
                                <img src={card.icon} alt="" width="18" height="18" loading="lazy" decoding="async" />
                            </span>

                            <div className="contact-s2-card-text">
                                <h3 className="contact-s2-card-title">{card.title}</h3>
                                <p className="contact-s2-card-value">{card.value}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}