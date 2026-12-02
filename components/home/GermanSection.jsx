"use client";

import { useEffect, useState } from "react";
import ScrollButton from "./ScrollButton";

const IMAGES = [
    { src: "/assets/home/german-1.webp", alt: "Workers on the production line at Teknic Euchner" },
    { src: "/assets/home/german-2.webp", alt: "Teknic Euchner employee holding safety glasses during a training session" },
    { src: "/assets/home/german-3.webp", alt: "Gloved hands testing a component on a power supply" },
    { src: "/assets/home/german-4.webp", alt: "Teknic Euchner manufacturing" }, // TODO: describe
    { src: "/assets/home/german-5.webp", alt: "Teknic Euchner manufacturing" }, // TODO: describe
    { src: "/assets/home/german-6.webp", alt: "Teknic Euchner manufacturing" }, // TODO: describe
];

const INTERVAL_MS = 3000;

export default function GermanSection() {
    const [active, setActive] = useState(0);

    useEffect(() => {
        let timerId = null;

        function start() {
            if (timerId !== null) return;
            timerId = setInterval(() => {
                setActive((i) => (i + 1) % IMAGES.length);
            }, INTERVAL_MS);
        }

        function stop() {
            if (timerId === null) return;
            clearInterval(timerId);
            timerId = null;
        }

        function onVisibilityChange() {
            if (document.hidden) stop();
            else start();
        }

        if (!document.hidden) start();
        document.addEventListener("visibilitychange", onVisibilityChange);

        return () => {
            document.removeEventListener("visibilitychange", onVisibilityChange);
            stop();
        };
    }, []);

    return (
        <section id="german" className="german-section">
            <div className="german-row">
                <div className="german-left">
                    <h2 className="german-heading">
                        German Know-How.<br />
                        Indian Manufacturing.<br />
                        Industrial Confidence.
                    </h2>
                </div>

                <div className="german-caption">
                    <div className="red-line"></div>

                    <p>
                        Teknic Euchner brings together the engineering heritage of
                        Euchner Germany with manufacturing and market expertise in
                        India.
                    </p>

                    <p>
                        Established in 1989, the company has grown with the
                        changing needs of Indian industry while remaining focused
                        on quality, precision and dependable control solutions.
                    </p>
                </div>
            </div>

            <div className="german-slider">
                {IMAGES.map((image, i) => (
                    <img
                        key={image.src}
                        src={image.src}
                        alt={image.alt}
                        aria-hidden={i !== active}
                        className={i === active ? "german-slide is-active" : "german-slide"}
                        loading="eager"
                        decoding="async"
                    />
                ))}
            </div>

            <ScrollButton
                className="journey-button"
                id="journeyButton"
                href="/about"
            >
                Learn About Our Journey
            </ScrollButton>
        </section>
    );
}