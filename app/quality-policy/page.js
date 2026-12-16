import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import QualityPolicyHero from "../../components/quality-policy/QualityPolicyHero";
import QualityPolicyObjectives from "../../components/quality-policy/QualityPolicyObjectives";
import QualityPolicyCommitment from "../../components/quality-policy/QualityPolicyCommitment";
import QualityPolicyCta from "../../components/quality-policy/QualityPolicyCta";

export const metadata = {
    title: "Quality Policy | Teknic Euchner",
    description:
        "Read Teknic Euchner's quality policy, quality objectives, and commitment to continual improvement and right-first-time manufacturing.",
    alternates: {
        canonical: "/quality-policy",
    },
};

export default function QualityPolicyPage() {
    return (
        <>
            <Navbar page="quality-policy" />
            <main>
                <QualityPolicyHero />

                <QualityPolicyCommitment />
                <QualityPolicyObjectives />
                <QualityPolicyCta />
            </main>
            <Footer />
        </>
    );
}