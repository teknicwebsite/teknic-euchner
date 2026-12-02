"use client";

import { useState } from "react";
import Image from "next/image";

const APPLICATIONS = [
    {
        name: "Machine Positioning",
        info: "Limit switches and multiple limit switches for precise travel and position control",
    },
    {
        name: "Object Detection",
        info: "Inductive proximity switches and photoelectric sensors for reliable presence detection",
    },
    {
        name: "Automation",
        info: "Sensors and M12 cable connectors for automated production lines",
    },
    {
        name: "Machine Safety",
        info: "Guard locking safety switches that protect people and processes",
    },
    {
        name: "Industrial Switching",
        info: "NG and NK limit switches built to EN 50041 and EN 50047",
    },
    {
        name: "Machine Control",
        info: "Dependable signals to PLCs and control systems, even in harsh conditions",
    },
];

export default function AboutApplications() {
    // index of the open tile, or null when all are closed
    const [openTile, setOpenTile] = useState(null);

    const toggle = (i) => setOpenTile((cur) => (cur === i ? null : i));

    return (
        <section
            className="about-s4-section"
            aria-labelledby="about-s4-title"
        >
            <div className="about-s4-inner">
                {/* ---------- Top row: tag + heading | line + intro ---------- */}
                <div className="about-s4-top">
                    <div className="about-s4-head">
                        <div className="about-s4-tag">
                            <span className="about-s4-corner about-s4-corner--tl" />
                            <span className="about-s4-corner about-s4-corner--tr" />
                            <span className="about-s4-corner about-s4-corner--bl" />
                            <span className="about-s4-corner about-s4-corner--br" />
                            <span className="about-s4-tag-text">OUR EXPERTISE</span>
                        </div>

                        <h2 id="about-s4-title" className="about-s4-heading">
                            <span>Industrial Control Gear for</span>{" "}
                            <span>Demanding Applications.</span>
                        </h2>
                    </div>

                    <div className="about-s4-side about-chg-4-side">
                        <div className="red-line"></div>
                        <p className="about-s4-intro">
                            Teknic Euchner designs and manufactures switching, sensing and
                            safety solutions for machines, machine tools and industrial
                            equipment, built to keep performing where downtime is costly.
                        </p>
                    </div>
                </div>

                {/* ---------- Bottom row: image | applications ---------- */}
                <div className="about-s4-bottom about-chg-4-bottom">
                    <div className="about-s4-media about-chg-4-media">
                        <Image
                            className="about-chg-4-img"
                            src="/assets/about/about-s4-control-gear.webp"
                            alt="Technician connecting a cable to an industrial control panel"
                            width={736}
                            height={1096}
                            sizes="(max-width: 1100px) 100vw, 615px"
                        />
                    </div>

                    <div className="about-s4-detail">
                        <p className="about-s4-label">
                            Our expertise supports applications such as:
                        </p>

                        <ul className="about-s4-grid about-chg-4-grid">
                            {APPLICATIONS.map(({ name, info }, i) => (
                                <li
                                    className={`about-s4-tile about-chg-4-tile${openTile === i ? " is-open" : ""
                                        }`}
                                    key={name}
                                    tabIndex={0}
                                    role="button"
                                    aria-expanded={openTile === i}
                                    onClick={() => toggle(i)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            toggle(i);
                                        }
                                    }}
                                >
                                    <span className="about-s4-tile-corner about-s4-tile-corner--tl" />
                                    <span className="about-s4-tile-corner about-s4-tile-corner--tr" />
                                    <span className="about-s4-tile-corner about-s4-tile-corner--bl" />
                                    <span className="about-s4-tile-corner about-s4-tile-corner--br" />

                                    <span className="about-s4-icon" aria-hidden="true">
                                        <span className="about-s4-sq about-s4-sq--grey" />
                                        <span className="about-s4-sq about-s4-sq--red" />
                                    </span>

                                    <span className="about-chg-4-text">
                                        <span className="about-s4-tile-text about-chg-4-title">
                                            {name}
                                        </span>
                                        <span className="about-chg-4-reveal">
                                            <span className="about-chg-4-reveal-inner">
                                                <span className="about-chg-4-desc">{info}</span>
                                            </span>
                                        </span>
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <p className="about-s4-note">
                            From inductive proximity switches and limit switches to
                            photoelectric sensors, cable connectors and safety switches,
                            every product is developed around the practical requirements of
                            industrial applications and built to IP67, EN and IEC standards.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}