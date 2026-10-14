"use client";

import { useRouter } from "next/navigation";

export default function ContactCta() {
    const router = useRouter();

    return (
        <section className="contact-s6-section" aria-labelledby="contact-s6-title">
            <div className="contact-s6-stack">
                <div className="contact-s6-head">
                    <div className="about-s1-tag">
                        <span className="about-s1-corner about-s1-corner--tl" />
                        <span className="about-s1-corner about-s1-corner--tr" />
                        <span className="about-s1-corner about-s1-corner--bl" />
                        <span className="about-s1-corner about-s1-corner--br" />
                        <span className="about-s1-tag-text">SEND US YOUR REQUIREMENT</span>
                    </div>

                    <h2 id="contact-s6-title" className="contact-s6-heading">
                        Tell Us What You Need.
                    </h2>
                </div>

                <div className="contact-s6-body">
                    <div className="red-line" aria-hidden="true" />
                    <p className="contact-s6-text">
                        For opportunities with Teknic Euchner, get in touch with our team
                        and share your details.
                    </p>
                </div>

                <button
                    type="button"
                    className="contact-s6-button"
                    onClick={() => router.push("/contact")}
                >
                    Get in Touch
                </button>
            </div>
        </section>
    );
}


