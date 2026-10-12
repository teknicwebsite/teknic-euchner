import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import OverviewHero from "../../components/overview/OverviewHero";
import OverviewAbout from "../../components/overview/OverviewAbout";
import OverviewLeadership from "../../components/overview/OverviewLeadership";
import OverviewTeam from "../../components/overview/OverviewTeam";
import OverviewCertifications from "../../components/overview/OverviewCertifications";
import OverviewVisionMission from "../../components/overview/OverviewVisionMission";
import OverviewClients from "../../components/overview/OverviewClients";
import OverviewCommitment from "../../components/overview/OverviewCommitment";
import OverviewExperience from "../../components/overview/OverviewExperience";
import OverviewCta from "../../components/overview/OverviewCta";

export const metadata = {
    title: "Overview | Teknic Euchner",
};

export default function OverviewPage() {
    return (
        <>
            <Navbar page="overview" />
            <main>
                <OverviewHero />
                <OverviewAbout />
                <OverviewLeadership />
                <OverviewTeam />
                <OverviewVisionMission />
                <OverviewCertifications />
                <OverviewClients />
                <OverviewCommitment />
                <OverviewExperience />
                <OverviewCta />
            </main>
            <Footer />
        </>
    );
}