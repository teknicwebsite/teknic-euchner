import Navbar from "../../components/Navbar";
import AboutHero from "../../components/about/AboutHero";
import Footer from "../../components/Footer";
import AboutIntro from "../../components/about/AboutIntro";
import AboutHeritage from "../../components/about/AboutHeritage";
import AboutApplications from "../../components/about/AboutApplications";
import AboutManufacturing from "../../components/about/AboutManufacturing";
import AboutQuality from "../../components/about/AboutQuality";
import AboutApproach from "../../components/about/AboutApproach";
import AboutExperience from "../../components/about/AboutExperience";
import AboutCommitment from "../../components/about/AboutCommitment";
import AboutCta from "../../components/about/AboutCta";

export const metadata = {
    title: "About Us | Teknic Euchner",
};

export default function AboutPage() {
    return (
        <>
            <Navbar page="about" />
            <main>
                <AboutHero />
                <AboutIntro />
                <AboutHeritage />
                <AboutApplications />
                <AboutManufacturing />
                <AboutQuality />
                <AboutApproach />
                <AboutExperience />
                <AboutCommitment />
                <AboutCta />
            </main>
            <Footer />
        </>
    );
}