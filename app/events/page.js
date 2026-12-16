import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import EventsHero from "../../components/events/EventsHero";
import EventsOurEvents from "../../components/events/EventsOurEvents";
import EventsGallerySection from "../../components/events/EventsGallerySection";
import EventsCta from "../../components/events/EventsCta";
import { EVENTS_S3, EVENTS_S4, EVENTS_S5, EVENTS_S6 } from "../../data/events";
import { getEventPhotos } from "../../lib/events";

export const metadata = {
    title: "Events | Teknic Euchner",
    description:
        "Explore Teknic Euchner company events, Labour Day celebrations, special occasions, and industry milestones bringing our teams together.",
    alternates: {
        canonical: "/events",
    },
};

// If WordPress has photos for a category, show them.
// If not, keep the 4 grey boxes from data/events.js.
function withPhotos(content, photos) {
    return photos.length > 0 ? { ...content, items: photos } : content;
}

export default async function EventsPage() {
    const photos = await getEventPhotos();

    return (
        <>
            <Navbar page="events" />
            <main>
                <EventsHero />
                <EventsOurEvents wpPhotos={photos.ourEvents} />
                <EventsGallerySection
                    id="events-s3-title"
                    theme="dark"
                    content={withPhotos(EVENTS_S3, photos.labourDay)}
                />
                <EventsGallerySection
                    id="events-s4-title"
                    theme="light"
                    content={withPhotos(EVENTS_S4, photos.companyEvents)}
                />
                <EventsGallerySection
                    id="events-s5-title"
                    theme="dark"
                    content={withPhotos(EVENTS_S5, photos.specialOccasions)}
                />
                <EventsGallerySection
                    id="events-s6-title"
                    theme="light"
                    content={withPhotos(EVENTS_S6, photos.industryEvents)}
                />
                <EventsCta />
            </main>
            <Footer />
        </>
    );
}