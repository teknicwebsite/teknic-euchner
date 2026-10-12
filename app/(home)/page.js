import HeroSection from "../../components/home/HeroSection";
import AboutSection from "../../components/home/AboutSection";
import DecadesSection from "../../components/home/DecadesSection";
import ControlGearSection from "../../components/home/ControlGearSection";
import WhyTeknicSection from "../../components/home/WhyTeknicSection";
import DesignedSection from "../../components/home/DesignedSection";
import GermanSection from "../../components/home/GermanSection";
import QualitySection from "../../components/home/QualitySection";
import CertificationsSection from "../../components/home/CertificationsSection";
import FindSolutionSection from "../../components/home/FindSolutionSection";
import Footer from "../../components/Footer";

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