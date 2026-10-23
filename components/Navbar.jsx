"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

// Items in the ABOUT dropdown. To add one later, add one line here.
// "key" must match the `page` value used by that page's Navbar.
const ABOUT_MENU = [
    { key: "overview", label: "Overview", href: "/overview" },
    { key: "quality-policy", label: "Quality Policy", href: "/quality-policy" },
];

// Tablet AND phone (the overlay menu is used on both)
const TABLET_QUERY = "(max-width: 1100px)";

export default function Navbar({ page = "home" }) {
    const base = page === "home" ? "" : "/";
    const [open, setOpen] = useState(false);
    const [aboutOpen, setAboutOpen] = useState(false);
    const [isTablet, setIsTablet] = useState(false);
    const isTabletRef = useRef(false);
    const aboutRef = useRef(null);
    const toggleRef = useRef(null);
    const closeRef = useRef(null);
    const prevOpenRef = useRef(false);
    const aboutActive = page === "about" || page === "overview" || page === "quality-policy";
    const [navSearch, setNavSearch] = useState("");
    const router = useRouter();

    useEffect(() => {
        const mq = window.matchMedia("(min-width: 1101px)");
        const tabletMq = window.matchMedia(TABLET_QUERY);

        isTabletRef.current = tabletMq.matches;
        setIsTablet(tabletMq.matches);

        const onChange = (e) => {
            if (e.matches) {
                setOpen(false);
                setAboutOpen(false);
            }
        };
        const onTabletChange = (e) => {
            isTabletRef.current = e.matches;
            setIsTablet(e.matches);
        };
        const onKey = (e) => {
            if (e.key === "Escape") {
                setOpen(false);
                setAboutOpen(false);
            }
        };
        const onPointerDown = (e) => {
            // On tablet / phone the About item is an accordion inside the overlay:
            // it only closes with its own tap or when the menu closes.
            if (isTabletRef.current) return;
            if (aboutRef.current && !aboutRef.current.contains(e.target)) {
                setAboutOpen(false);
            }
        };
        mq.addEventListener("change", onChange);
        tabletMq.addEventListener("change", onTabletChange);
        window.addEventListener("keydown", onKey);
        document.addEventListener("pointerdown", onPointerDown);
        return () => {
            mq.removeEventListener("change", onChange);
            tabletMq.removeEventListener("change", onTabletChange);
            window.removeEventListener("keydown", onKey);
            document.removeEventListener("pointerdown", onPointerDown);
        };
    }, []);

    // Lock page scroll while the overlay menu is open
    useEffect(() => {
        if (!(open && isTablet)) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previous;
        };
    }, [open, isTablet]);

    // Focus: into the menu (X button) when it opens, back to the hamburger when it closes
    useEffect(() => {
        if (prevOpenRef.current === open) return;
        prevOpenRef.current = open;
        if (!isTabletRef.current) return;
        if (open) closeRef.current?.focus();
        else toggleRef.current?.focus();
    }, [open]);

    function toggleMenu() {
        // re-check the width on every tap so JS and CSS always agree
        isTabletRef.current = window.matchMedia(TABLET_QUERY).matches;
        setIsTablet(isTabletRef.current);
        if (open) setAboutOpen(false);
        setOpen(!open);
    }

    function handleNavClick(event) {
        setOpen(false);
        if (isTablet) setAboutOpen(false);
        const href = event.currentTarget.getAttribute("href");
        if (!href.startsWith("#")) return; // other pages: let the browser navigate
        const target = document.querySelector(href);

        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    }

    // ABOUT text always opens /about (desktop, tablet and phone).
    // On tablet / phone the chevron button expands the two options instead.
    function handleAboutClick(event) {
        handleNavClick(event);
    }

    function toggleAbout() {
        setAboutOpen((v) => !v);
    }

    function submitNavSearch() {
        const trimmed = navSearch.trim();
        if (!trimmed) return;
        setOpen(false);
        router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    }

    // Same search box rendered twice (inside #site-nav for desktop,
    // directly in <header> for tablet / phone). Both share navSearch + submitNavSearch.
    function renderSearch(className) {
        return (
            <div className={className}>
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
        );
    }

    return (
        <header className={open ? "navbar is-open" : "navbar"}>
            <div className="logo">
                <span className="logo-teknic">Teknic</span>
                <span className="logo-euchner">Euchner</span>
            </div>

            {/* Tablet / phone only (hidden by CSS on desktop): sits between logo and toggle */}
            {renderSearch("nav-search nav-search--bar")}

            <button
                ref={toggleRef}
                type="button"
                className="nav-toggle"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="site-nav"
                onClick={toggleMenu}
            >
                <span className="nav-toggle-bar" />
                <span className="nav-toggle-bar" />
                <span className="nav-toggle-bar" />
            </button>

            {/* Tablet / phone overlay header: logo left, X right (hidden by CSS on desktop) */}
            <div className="nav-overlay-head">
                <div className="logo">
                    <span className="logo-teknic">Teknic</span>
                    <span className="logo-euchner">Euchner</span>
                </div>
                <button
                    ref={closeRef}
                    type="button"
                    className="nav-overlay-close"
                    aria-label="Close menu"
                    onClick={toggleMenu}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M5 5L19 19M19 5L5 19"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        />
                    </svg>
                </button>
            </div>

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
                    onMouseEnter={() => {
                        if (!isTablet) setAboutOpen(true);
                    }}
                    onMouseLeave={() => {
                        if (!isTablet) setAboutOpen(false);
                    }}
                    onFocus={() => {
                        if (!isTablet) setAboutOpen(true);
                    }}
                    onBlur={(e) => {
                        if (isTablet) return;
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
                        onClick={handleAboutClick}
                    >
                        <span>ABOUT</span>
                        <span className="nav-arrow">› </span>
                    </a>

                    {/* Tablet / phone only (hidden by CSS on desktop): expands the two options */}
                    <button
                        type="button"
                        className="nav-about-toggle"
                        aria-label={aboutOpen ? "Hide About pages" : "Show About pages"}
                        aria-expanded={aboutOpen}
                        aria-controls="about-menu"
                        onClick={toggleAbout}
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                                d="M6 9l6 6 6-6"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>

                    <ul className="nav-dropdown" id="about-menu">
                        {/* Tablet only (display:none from 1101px up): keeps /about reachable */}
                        <li className="nav-about-us">
                            <a
                                href="/about"
                                className={page === "about" ? "is-active" : undefined}
                                aria-current={page === "about" ? "page" : undefined}
                                onClick={handleNavClick}
                            >
                                About Us
                            </a>
                        </li>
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

                {renderSearch("nav-search")}

                <a href="/contact" className="contact-button" onClick={handleNavClick}>
                    GET IN TOUCH
                </a>
            </nav>
        </header>
    );
}