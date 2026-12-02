import PageHeroBg from "../ui/PageHeroBg";

export default function EventsHero() {
    return (
        <section
            className="about-s1-hero contact-s1-hero"
            aria-labelledby="events-s1-title"
        >
            <PageHeroBg />
            <div className="contact-s1-content">
                <div className="events-s1-left">
                    <div className="about-s1-tag">
                        <span className="about-s1-corner about-s1-corner--tl" />
                        <span className="about-s1-corner about-s1-corner--tr" />
                        <span className="about-s1-corner about-s1-corner--bl" />
                        <span className="about-s1-corner about-s1-corner--br" />
                        <span className="about-s1-tag-text">EVENTS</span>
                    </div>

                    <h1 id="events-s1-title" className="about-s1-heading">
                        <span>Celebrating Our People,</span>{" "}
                        <span>Moments and Milestones.</span>
                    </h1>
                </div>

                <div className="dealers-s1-side">
                    <div className="red-line" aria-hidden="true" />
                    <p className="contact-s1-text">
                        Our events bring our teams together to celebrate
                        important occasions, recognise contributions and create
                        opportunities to connect beyond our everyday work.
                    </p>
                </div>
            </div>
        </section>
    );
}