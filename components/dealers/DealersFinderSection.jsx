import { getDealers } from "../../lib/dealers";
import DealersFinder from "./DealersFinder";

export default async function DealersFinderSection() {
    const data = await getDealers();

    return (
        <section
            id="dealer-finder"
            className="dealers-s2-section"
            aria-labelledby="dealers-s2-title"
        >
            <div className="dealers-s2-inner">
                {/* Heading row: reuses the Overview Section 4 head pattern and the About tag */}
                <div className="overview-s4-head">
                    <div className="overview-s4-title-col">
                        <div className="about-s4-tag">
                            <span className="about-s4-corner about-s4-corner--tl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--tr" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--bl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--br" aria-hidden="true" />
                            <span className="about-s4-tag-text">Our Dealer Network</span>
                        </div>

                        <h2 id="dealers-s2-title" className="overview-s4-heading">
                            <span>Connect with a Dealer</span>
                            <span>Near You.</span>
                        </h2>
                    </div>

                    <div className="overview-s4-side">
                        <span className="red-line" aria-hidden="true" />
                        <div className="overview-s4-text">
                            <p>
                                Our dealer network helps customers access Teknic Euchner products
                                across industrial markets in India.
                            </p>
                            <p>
                                Select your city or region below to find the available Teknic Euchner
                                dealer and contact details.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Sidebar + results */}
                <DealersFinder initialData={data} />
            </div>
        </section>
    );
}