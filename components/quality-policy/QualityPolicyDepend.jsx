import Image from "next/image";
import { QPOLICY_S6 } from "../../data/quality-policy";

export default function QualityPolicyDepend() {
    return (
        <section className="qpolicy-s6-section" aria-labelledby="qpolicy-s6-title">
            <div className="qpolicy-s6-inner">
                <div className="qpolicy-s6-head">
                    <div className="qpolicy-s6-title-col">
                        <div className="about-s4-tag">
                            <span className="about-s4-tag-text">{QPOLICY_S6.tag}</span>
                            <span className="about-s4-corner about-s4-corner--tl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--tr" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--bl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--br" aria-hidden="true" />
                        </div>

                        <h2 id="qpolicy-s6-title" className="qpolicy-s6-heading">
                            {QPOLICY_S6.heading}
                        </h2>
                    </div>

                    <div className="qpolicy-s6-side">
                        <span className="red-line" aria-hidden="true" />
                        <div className="qpolicy-s6-text">
                            {QPOLICY_S6.paragraphs.map((text) => (
                                <p key={text}>{text}</p>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="qpolicy-s6-media">
                    <Image
                        className="qpolicy-s6-photo"
                        src={QPOLICY_S6.image.src}
                        alt={QPOLICY_S6.image.alt}
                        width={736}
                        height={736}
                        sizes="(max-width: 1100px) 100vw, 610px"
                    />
                </div>
            </div>
        </section>
    );
}