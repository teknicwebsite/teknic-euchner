import Link from "next/link";
import ScrollButton from "./ScrollButton";

export default function FindSolutionSection() {
    return (
        <section id="find-solution" className="find-solution">
            <div className="find-solution-content">
                <h2 className="find-solution-heading">
                    Looking for the Right Industrial Control Solution?
                </h2>

                <div className="find-solution-lower">
                    <div className="find-solution-body">
                        <div className="red-line"></div>

                        <p className="find-solution-desc">
                            Tell us about your machine, equipment or application, and
                            our team will help you identify the right Teknic Euchner
                            product for your requirements.
                        </p>
                    </div>

                    <div className="find-solution-buttons">
                        <ScrollButton
                            className="talk-expert-button-2"
                            id="findSolutionExpertButton"
                            href="/contact"
                        >
                            Contact Us
                        </ScrollButton>

                        <Link
                            href="/dealers"
                            className="explore-products-button-2 about-s10-btn"
                            id="findSolutionProductsButton"
                        >
                            Find Our Dealers
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}