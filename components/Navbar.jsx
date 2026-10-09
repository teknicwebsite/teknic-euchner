"use client";
import { useState, useEffect } from "react";

export default function Navbar({ page = "home" }) {
    const base = page === "home" ? "" : "/";
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(min-width: 1101px)");
        const onChange = (e) => {
            if (e.matches) setOpen(false);
        };
        const onKey = (e) => {
            if (e.key === "Escape") setOpen(false);
        };
        mq.addEventListener("change", onChange);
        window.addEventListener("keydown", onKey);
        return () => {
            mq.removeEventListener("change", onChange);
            window.removeEventListener("keydown", onKey);
        };
    }, []);

    function handleNavClick(event) {
        setOpen(false);
        const href = event.currentTarget.getAttribute("href");
        if (!href.startsWith("#")) return; // other pages: let the browser navigate
        const target = document.querySelector(href);

        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    }

    return (
        <header className={open ? "navbar is-open" : "navbar"}>
            <div className="logo">
                <span className="logo-teknic">Teknic</span>
                <span className="logo-euchner">Euchner</span>
            </div>

            <button
                type="button"
                className="nav-toggle"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="site-nav"
                onClick={() => setOpen(!open)}
            >
                <span className="nav-toggle-bar" />
                <span className="nav-toggle-bar" />
                <span className="nav-toggle-bar" />
            </button>

            <nav className="nav-links" id="site-nav">
                <a
                    href={`${base}#home`}
                    className={page === "home" ? "is-active" : undefined}
                    aria-current={page === "home" ? "page" : undefined}
                    onClick={handleNavClick}
                >
                    HOME
                </a>

                <a
                    href="/about"
                    className={page === "about" ? "about-link is-active" : "about-link"}
                    aria-current={page === "about" ? "page" : undefined}
                    onClick={handleNavClick}
                >
                    <span>ABOUT</span>
                    <span className="nav-arrow">› </span>
                </a>

                <a href={`${base}#products`} onClick={handleNavClick}>PRODUCTS</a>
                <a href={`${base}#dealers`} onClick={handleNavClick}>DEALERS</a>
                <a href={`${base}#events`} onClick={handleNavClick}>EVENTS</a>
                <a
                    href="/contact"
                    className={page === "contact" ? "is-active" : undefined}
                    aria-current={page === "contact" ? "page" : undefined}
                    onClick={handleNavClick}
                >
                    CONTACT
                </a>

                <div className="nav-search">
                    <input type="text" placeholder="Search..." aria-label="Search" />
                    <svg
                        className="nav-search-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                    >
                        {/* handle first, so it sits behind the circle */}
                        <path
                            d="M12 12L20 20"
                            stroke="#FFFFFF"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        />
                        {/* circle on top, filled with the navbar color to cover the handle's start */}
                        <circle
                            cx="10.5"
                            cy="10.5"
                            r="6"
                            fill="#151B20"
                            stroke="#E60000"
                            strokeWidth="1.5"
                        />
                    </svg>
                </div>

                <a href="/contact" className="contact-button" onClick={handleNavClick}>
                    GET IN TOUCH
                </a>
            </nav>
        </header>
    );
}