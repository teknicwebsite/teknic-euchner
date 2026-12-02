import Image from "next/image";
import { QPOLICY_S4 } from "../../data/quality-policy";

const PHOTO_SIZES = {
    large: "(max-width: 1100px) 60vw, 360px",
    top: "(max-width: 1100px) 30vw, 180px",
    bottom: "(max-width: 1100px) 30vw, 180px",
};

export default function QualityPolicyCommitment() {
    const { tag, heading, paragraphs, photos } = QPOLICY_S4;

    return (
        <section className="qpolicy-s4-section" aria-labelledby="qpolicy-s4-title">
            <div className="qpolicy-s4-inner">
                <div className="qpolicy-s4-photos">
                    {photos.map((photo) => (
                        <Image
                            key={photo.src}
                            className={`qpolicy-s4-photo qpolicy-s4-photo--${photo.pos}`}
                            src={photo.src}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                            sizes={PHOTO_SIZES[photo.pos]}
                        />
                    ))}
                </div>

                <div className="qpolicy-s4-content">
                    <div className="qpolicy-s4-head">
                        <div className="about-s4-tag">
                            <span className="about-s4-corner about-s4-corner--tl" />
                            <span className="about-s4-corner about-s4-corner--tr" />
                            <span className="about-s4-corner about-s4-corner--bl" />
                            <span className="about-s4-corner about-s4-corner--br" />
                            <span className="about-s4-tag-text">{tag}</span>
                        </div>

                        <h2 id="qpolicy-s4-title" className="about-s2-heading">
                            <span>{heading[0]}</span>{" "}
                            <span>{heading[1]}</span>
                        </h2>
                    </div>

                    <div className="qpolicy-s4-body">
                        <div className="red-line" aria-hidden="true" />
                        <div className="about-s2-text">
                            {paragraphs.map((text) => (
                                <p key={text}>{text}</p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}