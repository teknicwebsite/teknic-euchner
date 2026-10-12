"use client";

import { useEffect, useRef, useState } from "react";

export default function OverviewAbout() {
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
            className={`overview-s2-section${visible ? " is-visible" : ""}`}
            aria-labelledby="overview-s2-title"
        >
            <div className="overview-s2-inner">
                <div className="overview-s2-left">
                    <h2 id="overview-s2-title" className="about-s2-heading">
                        About Teknic Euchner
                    </h2>

                    <div className="about-s2-body">
                        <div className="red-line"></div>

                        <div className="about-s2-text">
                            <p>
                                Teknic Euchner Electronics Pvt. Ltd. is a family-driven
                                company and a pioneer in the control gear industry in India
                                since 1989.
                            </p>
                            <p>
                                Founded by the late Mr. Shyam Jaising, the company was built
                                around a commitment to quality, engineering expertise and
                                reliable industrial products. Today, under the leadership of
                                Mr. Rajesh Jaising, Managing Director, Teknic Euchner
                                continues to build on this foundation while responding to the
                                evolving requirements of modern industry.
                            </p>
                            <p>
                                With decades of industrial experience, Teknic Euchner
                                combines engineering know-how, manufacturing expertise and a
                                customer-focused approach to provide reliable control gear
                                and sensing solutions for machines, machine tools and
                                industrial equipment.
                            </p>
                            <p>
                                Our journey is built on quality, continuous improvement and a
                                commitment to serving the practical requirements of industry.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="overview-s2-media">
                    <img
                        className="overview-s2-photo overview-s2-photo--1"
                        src="/assets/overview/overview-s2-facility-1.jpg"
                        alt="Trucks and workers at an industrial warehouse loading dock"
                    />
                    <img
                        className="overview-s2-photo overview-s2-photo--2"
                        src="/assets/overview/overview-s2-facility-2.jpg"
                        alt="Aerial view of an industrial manufacturing facility"
                    />
                </div>
            </div>
        </section>
    );
}