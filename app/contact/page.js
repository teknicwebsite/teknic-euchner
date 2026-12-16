import Navbar from "../../components/Navbar";
import ContactHero from "../../components/contact/ContactHero";
import ContactHelp from "../../components/contact/ContactHelp";
import ContactLocations from "../../components/contact/ContactLocations";
import Footer from "../../components/Footer";
//import ContactEnquiry from "../../components/contact/ContactEnquiry";//
import ContactTeam from "../../components/contact/ContactTeam";
//*import ContactCta from "../../components/contact/ContactCta";//
import ContactFindProduct from "../../components/contact/ContactFindProduct";
export const metadata = {
    title: "Contact Us | Teknic Euchner",
    description:
        "Contact Teknic Euchner for product enquiries, application assistance, office locations, and direct support from our engineering and sales team.",
    alternates: {
        canonical: "/contact",
    },
};

export default function ContactPage() {
    return (
        <>
            <Navbar page="contact" />
            <main>
                <ContactHero />
                <ContactHelp />
                <ContactLocations />
                {/* <ContactEnquiry />*/}
                <ContactTeam />
                {/* <ContactCta />*/}
                <ContactFindProduct />
            </main>
            <Footer />
        </>
    );
}