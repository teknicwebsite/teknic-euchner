import Navbar from "../Navbar";
import HeroVideo from "./HeroVideo";
import ScrollButton from "./ScrollButton";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section id="home" className="hero">
            <HeroVideo />

            <div className="hero-overlay"></div>

            <Navbar />

            <div className="hero-content">
                <h1>
                    Precision That Keeps{" "}<br />
                    Industry Moving.
                </h1>

                <p>
                    Engineered sensing, switching and control solutions
                    for machines that demand reliability.
                </p>

                <div className="hero-buttons">
                    <ScrollButton
                        className="expert-button"
                        id="expertButton"
                        href="/contact"
                    >
                        TALK TO AN EXPERT
                    </ScrollButton>

                    <Link
                        href="/products"
                        className="products-button products-s0-hero-link"
                        id="productsButton"
                    >
                        EXPLORE OUR PRODUCTS
                    </Link>
                </div>
            </div>

            <div className="hero-description">
                <div className="red-line"></div>
                <p>
                    For over three decades, Teknic Euchner has been
                    developing and manufacturing industrial control gear
                    designed for precision, durability and dependable
                    performance.
                </p>
            </div>
        </section>
    );
}