import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import DealersHero from "../../components/dealers/DealersHero";
import DealersFinderSection from "../../components/dealers/DealersFinderSection";
import DealersHelp from "../../components/dealers/DealersHelp";
import DealersCta from "../../components/dealers/DealersCta";
import DealersDetails from "../../components/dealers/DealersDetails";
export const metadata = {
    title: "Dealers | Teknic Euchner",
    description:
        "Find authorized Teknic Euchner dealers across major industrial locations in India for product information, availability, and application support.",
    alternates: {
        canonical: "/dealers",
    },
};

export default function DealersPage() {
    return (
        <>
            <Navbar page="dealers" />
            <main>
                <DealersHero />
                <DealersFinderSection />
                <DealersDetails />
                <DealersHelp />
                <DealersCta />
            </main>
            <Footer />
        </>
    );
}