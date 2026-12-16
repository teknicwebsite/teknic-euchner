import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import OverviewHero from "../../components/overview/OverviewHero";
import OverviewAbout from "../../components/overview/OverviewAbout";

{/* import OverviewTeam from "../../components/overview/OverviewTeam";*/ }
// import OverviewCertifications from "../../components/overview/OverviewCertifications";

import OverviewClients from "../../components/overview/OverviewClients";
import OverviewCommitment from "../../components/overview/OverviewCommitment";
import OverviewExperience from "../../components/overview/OverviewExperience";
import OverviewCta from "../../components/overview/OverviewCta";
import WhyTeknicSection from "../../components/home/WhyTeknicSection";

export const metadata = {
    title: "Overview | Teknic Euchner",
    description:
        "Learn about Teknic Euchner Electronics Pvt. Ltd., the Indian joint venture with Euchner Germany manufacturing precision industrial control gear since 1989.",
    alternates: {
        canonical: "/overview",
    },
};

export default function OverviewPage() {
    return (
        <>
            <Navbar page="overview" />
            <main>
                <OverviewHero />
                <OverviewAbout />

                <WhyTeknicSection />


                {/* <OverviewTeam /> */}


                <OverviewClients />
                {/* <OverviewCertifications /> */}
                <OverviewExperience />

                <OverviewCommitment />


                <OverviewCta />
            </main>
            <Footer />
        </>
    );
}