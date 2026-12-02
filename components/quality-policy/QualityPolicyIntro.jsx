import Image from "next/image";
import { QPOLICY_S2 } from "../../data/quality-policy";

export default function QualityPolicyIntro() {
    return (
        <section className="qpolicy-s2-section" aria-labelledby="qpolicy-s2-title">
            <div className="qpolicy-s2-inner">
                <div className="qpolicy-s2-left">
                    <div className="qpolicy-s2-head">
                        <div className="about-s4-tag">
                            <span className="about-s4-corner about-s4-corner--tl" />
                            <span className="about-s4-corner about-s4-corner--tr" />
                            <span className="about-s4-corner about-s4-corner--bl" />
                            <span className="about-s4-corner about-s4-corner--br" />
                            <span className="about-s4-tag-text">{QPOLICY_S2.tag}</span>
                        </div>

                        <h2 id="qpolicy-s2-title" className="about-s2-heading">
                            <span>{QPOLICY_S2.heading[0]}</span>{" "}
                            <span>{QPOLICY_S2.heading[1]}</span>
                        </h2>
                    </div>

                    <div className="qpolicy-s2-body">
                        <div className="red-line" aria-hidden="true" />
                        <div className="about-s2-text">
                            {QPOLICY_S2.paragraphs.map((text) => (
                                <p key={text}>{text}</p>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="qpolicy-s2-media">
                    <Image
                        src={QPOLICY_S2.image.src}
                        alt={QPOLICY_S2.image.alt}
                        width={736}
                        height={736}
                        sizes="(max-width: 1100px) 100vw, 600px"
                    />
                </div>
            </div>
        </section>
    );
}