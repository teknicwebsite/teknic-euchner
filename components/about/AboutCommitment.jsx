import Link from "next/link";

/* No "use client": this section is static.
   Tag reuses the Section 1 tag classes. Buttons reuse the Section 10
   (Home find-solution) button classes: size, colours, cut corner, shine. */

// Change these two if the buttons should go somewhere else.
const TALK_HREF = "/contact";
const EXPLORE_HREF = "/products";

export default function AboutCommitment() {
    return (
        <section className="about-s9-section" aria-labelledby="about-s9-title">
            <div className="about-s9-inner">
                {/* ---------- Image ---------- */}
                <div className="about-s9-media about-chg-9-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/assets/about/about-s9-commitment.webp"
                        alt="Technician inspecting a lathe with a checklist on a tablet"
                        width="610"
                        height="479"
                        decoding="async"
                    />
                </div>

                {/* ---------- Content ---------- */}
                <div className="about-s9-content about-chg-9-content">
                    <div className="about-s9-head">
                        <div className="about-s1-tag">
                            <span className="about-s1-corner about-s1-corner--tl" />
                            <span className="about-s1-corner about-s1-corner--tr" />
                            <span className="about-s1-corner about-s1-corner--bl" />
                            <span className="about-s1-corner about-s1-corner--br" />
                            <span className="about-s1-tag-text">OUR COMMITMENT</span>
                        </div>

                        <h2
                            id="about-s9-title"
                            className="about-s9-heading about-chg-9-heading"
                        >
                            <span>Reliable Products.</span>{" "}
                            <span>Practical Solutions.</span>
                        </h2>
                    </div>

                    <div className="about-s9-body">
                        <div className="red-line"></div>
                        <div className="about-s9-text about-chg-9-text">
                            <p>
                                Our commitment is simple: industrial control gear that meets
                                your requirements and keeps your machines running. We build on
                                Euchner Germany’s engineering heritage and Teknic India’s
                                manufacturing experience to serve the changing needs of
                                industry.
                            </p>
                            <p>
                                Every product is made to perform in demanding conditions, and
                                every customer can count on responsive support from selection
                                to supply. Our focus stays on quality, reliability and
                                solutions that deliver real value in practical industrial
                                applications.
                            </p>
                        </div>
                    </div>

                    <div className="about-s9-buttons">
                        <Link
                            href={TALK_HREF}
                            className="talk-expert-button-2 about-s9-btn"
                        >
                            Talk to Our Team
                        </Link>
                        <Link
                            href={EXPLORE_HREF}
                            className="explore-products-button-2 about-s9-btn"
                        >
                            Explore Our Products
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}