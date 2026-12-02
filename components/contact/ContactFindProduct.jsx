/* Static section. The photo is reused from the About page (no new file).
   The buttons do not navigate yet: wire them up at the end. */
import Image from "next/image";
import Link from "next/link";
export default function ContactFindProduct() {
    return (
        <section className="contact-s7-section" aria-labelledby="contact-s7-title">
            <div className="contact-s7-inner">
                <div className="contact-s7-media">
                    <Image
                        src="/assets/about/about-s9-commitment.webp"
                        width={1024}
                        height={1024}
                        sizes="(max-width: 1100px) 100vw, 610px"
                        alt="Technician holding a tablet beside a lathe machine"
                    />
                </div>

                <div className="contact-s7-content">
                    <div className="contact-s7-head">
                        <div className="about-s4-tag">
                            <span className="about-s4-corner about-s4-corner--tl" />
                            <span className="about-s4-corner about-s4-corner--tr" />
                            <span className="about-s4-corner about-s4-corner--bl" />
                            <span className="about-s4-corner about-s4-corner--br" />
                            <span className="about-s4-tag-text">GET IN TOUCH</span>
                        </div>

                        <h2 id="contact-s7-title" className="contact-s7-heading">
                            <span>Need Help Finding the Right</span>{" "}
                            <span>Product?</span>
                        </h2>
                    </div>

                    <div className="contact-s7-body">
                        <div className="red-line" aria-hidden="true" />
                        <p className="contact-s7-text">
                            Tell us about your machine, equipment or application and we’ll
                            help you find the right Teknic Euchner product.
                        </p>
                    </div>

                    <div className="contact-s7-buttons">
                        <Link href="/dealers" className="talk-expert-button-2 about-s10-btn">
                            Find a Dealer
                        </Link>
                        <Link href="/products" className="explore-products-button-2 about-s10-btn">
                            Explore Our Products
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}