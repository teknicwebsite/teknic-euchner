import Link from "next/link";
export default function OverviewCta() {
    return (
        <section
            className="about-s10-section overview-s10-section"
            aria-labelledby="overview-s10-heading"
        >
            <div className="about-s10-content">
                <h2 id="overview-s10-heading" className="about-s10-heading">
                    <span>Looking for Expertise in the</span>
                    <span>Control Gear Industry?</span>
                </h2>

                <div className="about-s10-lower">
                    <div className="about-s10-body">
                        <div className="red-line" />
                        <p className="about-s10-desc overview-s10-desc">
                            Explore our products and discover industrial control gear
                            designed for reliable performance across demanding
                            applications.
                        </p>
                    </div>

                    <Link href="/products" className="explore-products-button-2 about-s10-btn">
                        Explore Our Products
                    </Link>
                </div>
            </div>
        </section>
    );
}