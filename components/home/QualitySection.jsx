import ScrollButton from "./ScrollButton";

export default function QualitySection() {
    return (
        <section id="quality" className="quality-section">
            <div className="quality-image-wrap">
                <img
                    src="/assets/home/teknic-quality.webp"
                    alt="Precision machined component with TEKNIC branding"
                    className="quality-image"
                />
            </div>

            <div className="quality-content">
                <h2 className="quality-heading">
                    Quality Isn&apos;t an Inspection.<br />
                    It&apos;s a Commitment.
                </h2>

                <div className="quality-body-wrap">
                    <div className="red-line"></div>

                    <div className="quality-text-group">
                        <p className="quality-text">
                            For industrial components, quality is about more than
                            meeting a specification.
                        </p>
                        <p className="quality-text">
                            It&apos;s about consistent performance.<br />
                            It&apos;s about dependable operation.<br />
                            It&apos;s about building components that customers can
                            specify with confidence.
                        </p>
                        <p className="quality-text">
                            At Teknic Euchner, quality is built into our approach to
                            product development, manufacturing and customer service.
                        </p>
                    </div>
                </div>

                <ScrollButton
                    className="quality-button"
                    id="qualityButton"
                    targetId="quality-policy"
                >
                    View Our Quality Policy
                </ScrollButton>
            </div>
        </section>
    );
}