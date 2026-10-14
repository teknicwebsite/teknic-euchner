import Link from "next/link";
import { EVENTS_S7 } from "../../data/events";

export default function EventsCta() {
    return (
        <section
            className="about-s10-section events-s7-section"
            aria-labelledby="events-s7-title"
        >
            <div className="about-s10-content">
                <h2 id="events-s7-title" className="about-s10-heading">
                    {EVENTS_S7.heading.map((line) => (
                        <span key={line}>{line}</span>
                    ))}
                </h2>

                <div className="about-s10-lower">
                    <div className="about-s10-body">
                        <div className="red-line"></div>
                        <p className="about-s10-desc">{EVENTS_S7.text}</p>
                    </div>

                    <div className="about-s10-buttons">
                        {/* Not linked yet */}
                        <button
                            type="button"
                            className="talk-expert-button-2 about-s10-btn"
                        >
                            {EVENTS_S7.followLabel}
                        </button>

                        <Link
                            href={EVENTS_S7.contactHref}
                            className="explore-products-button-2 about-s10-btn"
                        >
                            {EVENTS_S7.contactLabel}
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}