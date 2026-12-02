"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* Image files in public/assets/home:
   control-gear-1  Inductive Proximity
   control-gear-2  NG Series
   control-gear-3  Precision Single & Multiple
   control-gear-4  Photoelectric Sensors
   control-gear-5  NK Series
   control-gear-6  Cable Connectors
   control-gear-7  STM Pro
   (NK / Precision / Photoelectric numbers below follow this list.
   If a picture looks wrong, swap the numbers.) */

const COMPACT_MQ = "(max-width: 1100px)";

const products = [
    {
        label: "Inductive Proximity Switches",
        href: "/products#inductive-proximity-switches",
        image: "/assets/home/control-gear-1.webp",
        heading: "Reliable non-contact detection for automated machines.",
        desc: "Designed for control and positioning applications, our inductive proximity switches deliver precise object detection without physical contact.",
        button: "Explore Proximity Switches",
    },
    {
        label: "Single Limit Switches — NG Series",
        href: "/products#single-limit-switches-ng-series",
        image: "/assets/home/control-gear-2.webp",
        heading: "Precision switching for dependable machine control.",
        desc: "Robust construction, corrosion-resistant materials and high protection ratings make our limit switches suitable for demanding industrial environments.",
        button: "Explore NG Limit Switches",
    },
    {
        label: "Single Limit Switches — NK Series",
        href: "/products#single-limit-switches-nk-series",
        image: "/assets/home/control-gear-3.webp",
        heading: "Compact. Robust. Built for dependable switching.",
        desc: "Designed to meet demanding industrial requirements, NK Limit Switches offer flexible actuation, robust construction and options suited to safety-related applications.",
        button: "Explore NK Limit Switches",
    },
    {
        label: "Precision Single and Multiple Limit Switches",
        href: "/products#precision-single-and-multiple-limit-switches",
        image: "/assets/home/control-gear-4.webp",
        heading: "Engineered for accurate machine positioning.",
        desc: "Developed with decades of machine-tool expertise, these solutions provide reliable control and positioning for industrial machinery and equipment.",
        button: "Explore Precision Limit Switches",
    },
    {
        label: "Photoelectric Sensors",
        href: "/products#photoelectric-sensors",
        image: "/assets/home/control-gear-5.webp",
        heading: "Detect with precision. Respond with confidence.",
        desc: "Our photoelectric sensors use light-based detection to support reliable object sensing and automation across a range of industrial applications.",
        button: "Explore Photoelectric Sensors",
    },
    {
        label: "Cable Connectors",
        href: "/products#cable-connectors",
        image: "/assets/home/control-gear-6.webp",
        heading: "Dependable connections for demanding environments.", // proposed copy, confirm with client
        desc: "Our sensor and actuator cables are designed for demanding applications, including energy-chain environments, with options suited to different installation requirements.",
        button: "Explore Cable Connectors",
    },
    {
        label: "STM Pro",
        href: "/products#stm-pro",
        image: "/assets/home/control-gear-7.webp",
        heading: "Compact safety switching. Maximum functionality.",
        desc: "The STM Pro combines a compact design with guard-locking functionality, flexible installation and clear status indication for applications where machine safety matters.",
        button: "Explore STM Pro",
    },
];

/* Smooth scroll that stops just under the fixed navbar (works for the
   tablet and phone navbar, because it reads the real bar position). */
function scrollToElement(el) {
    if (!el) return;
    const nav = document.querySelector(".navbar");
    const navBottom = nav ? nav.getBoundingClientRect().bottom : 0;
    const top = el.getBoundingClientRect().top + window.scrollY - navBottom - 20;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
}

