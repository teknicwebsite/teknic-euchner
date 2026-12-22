"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import EventsSectionHeader from "./EventsSectionHeader";
import EventsLightbox from "./EventsLightbox";

export default function EventsGallerySection({ id, theme = "light", content }) {
    const { tag, heading, paragraphs, items } = content;
    const [openIndex, setOpenIndex] = useState(null);
    const triggerRef = useRef(null);

    const handleOpen = (index, event) => {
        triggerRef.current = event.currentTarget;
        setOpenIndex(index);
    };

    // Close, then give focus back to the box that was clicked
    const handleClose = useCallback(() => {
        setOpenIndex(null);
        const el = triggerRef.current;
        if (el) el.focus({ preventScroll: true });
    }, []);

    return (
        <section
            className={`events-s3-section events-s3-section--${theme}`}
            aria-labelledby={id}
        >
            <div className="events-s2-inner">
                <EventsSectionHeader
                    id={id}
                    tag={tag}
                    heading={heading}
                    paragraphs={paragraphs}
                    theme={theme}
                />

                <div className="events-s2-gallery" role="group" aria-label="Event photos">
                    <div className="events-s3-grid">
                        {items.map((item, i) => {
                            const small = item.thumb || item.image;
                            return (
                                <button
                                    key={i}
                                    type="button"
                                    className="events-s3-item"
                                    style={{ position: "relative" }}
                                    aria-haspopup="dialog"
                                    aria-label={
                                        item.alt
                                            ? `Enlarge photo: ${item.alt}`
                                            : `Enlarge photo ${i + 1}`
                                    }
                                    onClick={(e) => handleOpen(i, e)}
                                >
                                    {small ? (
                                        <Image
                                            src={small}
                                            alt=""
                                            fill
                                            sizes="(max-width: 600px) 90vw, (max-width: 1100px) 45vw, 304px"
                                            loading="lazy"
                                            decoding="async"
                                            draggable={false}
                                        />
                                    ) : null}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {openIndex !== null ? (
                <EventsLightbox item={items[openIndex]} onClose={handleClose} />
            ) : null}
        </section>
    );
}
