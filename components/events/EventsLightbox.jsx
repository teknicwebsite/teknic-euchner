"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export default function EventsLightbox({ item, onClose }) {
    const panelRef = useRef(null);

    // Lock page scroll (no jump) and move focus into the dialog
    useEffect(() => {
        const html = document.documentElement;
        const body = document.body;
        const prevOverflow = body.style.overflow;
        const prevPadding = body.style.paddingRight;
        const prevGutter = html.style.scrollbarGutter;

        const hasGutter =
            typeof CSS !== "undefined" && CSS.supports("scrollbar-gutter", "stable");
        const scrollbar = window.innerWidth - html.clientWidth;

        // Keep the scrollbar's space reserved, so nothing (including the fixed navbar) moves
        if (hasGutter) {
            html.style.scrollbarGutter = "stable";
        } else if (scrollbar > 0) {
            body.style.paddingRight = `${scrollbar}px`;
        }
        body.style.overflow = "hidden";
        panelRef.current?.focus({ preventScroll: true });

        return () => {
            body.style.overflow = prevOverflow;
            body.style.paddingRight = prevPadding;
            html.style.scrollbarGutter = prevGutter;
        };
    }, []);

    // Esc closes. Tab stays inside (the dialog has nothing else to focus).
    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === "Escape") {
                e.preventDefault();
                onClose();
            } else if (e.key === "Tab") {
                e.preventDefault();
                panelRef.current?.focus({ preventScroll: true });
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [onClose]);

    return createPortal(
        <div
            className="events-s3-lightbox"
            onClick={(e) => {
                // only a click on the dark area closes it, not on the photo
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div
                ref={panelRef}
                className="events-s3-lightbox-panel"
                role="dialog"
                aria-modal="true"
                aria-label={item.alt || "Enlarged photo"}
                tabIndex={-1}
            >
                {/* the large photo is only loaded here, when the lightbox opens */}
                {item.image ? (
                    <img src={item.image} alt={item.alt || ""} draggable={false} />
                ) : null}
            </div>
        </div>,
        document.body
    );
}