import EventsSectionHeader from "./EventsSectionHeader";
import EventsStrip from "./EventsStrip";
import { EVENTS_S2 } from "../../data/events";

// The scrolling strip is built for a fixed number of photos
// (8 now), or the loop would jump. So it always shows exactly that many:
// new WordPress photos first, then the existing ones fill the rest.
const STRIP_COUNT = EVENTS_S2.photos.length;

export default function EventsOurEvents({ wpPhotos = [] }) {
    const fromWordPress = wpPhotos.map((p) => ({
        src: p.thumb || p.image,
        alt: p.alt || "",
    }));

    const photos = [...fromWordPress, ...EVENTS_S2.photos].slice(0, STRIP_COUNT);

    return (
        <section className="events-s2-section" aria-labelledby="events-s2-title">
            <div className="events-s2-inner">
                <EventsSectionHeader
                    id="events-s2-title"
                    tag={EVENTS_S2.tag}
                    heading={EVENTS_S2.heading}
                    paragraphs={EVENTS_S2.paragraphs}
                />

                <EventsStrip items={photos} />
            </div>
        </section>
    );
}