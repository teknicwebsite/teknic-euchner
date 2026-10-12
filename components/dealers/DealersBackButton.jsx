"use client";

// Fixed navbar = 25px offset + 60px height. Raise or lower to change where Section 2 lands.
const NAV_OFFSET = 85;

export default function DealersBackButton() {
    const goBack = () => {
        const target = document.getElementById("dealer-finder"); // Section 2
        if (!target) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const y = target.getBoundingClientRect().top + window.pageYOffset - NAV_OFFSET;
        window.scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : "smooth" });
    };

    return (
        <button
            type="button"
            className="dealers-s3-back"
            onClick={goBack}
            aria-label="Back to dealer finder"
        >
            Back
        </button>
    );
}