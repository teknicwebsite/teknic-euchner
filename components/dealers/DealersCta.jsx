import Link from "next/link";

export default function DealersCta() {
    return (
        <section className="about-s10-section dealers-s5">
            <div className="about-s10-content">
                <h2 className="about-s10-heading">Need Teknic Euchner Products?</h2>

                <div className="about-s10-lower">
                    <div className="about-s10-body">
                        <div className="red-line"></div>
                        <p className="about-s10-desc dealers-s5-desc">
                            Find a dealer near you and get connected with the right
                            product for your application.
                        </p>
                    </div>

                    <div className="about-s10-buttons">
                        {/* Not linked yet (same as the other pages: linked at the end) */}
                        <Link
                            href="/products"
                            className="talk-expert-button-2 about-s10-btn dealers-s5-explore"
                        >
                            Explore Our Products
                        </Link>

                        {/* Scrolls to the dealer finder once Section 2 has id="dealer-finder" */}
                        <Link
                            href="#dealer-finder"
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