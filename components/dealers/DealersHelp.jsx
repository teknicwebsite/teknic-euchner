import Image from "next/image";
import Link from "next/link";

export default function DealersHelp() {
    return (
        <section className="dealers-s4">
            <Image
                src="/assets/dealers/dealers-s4-arc.webp"
                alt=""
                width={300}
                height={100}
                className="dealers-s4-arc"
                aria-hidden="true"
            />

            <div className="dealers-s4-inner">
                <div className="dealers-s4-media">
                    <Image
                        src="/assets/about/about-s9-commitment.webp"
                        alt="Technician operating a CNC machine"
                        fill
                        sizes="(max-width: 1100px) 100vw, 610px"
                        className="dealers-s4-img"
                    />
                </div>

                <div className="dealers-s4-content">
                    <div className="dealers-s4-top">
                        <span className="dealers-s4-badge">
                            <i className="dealers-s4-corner dealers-s4-corner-tl" aria-hidden="true" />
                            <i className="dealers-s4-corner dealers-s4-corner-tr" aria-hidden="true" />
                            <i className="dealers-s4-corner dealers-s4-corner-bl" aria-hidden="true" />
                            <i className="dealers-s4-corner dealers-s4-corner-br" aria-hidden="true" />
                            <span className="dealers-s4-badge-text">Need Help?</span>
                        </span>

                        <h2 className="dealers-s4-title">Looking for the Right Dealer?</h2>

                        <div className="dealers-s4-copy">
                            <span className="dealers-s4-line" aria-hidden="true" />
                            <p className="dealers-s4-text">
                                Tell us about your location, machine or application and our team
                                can help connect you with the appropriate Teknic Euchner dealer.
                            </p>
                        </div>
                    </div>

                    <Link href="/contact" className="talk-expert-button-2">
                        Talk to Our Team
                    </Link>
                </div>
            </div>
        </section>
    );
}