"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const QUICK_LINKS = [
    { label: "Home", href: "/#home", exact: true },
    { label: "Company", href: "/overview", match: ["/overview", "/quality-policy"] },
    { label: "Products", href: "/products", match: ["/products"] },
    { label: "Dealers", href: "/dealers", match: ["/dealers"] },
    { label: "Events", href: "/events", match: ["/events"] },
    { label: "Contact", href: "/contact", match: ["/contact"] },
];

function isActive(pathname, item) {
    if (item.exact) return pathname === "/";
    return item.match.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

export default function Footer() {
    const pathname = usePathname();

    return (
        <footer id="footer" className="footer">
            <div className="footer-content">
                <div className="footer-main">
                    <div className="footer-columns">
                        {/* COLUMN 1 — BRAND */}
                        <div className="footer-brand">
                            <p className="footer-tagline">PRECISION. SAFETY. AUTOMATION. RELIABILITY.</p>

                            <p className="footer-logo">
                                <span className="footer-logo-teknic">Teknic</span>
                                <span className="footer-logo-euchner">Euchner</span>
                            </p>

                            <p className="footer-brand-desc">
                                Industrial control gear engineered for reliable performance.
                            </p>
                        </div>

                        <span className="footer-divider" aria-hidden="true"></span>

                        {/* COLUMN 2 — QUICK LINKS */}
                        <div className="footer-links">
                            <span className="footer-accent" aria-hidden="true"></span>
                            <h2 className="footer-col-heading">Quick Links</h2>

                            <nav aria-label="Footer">
                                <ul className="footer-nav-list">
                                    {QUICK_LINKS.map((item) => {
                                        const active = isActive(pathname, item);
                                        return (
                                            <li key={item.href}>
                                                <Link
                                                    href={item.href}
                                                    className={active ? "is-active" : undefined}
                                                    aria-current={active ? "page" : undefined}
                                                >
                                                    {item.label}
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </nav>
                        </div>

                        <span className="footer-divider" aria-hidden="true"></span>

                        {/* COLUMN 3 — CONTACT */}
                        <div className="footer-contact">
                            <span className="footer-accent" aria-hidden="true"></span>
                            <h2 className="footer-col-heading">Contact</h2>

                            <div className="footer-contact-list">
                                <p className="footer-address">
                                    No.64, 5th Cross, Electronics<br />
                                    City Bengaluru 560 100<br />
                                    Karnataka, India.
                                </p>

                                <a href="tel:+918028522717" className="footer-contact-link">
                                    +91 80 28522717
                                </a>

                                <a
                                    href="mailto:marketing@teknic-euchner.co.in"
                                    className="footer-contact-link"
                                >
                                    marketing@teknic-euchner.co.in
                                </a>

                                <a
                                    href="https://www.teknic-euchner.co.in"
                                    className="footer-contact-link"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    www.teknic-euchner.co.in
                                </a>
                            </div>
                        </div>

                        <span className="footer-divider" aria-hidden="true"></span>

                        {/* COLUMN 4 — FOLLOW US */}
                        <div className="footer-social">
                            <span className="footer-accent" aria-hidden="true"></span>
                            <h2 className="footer-col-heading">Follow Us</h2>

                            <div className="footer-social-list">
                                <a
                                    href="#"
                                    className="footer-social-btn"
                                    aria-label="Facebook"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                        <path
                                            fill="currentColor"
                                            d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7.7V13h2.7v8h3.1z"
                                        />
                                    </svg>
                                </a>

                                <a
                                    href="https://in.linkedin.com/company/teknic-euchner-electronics-private-limited"
                                    className="footer-social-btn"
                                    aria-label="LinkedIn"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                        <rect fill="currentColor" x="3.5" y="9" width="3.6" height="11.5" />
                                        <circle fill="currentColor" cx="5.3" cy="5.2" r="2.1" />
                                        <path
                                            fill="currentColor"
                                            d="M10 9h3.4v1.6c.6-1.1 1.9-1.9 3.6-1.9 3.2 0 3.9 2.1 3.9 4.9v6.9h-3.6v-6.1c0-1.5-.1-2.9-1.9-2.9s-2.2 1.4-2.2 2.8v6.2H10V9z"
                                        />
                                    </svg>
                                </a>

                                <a
                                    href="https://www.instagram.com/tekniceuchner/"
                                    className="footer-social-btn"
                                    aria-label="Instagram"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                        <path
                                            fill="currentColor"
                                            fillRule="evenodd"
                                            d="M7 3H17A4 4 0 0 1 21 7V17A4 4 0 0 1 17 21H7A4 4 0 0 1 3 17V7A4 4 0 0 1 7 3Z M12 7.2A4.8 4.8 0 1 0 12 16.8A4.8 4.8 0 1 0 12 7.2Z M12 9.2A2.8 2.8 0 1 0 12 14.8A2.8 2.8 0 1 0 12 9.2Z M17.2 5.7A1.1 1.1 0 1 0 17.2 7.9A1.1 1.1 0 1 0 17.2 5.7Z"
                                        />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* BOTTOM BAR */}
                <div className="footer-bottom">
                    <p className="footer-copyright">&copy; 2026 Teknic Euchner</p>

                    <a href="#" className="footer-credit">Pixels &amp; Code by Cojective</a>

                    <p className="footer-legal">
                        <Link href="#">Terms &amp; Conditions</Link>{" "}
                        <span aria-hidden="true">|</span>{" "}
                        <Link href="#">Privacy Policy</Link>
                    </p>
                </div>
            </div>
        </footer>
    );
}