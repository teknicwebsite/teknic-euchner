/* No "use client" and no scroll code: the stacking is pure CSS (position: sticky),
   so scrolling stays 100% native and smooth.

   Row 0 is the "Built Around What Industry Needs." intro row (as in Figma).
   Image files go in public/assets/. */
const ROWS = [
    {
        heading: "Built Around What Industry Needs.",
        desc: "Industrial environments leave little room for uncertainty. That's why our approach combines engineering expertise, robust materials and manufacturing experience to create products designed for dependable performance.",
        image: "/assets/home/why-industry-needs.png",
    },
    {
        heading: "Engineering Expertise",
        desc: "Built on decades of experience and strengthened by Euchner Germany's engineering heritage.",
        image: "/assets/home/why-engineering.png",
    },
    {
        heading: "Reliable Performance",
        desc: "Products designed to deliver consistent operation in demanding industrial environments.",
        image: "/assets/home/why-reliable.png",
    },
    {
        heading: "Robust Construction",
        desc: "Quality materials, precision manufacturing and application-focused design for long-term performance.",
        image: "/assets/home/why-robust.png",
    },
    {
        heading: "Industry-Focused Solutions",
        desc: "Products developed around the practical requirements of machines, automation systems and industrial equipment.",
        image: "/assets/home/why-industry-focused.png",
    },
    {
        heading: "Quality as a Standard",
        desc: "Our commitment to quality extends from product development and manufacturing to customer service.",
        image: "/assets/home/why-industry-needs.png",
    },
];

export default function WhyTeknicSection() {
    return (
        <section
            id="why-teknic"
            className="why-teknic"
            aria-labelledby="why-teknic-heading"
        >
            <div className="why-teknic-inner">
                <h2 className="why-teknic-heading" id="why-teknic-heading">
                    Why Teknic Euchner
                </h2>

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