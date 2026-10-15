"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

// Items in the ABOUT dropdown. To add one later, add one line here.
// "key" must match the `page` value used by that page's Navbar.
const ABOUT_MENU = [
    { key: "overview", label: "Overview", href: "/overview" },
    { key: "quality-policy", label: "Quality Policy", href: "/quality-policy" },
];

export default function Navbar({ page = "home" }) {
    const base = page === "home" ? "" : "/";
    const [open, setOpen] = useState(false);
    const [aboutOpen, setAboutOpen] = useState(false);
    const aboutRef = useRef(null);
    const aboutActive = page === "about" || page === "overview" || page === "quality-policy";
    const [navSearch, setNavSearch] = useState("");
    const router = useRouter();

    useEffect(() => {
        const mq = window.matchMedia("(min-width: 1101px)");
        const onChange = (e) => {
            if (e.matches) setOpen(false);
        };
        const onKey = (e) => {
            if (e.key === "Escape") {
                setOpen(false);
                setAboutOpen(false);
            }
        };
        const onPointerDown = (e) => {
            if (aboutRef.current && !aboutRef.current.contains(e.target)) {
                setAboutOpen(false);
            }
        };
        mq.addEventListener("change", onChange);
        window.addEventListener("keydown", onKey);
        document.addEventListener("pointerdown", onPointerDown);
        return () => {
            mq.removeEventListener("change", onChange);
            window.removeEventListener("keydown", onKey);
            document.removeEventListener("pointerdown", onPointerDown);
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

    function submitNavSearch() {
        const trimmed = navSearch.trim();
        if (!trimmed) return;
        setOpen(false);
        router.push(`/products?q=${encodeURIComponent(trimmed)}`);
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

                <div
                    className={aboutOpen ? "nav-item is-open" : "nav-item"}
                    ref={aboutRef}
                    onMouseEnter={() => setAboutOpen(true)}
                    onMouseLeave={() => setAboutOpen(false)}
                    onFocus={() => setAboutOpen(true)}
                    onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget)) setAboutOpen(false);
                    }}
                >
                    <a
                        href="/about"
                        className={aboutActive ? "about-link is-active" : "about-link"}
                        aria-current={page === "about" ? "page" : undefined}
                        aria-haspopup="true"
                        aria-expanded={aboutOpen}
                        aria-controls="about-menu"
                        onClick={handleNavClick}
                    >
                        <span>ABOUT</span>
                        <span className="nav-arrow">› </span>
                    </a>

                    <ul className="nav-dropdown" id="about-menu">
                        {ABOUT_MENU.map((item) => (
                            <li key={item.key}>
                                <a
                                    href={item.href}
                                    className={page === item.key ? "is-active" : undefined}
                                    aria-current={page === item.key ? "page" : undefined}
                                    onClick={handleNavClick}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <a
                    href="/products"
                    className={page === "products" ? "is-active" : undefined}
                    aria-current={page === "products" ? "page" : undefined}
                    onClick={handleNavClick}
                >
                    PRODUCTS
                </a>
                <a
                    href="/dealers"
                    className={page === "dealers" ? "is-active" : undefined}
                    aria-current={page === "dealers" ? "page" : undefined}
                    onClick={handleNavClick}
                >
                    DEALERS
                </a>
                <a
                    href="/events"
                    className={page === "events" ? "is-active" : undefined}
                    aria-current={page === "events" ? "page" : undefined}
                    onClick={handleNavClick}
                >
                    EVENTS
                </a>
                <a
                    href="/contact"
                    className={page === "contact" ? "is-active" : undefined}
                    aria-current={page === "contact" ? "page" : undefined}
                    onClick={handleNavClick}
                >
                    CONTACT
                </a>

                <div className="nav-search">
                    <input
                        type="text"
                        placeholder="Search..."
                        aria-label="Search products"
                        value={navSearch}
                        onChange={(e) => setNavSearch(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") submitNavSearch();
                        }}
                    />
                    <svg
                        className="nav-search-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-label="Search"
                        role="button"
                        tabIndex={0}
                        style={{ cursor: "pointer" }}
                        onClick={submitNavSearch}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") submitNavSearch();
                        }}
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