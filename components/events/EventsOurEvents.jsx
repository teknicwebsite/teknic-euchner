import EventsSectionHeader from "./EventsSectionHeader";
import EventsStrip from "./EventsStrip";
import { EVENTS_S2 } from "../../data/events";

// The strip animation (CSS) moves exactly 8 photos per loop,
// so the strip must always get exactly 8 photos.
const STRIP_COUNT = 8;

export default function EventsOurEvents({ wpPhotos = [] }) {
    const fromWordPress = wpPhotos.map((p) => ({
        src: p.thumb || p.image,
        alt: p.alt || "",
    }));

    // Fewer than 8 photos: repeat them to fill 8. More than 8: the newest 8 show.
    const photos =
        fromWordPress.length === 0
            ? []
            : Array.from(
                { length: STRIP_COUNT },
                (_, i) => fromWordPress[i % fromWordPress.length]
            );

    return (
        <section className="events-s2-section" aria-labelledby="events-s2-title">
            <div className="events-s2-inner">
                <EventsSectionHeader
                    id="events-s2-title"
                    tag={EVENTS_S2.tag}
                    heading={EVENTS_S2.heading}
                    paragraphs={EVENTS_S2.paragraphs}
                />

                {photos.length > 0 ? <EventsStrip items={photos} /> : null}
            </div>
        </section>
    );
}