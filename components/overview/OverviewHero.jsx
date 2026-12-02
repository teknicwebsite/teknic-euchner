import PageHeroBg from "../ui/PageHeroBg";

export default function OverviewHero() {
    return (
        <section
            className="about-s1-hero contact-s1-hero"
            aria-labelledby="overview-s1-title"
        >
            <PageHeroBg />
            <div className="about-s1-content">
                <div className="about-s1-tag">
                    <span className="about-s1-corner about-s1-corner--tl" />
                    <span className="about-s1-corner about-s1-corner--tr" />
                    <span className="about-s1-corner about-s1-corner--bl" />
                    <span className="about-s1-corner about-s1-corner--br" />
                    <span className="about-s1-tag-text">OVERVIEW</span>
                </div>

                <h1 id="overview-s1-title" className="about-s1-heading">
                    <span>Growing Through</span>{" "}
                    <span>Expertise and Innovation.</span>
                </h1>
            </div>
        </section>
    );
}