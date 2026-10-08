"use client";

export default function Navbar({ page = "home" }) {
    const base = page === "home" ? "" : "/";

    function handleNavClick(event) {
        const href = event.currentTarget.getAttribute("href");
        if (!href.startsWith("#")) return; // other pages: let the browser navigate
        const target = document.querySelector(href);

        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    }

    return (
        <header className="navbar">
            <div className="logo">
                <span className="logo-teknic">Teknic</span>
                <span className="logo-euchner">Euchner</span>
            </div>

            <nav className="nav-links">
                <a href={`${base}#home`} onClick={handleNavClick}>HOME</a>

                <a
                    href="/about"
                    className="about-link"
                    onClick={handleNavClick}
                >
                    <span>ABOUT</span>
                    <span className="nav-arrow">› </span>
                </a>

                <a href={`${base}#products`} onClick={handleNavClick}>PRODUCTS</a>
                <a href={`${base}#dealers`} onClick={handleNavClick}>DEALERS</a>
                <a href={`${base}#events`} onClick={handleNavClick}>EVENTS</a>
                <a href={`${base}#contact`} onClick={handleNavClick}>CONTACT</a>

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

                <a href={`${base}#contact`} className="contact-button" onClick={handleNavClick}>
                    GET IN TOUCH
                </a>
            </nav>
        </header>
    );
}