import Image from "next/image";

/* No "use client" and no scroll code: the stacking is pure CSS (position: sticky),
   so scrolling stays 100% native and smooth.

   Row 0 is the "Built Around What Industry Needs." intro row (as in Figma).
   Image files go in public/assets/. */
const ROWS = [
    {
        heading: "German technology, Indian manufacturing",
        desc: "Direct technology transfer from EUCHNER, Germany's industrial safety engineering expertise, built and tested in-house across our Bangalore and Navi Mumbai facilities.",
        image: "/assets/overview/sets-apart-german-technology.webp",
        position: "50% 35%",
    },
    {
        heading: "Three decades of precision engineering",
        desc: "Serving the control gear needs of machine tool, automation, and industrial equipment manufacturers since 1989.",
        image: "/assets/overview/sets-apart-precision-engineering.webp",
        position: "50% 50%",
    },
    {
        heading: "Full-spectrum product range",
        desc: "Inductive proximity switches, single and multiple limit switches, precision positioning switches, photoelectric sensors, M12 cable connectors, and solenoids for safety switch applications, all engineered to international standards.",
        image: "/assets/overview/sets-apart-product-range.webp",
        position: "50% 65%",
    },
    {
        heading: "Rigorous quality standards",
        desc: "IP67 protection across our range, CE/CSA/UL approvals, and switches rated for up to 50 million operating cycles.",
        image: "/assets/overview/sets-apart-quality-standards.webp",
        position: "50% 50%",
    },
    {
        heading: "A committed partner network",
        desc: "Backed by a competent marketing setup and selling partners who understand industrial automation and safety needs on the ground.",
        image: "/assets/overview/sets-apart-partner-network.webp",
        position: "50% 35%",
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
                    What Sets Us Apart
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
                                <Image
                                    src={row.image}
                                    alt=""
                                    width={383}
                                    height={190}
                                    sizes="(max-width: 1100px) 100vw, 383px"
                                    loading="eager"
                                    fetchPriority="low"
                                    style={{ objectPosition: row.position }}
                                />
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}