"use client";

import { useEffect, useRef, useState } from "react";

function Tag({ label }) {
    return (
        <div className="about-s1-tag">
            <span className="about-s1-tag-text">{label}</span>
            <span className="about-s1-corner about-s1-corner--tl" aria-hidden="true" />
            <span className="about-s1-corner about-s1-corner--tr" aria-hidden="true" />
            <span className="about-s1-corner about-s1-corner--bl" aria-hidden="true" />
            <span className="about-s1-corner about-s1-corner--br" aria-hidden="true" />
        </div>
    );
}

export default function OverviewVisionMission() {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    // Play the slide-in once, when the section scrolls into view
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
            { threshold: 0.3 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`overview-s5-section${visible ? " is-visible" : ""}`}
            aria-label="Vision and mission"
        >
            <img
                className="overview-s5-bg"
                src="/assets/overview/overview-s5-map.jpg"
                alt=""
                aria-hidden="true"
            />

            {/* VISION (left) */}
            <div className="overview-s5-block overview-s5-block--vision">
                <span className="overview-s5-line" aria-hidden="true" />
                <div className="overview-s5-col">
                    <Tag label="VISION" />
                    <h2 className="overview-s5-heading">Looking Ahead</h2>
                    <div className="overview-s5-body">
                        <span className="red-line" aria-hidden="true" />
                        <div className="overview-s5-text">
                            <p>
                                To establish Teknic Euchner as a market leader in India and make a
                                significant mark in international markets across our business
                                segments, particularly in electrical and electrical control products.
                            </p>
                            <p>
                                We strive to continuously innovate and develop products that respond
                                to changing market requirements.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* MISSION (right) */}
            <div className="overview-s5-block overview-s5-block--mission">
                <div className="overview-s5-col">
                    <Tag label="MISSION" />
                    <h2 className="overview-s5-heading">What Drives Us</h2>
                    <div className="overview-s5-body">
                        <span className="red-line" aria-hidden="true" />
                        <div className="overview-s5-text">
                            <p>
                                To deliver world-class control gear solutions that redefine quality
                                and performance.
                            </p>
                            <p>
                                Our mission is supported by a continued focus on engineering
                                excellence, customer requirements, product quality and improvement.
                            </p>
                        </div>
                    </div>
                </div>
                <span className="overview-s5-line" aria-hidden="true" />
            </div>
        </section>
    );
}