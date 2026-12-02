import PageHeroBg from "../ui/PageHeroBg";

export default function ProductsHero() {
    return (
        <section
            className="about-s1-hero contact-s1-hero"
            aria-labelledby="products-s1-title"
        >
            <PageHeroBg />
            <div className="contact-s1-content products-s1-content">
                <div className="dealers-s1-left">
                    <div className="about-s1-tag">
                        <span className="about-s1-corner about-s1-corner--tl" />
                        <span className="about-s1-corner about-s1-corner--tr" />
                        <span className="about-s1-corner about-s1-corner--bl" />
                        <span className="about-s1-corner about-s1-corner--br" />
                        <span className="about-s1-tag-text">PRODUCTS</span>
                    </div>

                    <h1 id="products-s1-title" className="about-s1-heading">
                        <span>Products Designed for</span>{" "}
                        <span>Precise Control.</span>
                    </h1>
                </div>

                <div className="dealers-s1-side products-s1-side">
                    <div className="red-line" aria-hidden="true" />
                    <div className="dealers-s1-text">
                        <p className="contact-s1-text">
                            Teknic Euchner offers industrial control, sensing and
                            switching products for machine tools, automation and
                            industrial equipment, supporting sensing, positioning,
                            control and machine safety in demanding environments.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}