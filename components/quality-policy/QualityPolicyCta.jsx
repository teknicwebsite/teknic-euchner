import Link from "next/link";
import { QPOLICY_S7 } from "../../data/quality-policy";

export default function QualityPolicyCta() {
    return (
        <section
            className="about-s10-section qpolicy-s7-section"
            aria-labelledby="qpolicy-s7-heading"
        >
            <div className="about-s10-content">
                <h2 id="qpolicy-s7-heading" className="about-s10-heading">
                    {QPOLICY_S7.heading.map((line) => (
                        <span key={line}>{line}</span>
                    ))}
                </h2>

                <div className="about-s10-lower">
                    <div className="about-s10-body">
                        <div className="red-line" />
                        <p className="about-s10-desc qpolicy-s7-desc">{QPOLICY_S7.text}</p>
                    </div>

                    <Link
                        href={QPOLICY_S7.button.href}
                        className="explore-products-button-2 about-s10-btn"
                    >
                        {QPOLICY_S7.button.label}
                    </Link>
                </div>
            </div>
        </section>
    );
}