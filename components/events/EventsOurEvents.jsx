import EventsSectionHeader from "./EventsSectionHeader";
import EventsStrip from "./EventsStrip";
import { EVENTS_S2 } from "../../data/events";

export default function EventsOurEvents() {
    return (
        <section className="events-s2-section" aria-labelledby="events-s2-title">
            <div className="events-s2-inner">
                <EventsSectionHeader
                    id="events-s2-title"
                    tag={EVENTS_S2.tag}
                    heading={EVENTS_S2.heading}
                    paragraphs={EVENTS_S2.paragraphs}
                />

                <EventsStrip items={EVENTS_S2.photos} />
            </div>
        </section>
    );
}