import HeroSection from "../../components/home/HeroSection";
import AboutIntro from "../../components/about/AboutIntro";
import AboutHeritage from "../../components/about/AboutHeritage";
import DecadesSection from "../../components/home/DecadesSection";
import ControlGearSection from "../../components/home/ControlGearSection";
import AboutApplications from "../../components/about/AboutApplications";
import AboutManufacturing from "../../components/about/AboutManufacturing";
import AboutApproach from "../../components/about/AboutApproach";
import AboutExperience from "../../components/about/AboutExperience";
import CertificationsSection from "../../components/home/CertificationsSection";
import AboutCta from "../../components/about/AboutCta";
import FindSolutionSection from "../../components/home/FindSolutionSection";
import Footer from "../../components/Footer";

export default function Home() {
    return (
        <>
            <main>
                <HeroSection />
                <AboutIntro />
                <AboutHeritage />
                <DecadesSection />
                <ControlGearSection />
                <AboutApplications />
                <AboutManufacturing />
                <AboutExperience />
                <AboutApproach />

                <CertificationsSection />

                <FindSolutionSection />
            </main>
            <Footer />
        </>
    );
}