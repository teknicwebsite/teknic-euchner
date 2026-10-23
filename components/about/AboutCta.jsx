import Link from "next/link";

/* Static section. Same structure as the Home find-solution block, on white.
   Buttons reuse .talk-expert-button-2 / .explore-products-button-2. */

// Change these two if the buttons should go somewhere else.
const CONTACT_HREF = "/contact";
const DEALERS_HREF = "/dealers";

export default function AboutCta() {
    return (
        <section className="about-s10-section about-chg-10-section" aria-labelledby="about-s10-title">
            <div className="about-s10-content">
                <h2 id="about-s10-title" className="about-s10-heading">
                    <span>Looking for the Right</span>{" "}
                    <span>Industrial Control Solution?</span>
                </h2>

                <div className="about-s10-lower">
                    <div className="about-s10-body">
                        <div className="red-line"></div>
                        <p className="about-s10-desc about-chg-10-desc">
                            Tell us about your machine, equipment or application, and our team
                            will help you identify the right Teknic Euchner product for your
                            requirements
                        </p>
                    </div>

                    <div className="about-s10-buttons">
                        <Link
                            href={CONTACT_HREF}
                            className="talk-expert-button-2 about-s10-btn"
                        >
                            Contact Us
                        </Link>
                        <Link
                            href={DEALERS_HREF}
                            className="explore-products-button-2 about-s10-btn"
                        >
                            Find Our Dealers
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}