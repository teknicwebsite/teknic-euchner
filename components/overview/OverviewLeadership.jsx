"use client";

import { useState } from "react";

const LEADERS = [
    {
        id: "rajesh",
        name: "Rajesh Jaising",
        role: "Managing Director",
        photo: "/assets/overview/overview-s3-rajesh.jpg",
        bio: [
            "Mr. Rajesh Jaising, Managing Director of Teknic Euchner, brings decades of experience and knowledge to the company.",
            "Educated at Manipal Tech University and with professional experience in Germany, he has developed a strong understanding of engineering, manufacturing and business. His approach is guided by hard work, perseverance and a continuous commitment to improvement.",
            "Under his leadership, Teknic Euchner continues to focus on quality, innovation and long-term growth.",
        ],
    },
    {
        id: "shyam",
        name: "Late Shyam Jaising",
        role: "Founder",
        photo: "/assets/overview/overview-s3-shyam.jpg",
        bio: [
            "The late Mr. Shyam Jaising was the founder of Teknic Euchner.",
            "His commitment to quality, industrial products and long-term business development established the foundation on which the company continues to grow today.",
            "His vision and values remain part of the company's approach to engineering, manufacturing and customer service.",
        ],
    },
    {
        id: "rashi",
        name: "Rashi Jaising",
        role: "Head of Operations",
        photo: "/assets/overview/overview-s3-rashi.jpg",
        bio: [
            "Ms. Rashi Jaising, Head of Operations at Teknic Euchner, represents the third generation of the Jaising family in the business.",
            "Her role focuses on operational excellence, process improvement, automation and employee development, supporting the company's continued growth and evolution.",
        ],
    },
];

export default function OverviewLeadership() {
    // Tablet and phone only: tap to open. Desktop keeps the hover (CSS only).
    const [open, setOpen] = useState({});
    const toggle = (id) => setOpen((prev) => ({ ...prev, [id]: !prev[id] }));
    const close = (id) => setOpen((prev) => ({ ...prev, [id]: false }));

    return (
        <section
            className="overview-s3-section"
            aria-labelledby="overview-s3-title"
        >
            <div className="overview-s3-inner">
                <div className="overview-s3-head">
                    <div className="about-s1-tag">
                        <span className="about-s1-tag-text">OUR LEADERSHIP</span>
                        <span className="about-s1-corner about-s1-corner--tl" aria-hidden="true" />
                        <span className="about-s1-corner about-s1-corner--tr" aria-hidden="true" />
                        <span className="about-s1-corner about-s1-corner--bl" aria-hidden="true" />
                        <span className="about-s1-corner about-s1-corner--br" aria-hidden="true" />
                    </div>

                    <h2 id="overview-s3-title" className="overview-s3-heading">
                        <span>Building on Experience.</span>
                        <span>Preparing for the Future.</span>
                    </h2>
                </div>

                <ul className="overview-s3-cards">
                    {LEADERS.map((person) => {
                        const isOpen = !!open[person.id];
                        const panelId = `overview-s3-panel-${person.id}`;

                        return (
                            <li
                                key={person.id}
                                className={`overview-s3-card${isOpen ? " is-open" : ""}`}
                                onKeyDown={(e) => {
                                    if (e.key === "Escape") close(person.id);
                                }}
                            >
                                {/* Photo (hover on desktop, tap on tablet and phone) */}
                                <div
                                    className="overview-s3-media"
                                    tabIndex={0}
                                    role="button"
                                    aria-expanded={isOpen}
                                    aria-controls={panelId}
                                    aria-label={`${person.name}, ${person.role}. Show details`}
                                    onClick={() => toggle(person.id)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            toggle(person.id);
                                        }
                                    }}
                                >
                                    <img
                                        className="overview-s3-photo"
                                        src={person.photo}
                                        alt={`${person.name}, ${person.role}`}
                                    />
                                    <span className="overview-s3-tap" aria-hidden="true">
                                        Tap to know more
                                    </span>
                                    <span className="overview-s3-corner overview-s3-corner--tl" aria-hidden="true" />
                                    <span className="overview-s3-corner overview-s3-corner--tr" aria-hidden="true" />
                                    <span className="overview-s3-corner overview-s3-corner--bl" aria-hidden="true" />
                                    <span className="overview-s3-corner overview-s3-corner--br" aria-hidden="true" />
                                </div>

                                {/* Red panel: slides up over the photo */}
                                <div className="overview-s3-clip">
                                    <div
                                        id={panelId}
                                        className="overview-s3-panel"
                                        onClick={() => close(person.id)}
                                    >
                                        <div className="overview-s3-panel-head">
                                            <h3 className="overview-s3-panel-name">{person.name}</h3>
                                            <p className="overview-s3-panel-role">{person.role}</p>
                                        </div>
                                        <div className="overview-s3-panel-bio">
                                            {person.bio.map((text) => (
                                                <p key={text}>{text}</p>
                                            ))}
                                        </div>
                                        <button
                                            type="button"
                                            className="overview-s3-close"
                                            aria-label={`Close ${person.name} details`}
                                        >
                                            <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">
                                                <path
                                                    d="M1 1l12 12M13 1L1 13"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    fill="none"
                                                    strokeLinecap="square"
                                                />
                                            </svg>
                                        </button>
                                    </div>
                                </div>

                                {/* Name + role under the photo */}
                                <div className="overview-s3-info">
                                    <h3 className="overview-s3-name">{person.name}</h3>
                                    <p className="overview-s3-role">{person.role}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}