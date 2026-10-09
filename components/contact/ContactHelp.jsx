const CARDS = [
    {
        icon: "/assets/contact/contact-s2-email.svg",
        title: "Email",
        value: "marketing@teknic-euchner.co.in",
    },
    {
        icon: "/assets/contact/contact-s2-phone.svg",
        title: "Bangalore",
        value: "+91 (080) 28520713",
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
                            Whether you need product information, application
                            support or details about our dealer network, our
                            team is available to help.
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
                                <img src={card.icon} alt="" width="18" height="18" />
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