import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import QualityPolicyHero from "../../components/quality-policy/QualityPolicyHero";
import QualityPolicyIntro from "../../components/quality-policy/QualityPolicyIntro";
import QualityPolicyObjectives from "../../components/quality-policy/QualityPolicyObjectives";
import QualityPolicyCommitment from "../../components/quality-policy/QualityPolicyCommitment";
import QualityPolicyStages from "../../components/quality-policy/QualityPolicyStages";
import QualityPolicyDepend from "../../components/quality-policy/QualityPolicyDepend";
import QualityPolicyCta from "../../components/quality-policy/QualityPolicyCta";

export const metadata = {
    title: "Quality Policy | Teknic Euchner",
};

export default function QualityPolicyPage() {
    return (
        <>
            <Navbar page="quality-policy" />
            <main>
                <QualityPolicyHero />
                <QualityPolicyIntro />
                <QualityPolicyObjectives />
                <QualityPolicyCommitment />
                <QualityPolicyStages />
                <QualityPolicyDepend />
                <QualityPolicyCta />
            </main>
            <Footer />
        </>
    );
}