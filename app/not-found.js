import Navbar from "../components/Navbar";
import NotFoundHero from "../components/notfound/NotFoundHero";
import Footer from "../components/Footer";

export const metadata = {
    title: "404 - Page Not Found | Teknic Euchner",
    robots: { index: false, follow: false },
};

export default function NotFound() {
    return (
        <>
            <Navbar page="not-found" />
            <main>
                <NotFoundHero />
            </main>
            <Footer />
        </>
    );
}