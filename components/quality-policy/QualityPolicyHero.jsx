import { QPOLICY_S1 } from "../../data/quality-policy";
import PageHeroBg from "../ui/PageHeroBg";

export default function QualityPolicyHero() {
    return (
        <section
            className="about-s1-hero contact-s1-hero"
            aria-labelledby="qpolicy-s1-title"
        >
            <PageHeroBg />
            <div className="contact-s1-content products-s1-content">
                <div className="dealers-s1-left">
                    <div className="about-s1-tag">
                        <span className="about-s1-corner about-s1-corner--tl" />
                        <span className="about-s1-corner about-s1-corner--tr" />
                        <span className="about-s1-corner about-s1-corner--bl" />
                        <span className="about-s1-corner about-s1-corner--br" />
                        <span className="about-s1-tag-text">{QPOLICY_S1.tag}</span>
                    </div>

                    <h1 id="qpolicy-s1-title" className="about-s1-heading">
                        <span>{QPOLICY_S1.heading[0]}</span>{" "}
                        <span>{QPOLICY_S1.heading[1]}</span>
                    </h1>
                </div>

                <div className="dealers-s1-side products-s1-side">
                    <div className="red-line" aria-hidden="true" />
                    <div className="dealers-s1-text qpolicy-s1-text">
                        {QPOLICY_S1.paragraphs.map((text) => (
                            <p key={text} className="contact-s1-text">
                                {text}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}