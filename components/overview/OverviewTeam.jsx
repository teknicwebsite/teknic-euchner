"use client";

import { useEffect, useRef, useState } from "react";

export default function OverviewTeam() {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    // Play the slide-up once, when the section scrolls into view
    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;

        if (typeof IntersectionObserver === "undefined") {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.25 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`overview-s4-section${visible ? " is-visible" : ""}`}
            aria-labelledby="overview-s4-title"
        >
            <div className="overview-s4-inner">
                <div className="overview-s4-head">
                    <div className="overview-s4-title-col">
                        <div className="about-s4-tag">
                            <span className="about-s4-tag-text">MEET THE TEAM</span>
                            <span className="about-s4-corner about-s4-corner--tl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--tr" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--bl" aria-hidden="true" />
                            <span className="about-s4-corner about-s4-corner--br" aria-hidden="true" />
                        </div>

                        <h2 id="overview-s4-title" className="overview-s4-heading">
                            <span>Experience That Drives</span>
                            <span>Our Work.</span>
                        </h2>
                    </div>

                    <div className="overview-s4-side">
                        <span className="red-line" aria-hidden="true" />
                        <div className="overview-s4-text">
                            <p>
                                Teknic Euchner&apos;s team brings together leadership, manufacturing
                                experience and operational expertise with a shared focus on quality,
                                reliability and customer requirements.
                            </p>
                            <p>
                                Together, our people support the development, manufacturing and
                                delivery of industrial control gear for demanding applications.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="overview-s4-media">
                    <img
                        className="overview-s4-photo"
                        src="/assets/overview/overview-s4-team.jpg"
                        alt="The Teknic Euchner team"
                    />
                </div>
            </div>
        </section>
    );
}