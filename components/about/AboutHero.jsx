export default function AboutHero() {
    return (
        <section className="about-s1-hero" aria-labelledby="about-s1-title">
            <div className="about-s1-content">
                <div className="about-s1-tag">
                    <span className="about-s1-corner about-s1-corner--tl" />
                    <span className="about-s1-corner about-s1-corner--tr" />
                    <span className="about-s1-corner about-s1-corner--bl" />
                    <span className="about-s1-corner about-s1-corner--br" />
                    <span className="about-s1-tag-text">ABOUT US</span>
                </div>

                <h1 id="about-s1-title" className="about-s1-heading">
                    <span>We Bring Engineering and</span>{" "}
                    <span>Experience Together.</span>
                </h1>
            </div>
        </section>
    );
}