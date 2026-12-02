import Link from "next/link";
import PageHeroBg from "../ui/PageHeroBg";

export default function NotFoundHero() {
    return (
        <section
            className="about-s1-hero contact-s1-hero notfound-hero"
            aria-labelledby="notfound-title"
        >
            <PageHeroBg />
            <div className="notfound-content">
                <div className="notfound-text">
                    <h1 id="notfound-title" className="notfound-code">
                        404
                    </h1>

                    <p className="notfound-message">
                        <span>
                            The page you are looking for doesn’t exist or has been moved.
                        </span>{" "}
                        <span>Please go back to the homepage.</span>
                    </p>
                </div>

                <Link
                    href="/"
                    className="quality-button about-s6-button notfound-button"
                >
                    Go Back to Home
                </Link>
            </div>
        </section>
    );
}