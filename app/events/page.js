import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import EventsHero from "../../components/events/EventsHero";
import EventsOurEvents from "../../components/events/EventsOurEvents";
import EventsGallerySection from "../../components/events/EventsGallerySection";
import EventsCta from "../../components/events/EventsCta";
import { EVENTS_S3, EVENTS_S4, EVENTS_S5, EVENTS_S6 } from "../../data/events";

export const metadata = {
    title: "Events | Teknic Euchner",
};

export default function EventsPage() {
    return (
        <>
            <Navbar page="events" />
            <main>
                <EventsHero />
                <EventsOurEvents />
                <EventsGallerySection id="events-s3-title" theme="dark" content={EVENTS_S3} />
                <EventsGallerySection id="events-s4-title" theme="light" content={EVENTS_S4} />
                <EventsGallerySection id="events-s5-title" theme="dark" content={EVENTS_S5} />
                <EventsGallerySection id="events-s6-title" theme="light" content={EVENTS_S6} />
                <EventsCta />
                {/* Section 3: events-s3-labour-day-1.jpg to -4.jpg */}
                {/* Section 4: events-s4-company-events-1.jpg to -4.jpg */}
                {/* Section 5: events-s5-special-occasions-1.jpg to -4.jpg */}
                {/* Section 6: events-s6-industry-events-1.jpg to -4.jpg */}
            </main>
            <Footer />
        </>
    );
}