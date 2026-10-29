/* No "use client" and no scroll code: the stacking is pure CSS (position: sticky),
   the same as the Home "Why Teknic Euchner" section.
   Images are the existing Home files in /public/assets/. */
const ROWS = [
    {
        heading: "German Engineering Know-How",
        desc: "Technology and design expertise from Euchner Germany, a specialist in industrial safety engineering, brought to India through a joint venture since 1989.",
        image: "/assets/home/why-industry-needs.png",
    },
    {
        heading: "Indian Manufacturing Expertise",
        desc: "Over three decades of manufacturing experience, with facilities in Bangalore and Navi Mumbai built to serve the needs of Indian industry.",
        image: "/assets/home/why-engineering.png",
    },
    {
        heading: "A Complete Control Gear Range",
        desc: "Limit switches, inductive proximity switches, photoelectric sensors, cable connectors and safety switch components from a single source.",
        image: "/assets/home/why-reliable.png",
    },
    {
        heading: "Certified and Compliant",
        desc: "ISO 9001:2015 certified quality, UL and CSA approvals, and products built to EN and IEC standards with IP67 protection.",
        image: "/assets/home/why-robust.png",
    },
    {
        heading: "Trusted Across Industries",
        desc: "Used by manufacturers in machine tools, packaging, automotive and material handling, and supported by regional marketing contacts and a dealer network across India.",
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
                        <span className="about-s4-tag-text">EXPERIENCE</span>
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