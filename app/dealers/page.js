import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import DealersHero from "../../components/dealers/DealersHero";
import DealersFinderSection from "../../components/dealers/DealersFinderSection";
import DealersHelp from "../../components/dealers/DealersHelp";
import DealersCta from "../../components/dealers/DealersCta";
import DealersDetails from "../../components/dealers/DealersDetails";
export const metadata = {
    title: "Dealers | Teknic Euchner",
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