import PageHeroBg from "../ui/PageHeroBg";

export default function DealersHero() {
    return (
        <section
            className="about-s1-hero contact-s1-hero"
            aria-labelledby="dealers-s1-title"
        >
            <PageHeroBg />
            <div className="contact-s1-content">
                <div className="dealers-s1-left">
                    <div className="about-s1-tag">
                        <span className="about-s1-corner about-s1-corner--tl" />
                        <span className="about-s1-corner about-s1-corner--tr" />
                        <span className="about-s1-corner about-s1-corner--bl" />
                        <span className="about-s1-corner about-s1-corner--br" />
                        <span className="about-s1-tag-text">DEALERS</span>
                    </div>

                    <h1 id="dealers-s1-title" className="about-s1-heading">
                        <span>Find Teknic Euchner</span>{" "}
                        <span>Near You.</span>
                    </h1>
                </div>

                <div className="dealers-s1-side">
                    <div className="red-line" aria-hidden="true" />
                    <div className="dealers-s1-text">
                        <p className="contact-s1-text">
                            Teknic Euchner products are available through our dealer
                            network across major industrial locations in India.
                        </p>
                        <p className="contact-s1-text">
                            Connect with a dealer near you for product information,
                            availability and assistance with your application.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}