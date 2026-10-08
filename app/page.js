import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import DecadesSection from "../components/DecadesSection";
import ControlGearSection from "../components/ControlGearSection";
import WhyTeknicSection from "../components/WhyTeknicSection";
import DesignedSection from "../components/DesignedSection";
import GermanSection from "../components/GermanSection";
import QualitySection from "../components/QualitySection";

import CertificationsSection from "../components/CertificationsSection";
import FindSolutionSection from "../components/FindSolutionSection";
import Footer from "../components/Footer";

export default function Home() {
    return (
        <>
            <main>
                <HeroSection />
                <AboutSection />
                <DecadesSection />
                <ControlGearSection />
                <WhyTeknicSection />
                <DesignedSection />
                <GermanSection />
                <QualitySection />
                <CertificationsSection />
                <FindSolutionSection />
            </main>
            <Footer />
        </>
    );
}