import Link from "next/link";
import ScrollButton from "./ScrollButton";

export default function FindSolutionSection() {
    return (
        <section id="find-solution" className="find-solution">
            <div className="find-solution-content">
                <h2 className="find-solution-heading">
                    Let&rsquo;s Find the Right Solution{" "}<br />
                    for Your Application.
                </h2>

                <div className="find-solution-lower">
                    <div className="find-solution-body">
                        <div className="red-line"></div>

                        <p className="find-solution-desc">
                            Find an authorised dealer near you and get connected
                            with the right product. Whether you&apos;re designing
                            a new machine, upgrading an existing system or looking
                            for a reliable replacement, our team can help you
                            identify the right control gear for your requirements
                            for your application.
                        </p>
                    </div>

                    <div className="find-solution-buttons">
                        <ScrollButton
                            className="talk-expert-button-2"
                            id="findSolutionExpertButton"
                            href="/contact"
                        >
                            Talk to an Expert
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