"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function EventsStrip({ items = [] }) {
    const galleryRef = useRef(null);
    const [playing, setPlaying] = useState(false);

    // Run the scroll only while the strip is on screen
    useEffect(() => {
        const el = galleryRef.current;
        if (!el) return;

        if (typeof IntersectionObserver === "undefined") {
            setPlaying(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => setPlaying(entry.isIntersecting),
            { threshold: 0.25 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={galleryRef}
            className="events-s2-gallery"
            role="group"
            aria-label="Event photos"
        >
            <div className="events-s2-viewport">
                <div className={`events-s2-track${playing ? " is-playing" : ""}`}>
                    {items.map((item, i) => (
                        <div key={`a-${i}`} className="events-s2-item" style={{ position: "relative" }}>
                            {item.src ? (
                                <Image
                                    src={item.src}
                                    alt={item.alt || ""}
                                    fill
                                    sizes="302px"
                                    loading="lazy"
                                    decoding="async"
                                    draggable={false}
                                />
                            ) : null}
                        </div>
                    ))}

                    {/* Second copy so the strip can keep moving left without a jump */}
                    {items.map((item, i) => (
                        <div
                            key={`b-${i}`}
                            className="events-s2-item"
                            style={{ position: "relative" }}
                            aria-hidden="true"
                        >
                            {item.src ? (
                                <Image
                                    src={item.src}
                                    alt=""
                                    fill
                                    sizes="302px"
                                    loading="lazy"
                                    decoding="async"
                                    draggable={false}
                                />
                            ) : null}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
