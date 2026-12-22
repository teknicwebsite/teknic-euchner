"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function OverviewAbout() {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;

        if (
            typeof IntersectionObserver === "undefined" ||
            el.getBoundingClientRect().top < window.innerHeight
        ) {
            setVisible(true);
            return;
        }

        let fallbackTimer;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    clearTimeout(fallbackTimer);
                    setVisible(true);
                    observer.disconnect(); // plays once
                }
            },
            { threshold: 0.05 }
        );

        observer.observe(el);
        fallbackTimer = setTimeout(() => {
            setVisible(true);
            observer.disconnect();
        }, 2000);
        return () => {
            clearTimeout(fallbackTimer);
            observer.disconnect();
        };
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
                        About Us
                    </h2>

                    <div className="about-s2-body">
                        <div className="red-line"></div>

                        <div className="about-s2-text">
                            <p>
                                Teknic Euchner Electronics Pvt. Ltd. is the Indian joint
                                venture between Euchner, Germany, a specialist in industrial
                                safety engineering and Teknic India, founded in 1970 by the
                                Late Mr. Shyam Jaising to develop high-quality
                                electromechanical products.
                            </p>
                            <p>
                                The joint venture was approved by the Government of India in
                                1989, bringing Euchner’s German engineering know-how directly
                                into our Bangalore manufacturing facility. We began by
                                manufacturing inductive proximity switches and
                                single/multiple limit switches, and have since grown our
                                range over three decades to include photoelectric sensors and
                                industrial cable connectors. In 2013, we expanded our
                                manufacturing footprint with a second facility in Navi
                                Mumbai, dedicated to producing M12 connectors for sensor
                                applications and solenoids used in safety switch applications.
                            </p>
                            <p>
                                Today, under the leadership of Managing Director Mr. Rajesh
                                Jaising, Teknic Euchner remains a family-driven business that
                                combines German precision safety engineering with Indian
                                manufacturing scale. Every product, from our EN 50041/EN
                                50047-compliant limit switches to our IP67-rated proximity
                                sensors, is built on our founding buzzword: reliability,
                                precision, and quality, backed by continual testing and
                                computer-controlled inspection systems.
                            </p>
                            <p>
                                From our first switch off the line in 1989 to the full
                                product family we manufacture today across two dedicated
                                facilities, Teknic Euchner remains your trusted partner for
                                control gear and safety engineering solutions that perform
                                reliably, however demanding the conditions.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="overview-s2-media">
                    <Image
                        className="overview-s2-photo overview-s2-photo--1"
                        src="/assets/overview/overview-s2-facility-1.webp"
                        width={736}
                        height={1308}
                        sizes="(max-width: 1100px) 46vw, 275px"
                        loading="eager"
                        fetchPriority="low"
                        alt="Trucks and workers at an industrial warehouse loading dock"
                    />
                    <Image
                        className="overview-s2-photo overview-s2-photo--2"
                        src="/assets/overview/overview-s2-facility-2.webp"
                        width={1024}
                        height={1024}
                        sizes="(max-width: 1100px) 46vw, 275px"
                        loading="eager"
                        fetchPriority="low"
                        alt="Aerial view of an industrial manufacturing facility"
                    />
                </div>
            </div>
        </section>
    );
}