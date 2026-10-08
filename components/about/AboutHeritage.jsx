"use client";

import { useEffect, useRef, useState } from "react";

const COLUMNS = [
    {
        title: "Euchner Germany",
        textW: 328,
        paragraphs: [
            "Founded in 1940, Euchner has a long history in industrial switching and control technology. In 1952, Euchner produced the world's first multiple limit switch, marking an important milestone in the development of precision switching technology.",
        ],
    },
    {
        title: "Teknic India",
        textW: 290,
        paragraphs: [
            "Established in 1970, Teknic developed expertise in the manufacturing of high-quality electromechanical products for industrial applications.",
        ],
    },
    {
        title: "Euchner Germany",
        textW: 348,
        paragraphs: [
            "The Teknic Euchner joint venture was approved by the Government of India in 1989 and established in Bangalore through technology transfer from Euchner Germany.",
            "The partnership brings together Euchner's engineering know-how with Teknic's manufacturing expertise in India, creating a strong foundation for industrial control gear and switching solutions.",
        ],
    },
];

export default function AboutHeritage() {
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
            { threshold: 0.35 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`about-s3-section${visible ? " is-visible" : ""}`}
            aria-labelledby="about-s3-title"
        >
            <div className="about-s3-inner">
                <div className="about-s3-head">
                    <div className="about-s1-tag">
                        <span className="about-s1-corner about-s1-corner--tl" />
                        <span className="about-s1-corner about-s1-corner--tr" />
                        <span className="about-s1-corner about-s1-corner--bl" />
                        <span className="about-s1-corner about-s1-corner--br" />
                        <span className="about-s1-tag-text">OUR HERITAGE</span>
                    </div>

                    <h2 id="about-s3-title" className="about-s3-heading">
                        <span>A Legacy of Engineering</span>{" "}
                        <span>and Innovation.</span>
                    </h2>
                </div>

                <div className="about-s3-cols">
                    {COLUMNS.map((col, i) => (
                        <div
                            className="about-s3-col"
                            style={{ "--about-s3-i": i }}
                            key={i}
                        >
                            <h3 className="about-s3-col-title">{col.title}</h3>
                            <span className="about-s3-vline" aria-hidden="true" />
                            <div className="about-s3-col-body">
                                <div className="red-line"></div>
                                <div className="about-s3-col-text" style={{ maxWidth: col.textW }}>
                                    {col.paragraphs.map((p, j) => (
                                        <p key={j}>{p}</p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}