export default function ControlGearSection() {
    const [active, setActive] = useState(0);
    const [duration, setDuration] = useState(0.5);
    const [nearViewport, setNearViewport] = useState(false);
    const activeRef = useRef(0);
    const sectionRef = useRef(null);
    const listRef = useRef(null);
    const detailRef = useRef(null);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el || typeof IntersectionObserver === "undefined") {
            setNearViewport(true);
            return;
        }
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setNearViewport(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "600px 0px" }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const select = (index) => {
        if (index === activeRef.current) return;
        const distance = Math.abs(index - activeRef.current);
        activeRef.current = index;
        setDuration(Math.min(0.45 + 0.08 * distance, 0.85));
        setActive(index);
    };

    // Tap / click / Enter: show the product, and on tablet and phone
    // scroll down to its picture.
    const handleClick = (index) => {
        select(index);
        if (window.matchMedia(COMPACT_MQ).matches) {
            scrollToElement(detailRef.current);
        }
    };

    const handleBack = () => scrollToElement(listRef.current);

    return (
        <section id="control-gear" ref={sectionRef} className="control-gear">
            <div className="control-gear-inner">
                <div className="control-gear-row">
                    <h2 className="control-gear-heading">
                        The Right Control Gear<br />
                        for Every Application.
                    </h2>

                    <div className="control-gear-caption">
                        <div className="red-line"></div>

                        <p className="control-gear-desc">
                            Industrial machines depend on components that can sense movement, detect position, control processes and respond when it matters.
                            <br />
                            Teknic Euchner offers a focused range of industrial products engineered for reliable operation across demanding applications.
                        </p>
                    </div>
                </div>

                <div className="control-gear-body">
                    <ul className="control-gear-list" ref={listRef}>
                        {products.map((product, index) => (
                            <li className="control-gear-item" key={product.label}>
                                <button
                                    type="button"
                                    className={`control-gear-link${index === active ? " is-active" : ""}`}
                                    aria-current={index === active ? "true" : undefined}
                                    onMouseEnter={() => select(index)}
                                    onFocus={() => select(index)}
                                    onClick={() => handleClick(index)}
                                >
                                    {product.label}
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div
                        className="control-gear-detail"
                        ref={detailRef}
                        style={{ "--cg-active": active, "--cg-dur": `${duration}s` }}
                    >
                        {products.map((product, index) => (
                            <div
                                key={product.label}
                                className={`cg-item${index === active ? " is-active" : ""}`}
                                style={{ "--cg-i": index }}
                                aria-hidden={index === active ? undefined : "true"}
                            >
                                <div className="control-gear-image-frame">
                                    <span className="cg-corner cg-corner-tl"></span>
                                    <span className="cg-corner cg-corner-tr"></span>
                                    <span className="cg-corner cg-corner-bl"></span>
                                    <span className="cg-corner cg-corner-br"></span>

                                    <Image
                                        src={product.image}
                                        alt={product.label}
                                        width={628}
                                        height={300}
                                        sizes="(max-width: 1100px) 100vw, 628px"
                                        className="control-gear-image"
                                        loading={nearViewport ? "eager" : "lazy"}
                                        draggable={false}
                                    />
                                </div>

                                <div className="control-gear-panel">
                                    <div className="control-gear-text">
                                        <h3 className="control-gear-card-heading">{product.heading}</h3>
                                        <p className="control-gear-card-desc">{product.desc}</p>
                                    </div>

                                    <div className="control-gear-foot">
                                        <div className="control-gear-actions">
                                            <Link
                                                href={product.href}
                                                className="control-gear-button products-s0-link"
                                                tabIndex={index === active ? 0 : -1}
                                            >
                                                {product.button}
                                            </Link>
                                            <Link
                                                href="/products"
                                                className="control-gear-button control-gear-button--ghost products-s0-link"
                                                tabIndex={index === active ? 0 : -1}
                                            >
                                                Explore All Products
                                            </Link>
                                        </div>

                                        {/* tablet and phone only (hidden on desktop by CSS) */}
                                        <button
                                            type="button"
                                            className="control-gear-back"
                                            onClick={handleBack}
                                            tabIndex={index === active ? 0 : -1}
                                        >
                                            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                                                <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                                            </svg>
                                            Back to list
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}