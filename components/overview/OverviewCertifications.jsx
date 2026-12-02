export default function OverviewCertifications() {
    return (
        <section
            className="certifications"
            aria-labelledby="overview-s6-title"
        >
            <div className="cert-row">
                <div className="cert-left">
                    <h2 id="overview-s6-title" className="cert-heading">
                        TEEPL Certifications
                    </h2>

                    <div className="cert-body">
                        <div className="red-line"></div>
                        <p className="cert-text">
                            Our certifications reflect our commitment to maintaining defined
                            quality and operational standards across our organisation.
                        </p>
                    </div>
                </div>

                <div className="cert-logos">
                    <div className="cert-logo cert-logo--iso">
                        <img
                            src="/assets/home/cert-iso.webp"
                            alt="ISO 9001:2015 certified company"
                            width="124.81"
                            height="124"
                        />
                    </div>

                    <div className="cert-logo">
                        <img
                            src="/assets/home/cert-ul.webp"
                            alt="UL certification mark"
                            width="124"
                            height="124"
                        />
                    </div>

                    <div className="cert-logo">
                        <img
                            src="/assets/home/cert-csa.webp"
                            alt="CSA certification mark"
                            width="124"
                            height="124"
                        />
                    </div>

                    <div className="cert-logo cert-logo--bordered">
                        <img
                            src="/assets/home/cert-gptw.webp"
                            alt="Great Place To Work Certified, May 2024 to May 2025, India"
                            width="124"
                            height="124"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}