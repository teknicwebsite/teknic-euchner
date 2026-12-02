"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const PARAGRAPHS = [
    "Teknic Euchner products are made at our manufacturing facilities in Bangalore and Navi Mumbai. Bangalore has been our home since the joint venture began in 1989 with technology transfer from Euchner Germany. In 2013 we added Navi Mumbai, which produces M12 connectors and safety switch solenoids.",
    "Production is backed by continual testing and computer controlled inspection, and every switch is tested before dispatch, including checks to IP67 protection. Our quality system is ISO 9001:2015 certified.",
    "The result is consistency from the first unit to the thousandth, and products built around the practical needs of industrial applications.",
];

export default function AboutManufacturing() {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;

        if (typeof IntersectionObserver === "undefined") {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setVisible(true);
                    observer.disconnect(); // plays once
                }
            },
            { threshold: 0.6 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`about-s5-section${visible ? " is-visible" : ""}`}
            aria-labelledby="about-s5-title"
        >
            <div className="about-s5-media" aria-hidden="true">
                <Image
                    src="/assets/about/about-s5-manufacturing-bg.webp"
                    alt=""
                    width={1713}
                    height={895}
                    sizes="100vw"
                />
            </div>

            <div className="about-s5-card about-chg-5-card">
                <span className="about-s5-corner about-s5-corner--tl" />
                <span className="about-s5-corner about-s5-corner--tr" />
                <span className="about-s5-corner about-s5-corner--bl" />
                <span className="about-s5-corner about-s5-corner--br" />

                <div className="about-s1-tag">
                    <span className="about-s1-corner about-s1-corner--tl" />
                    <span className="about-s1-corner about-s1-corner--tr" />
                    <span className="about-s1-corner about-s1-corner--bl" />
                    <span className="about-s1-corner about-s1-corner--br" />
                    <span className="about-s1-tag-text">MANUFACTURING</span>
                </div>

                <h2
                    id="about-s5-title"
                    className="about-s5-heading about-chg-5-heading"
                >
                    <span>Precision Built in India.</span>{" "}
                    <span>Tested Before It Ships.</span>
                </h2>

                <div className="about-s5-body">
                    <div className="red-line"></div>
                    <div className="about-s5-text">
                        {PARAGRAPHS.map((p, i) => (
                            <p key={i}>{p}</p>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}