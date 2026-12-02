import PageHeroBg from "../ui/PageHeroBg";

export default function ContactHero() {
    return (
        <section
            className="about-s1-hero contact-s1-hero"
            aria-labelledby="contact-s1-title"
        >
            <PageHeroBg />
            <div className="contact-s1-content">
                <div className="contact-s1-left">
                    <div className="about-s1-tag">
                        <span className="about-s1-corner about-s1-corner--tl" />
                        <span className="about-s1-corner about-s1-corner--tr" />
                        <span className="about-s1-corner about-s1-corner--bl" />
                        <span className="about-s1-corner about-s1-corner--br" />
                        <span className="about-s1-tag-text">CONTACT US</span>
                    </div>

                    <h1 id="contact-s1-title" className="about-s1-heading">
                        <span>Let’s Talk About Your</span>{" "}
                        <span>Application.</span>
                    </h1>
                </div>

                <div className="contact-s1-side">
                    <div className="red-line" aria-hidden="true" />
                    <p className="contact-s1-text">
                        Looking for the right product, need help with an
                        application or want to get in touch with our team?
                    </p>
                </div>
            </div>
        </section>
    );
}