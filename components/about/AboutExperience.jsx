/* No "use client" and no scroll code: the stacking is pure CSS (position: sticky),
   the same as the Home "Why Teknic Euchner" section.
   Images are the existing Home files in /public/assets/. */
const ROWS = [
    {
        heading: "German Engineering Know-How",
        desc: "Engineering knowledge and technology developed through Euchner Germany's long history in industrial switching and control.",
        image: "/assets/home/why-industry-needs.png",
    },
    {
        heading: "Indian Manufacturing Expertise",
        desc: "Manufacturing experience developed in India to serve the requirements of industrial customers.",
        image: "/assets/home/why-engineering.png",
    },
    {
        heading: "Machine-Tool Expertise",
        desc: "Products and experience developed around the requirements of machine tools and industrial equipment.",
        image: "/assets/home/why-reliable.png",
    },
    {
        heading: "Quality Focus",
        desc: "A continued focus on customer requirements, product quality and continual improvement.",
        image: "/assets/home/why-robust.png",
    },
    {
        heading: "Application-Focused Solutions",
        desc: "Sensing, switching and control products designed around practical industrial applications.",
        image: "/assets/home/why-industry-focused.png",
    },
];

export default function AboutExperience() {
    return (
        <section className="about-s8-section" aria-labelledby="about-s8-title">
            <div className="about-s8-inner">
                {/* ---------- Head ---------- */}
                <div className="about-s8-head">
                    <div className="about-s4-tag">
                        <span className="about-s4-corner about-s4-corner--tl" />
                        <span className="about-s4-corner about-s4-corner--tr" />
                        <span className="about-s4-corner about-s4-corner--bl" />
                        <span className="about-s4-corner about-s4-corner--br" />
                        <span className="about-s4-tag-text">QUALITY</span>
                    </div>

                    <h2 id="about-s8-title" className="about-s8-heading">
                        <span>Experience That Supports</span>{" "}
                        <span>Industrial Applications.</span>
                    </h2>
                </div>

                {/* ---------- Stacking rows (same classes as Home) ---------- */}
                <div className="why-teknic-stack">
                    {ROWS.map((row, i) => (
                        <article
                            className="why-teknic-row"
                            key={row.heading}
                            /* Later rows sit above earlier ones, so each new row
                               slides up over the row stuck before it. */
                            style={{ "--why-z": i + 1 }}
                        >
                            <div className="why-teknic-text">
                                <h3 className="why-teknic-row-heading">{row.heading}</h3>
                                <p className="why-teknic-row-desc">{row.desc}</p>
                            </div>

                            <div className="why-teknic-media">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={row.image}
                                    alt=""
                                    width="383"
                                    height="190"
                                    decoding="async"
                                />
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}