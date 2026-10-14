"use client";

import { useRef, useState } from "react";
import Link from "next/link";

/* Image files expected in public/assets (rename your images to these):
   control-gear-1.png  Inductive Proximity Switches
   control-gear-2.png  Single Limit Switches
   control-gear-3.png  Precision Single & Multiple Limit Switches
   control-gear-4.png  Photoelectric Sensors
   control-gear-5.png  NK Limit Switches
   control-gear-6.png  Cable Connectors
   control-gear-7.png  STM PRO                                      */

const products = [
    {
        label: "Inductive Proximity Switches",
        href: "/products#inductive-proximity-switches",
        image: "/assets/home/control-gear-1.png",
        heading: "Reliable non-contact detection for automated machines.",
        desc: "Designed for control and positioning applications, our inductive proximity switches deliver precise object detection without physical contact.",
        button: "Explore Proximity Switches",
    },
    {
        label: "Single Limit Switches — NG Series",
        href: "/products#single-limit-switches-ng-series",
        image: "/assets/home/control-gear-2.png",
        heading: "Precision switching for dependable machine control.",
        desc: "Robust construction, corrosion-resistant materials and high protection ratings make our limit switches suitable for demanding industrial environments.",
        button: "Explore NG Limit Switches",
    },
    {
        label: "Single Limit Switches — NK Series",
        href: "/products#single-limit-switches-nk-series",
        image: "/assets/home/control-gear-3.png",
        heading: "Compact. Robust. Built for dependable switching.",
        desc: "Designed to meet demanding industrial requirements, NK Limit Switches offer flexible actuation, robust construction and options suited to safety-related applications.",
        button: "Explore NK Limit Switches",
    },
    {
        label: "Precision Single and Multiple Limit Switches",
        href: "/products#precision-single-and-multiple-limit-switches",
        image: "/assets/home/control-gear-4.png",
        heading: "Engineered for accurate machine positioning.",
        desc: "Developed with decades of machine-tool expertise, these solutions provide reliable control and positioning for industrial machinery and equipment.",
        button: "Explore Precision Limit Switches",
    },
    {
        label: "Photoelectric Sensors",
        href: "/products#photoelectric-sensors",
        image: "/assets/home/control-gear-5.png",
        heading: "Detect with precision. Respond with confidence.",
        desc: "Our photoelectric sensors use light-based detection to support reliable object sensing and automation across a range of industrial applications.",
        button: "Explore Photoelectric Sensors",
    },
    {
        label: "Cable Connectors",
        href: "/products#cable-connectors",
        image: "/assets/home/control-gear-6.png",
        // Same headline as Inductive, exactly as in the screen recording.
        // TODO: confirm against Figma whether this is intended.
        heading: "Reliable non-contact detection for automated machines.",
        desc: "Our sensor and actuator cables are designed for demanding applications, including energy-chain environments, with options suited to different installation requirements.",
        button: "Explore Cable Connectors",
    },
    {
        label: "STM Pro",
        href: "/products#stm-pro",
        image: "/assets/home/control-gear-7.png",
        // TODO: STM PRO copy is not in the Figma or the video. The text below
        // only mirrors what the recording showed (the Cable Connectors text).
        // Replace heading and desc with the real copy.
        heading: "Reliable non-contact detection for automated machines.",
        desc: "Our sensor and actuator cables are designed for demanding applications, including energy-chain environments, with options suited to different installation requirements.",
        button: "Explore STM Pro",
    },
];

export default function ControlGearSection() {
    const [active, setActive] = useState(0);
    const [duration, setDuration] = useState(0.5);
    const activeRef = useRef(0);

    const select = (index) => {
        if (index === activeRef.current) return;

        // Longer jumps take a little longer, so the scroll past the
        // in-between categories stays smooth instead of rushed.
        const distance = Math.abs(index - activeRef.current);
        activeRef.current = index;
        setDuration(Math.min(0.45 + 0.08 * distance, 0.85));
        setActive(index);
    };

    return (
        <section id="control-gear" className="control-gear">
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
                    <ul className="control-gear-list">
                        {products.map((product, index) => (
                            <li className="control-gear-item" key={product.label}>
                                <button
                                    type="button"
                                    className={`control-gear-link${index === active ? " is-active" : ""}`}
                                    aria-current={index === active ? "true" : undefined}
                                    onMouseEnter={() => select(index)}
                                    onFocus={() => select(index)}
                                    onClick={() => select(index)}
                                >
                                    {product.label}
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* Viewport: fixed height (= tallest item). The 7 items are stacked
                        in the same cell and each one is moved by transform only, so
                        the whole right side scrolls past the categories in between. */}
                    <div
                        className="control-gear-detail"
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

                                    <img
                                        src={product.image}
                                        alt={product.label}
                                        className="control-gear-image"
                                        loading="eager"
                                        decoding="async"
                                        draggable="false"
                                    />
                                </div>

                                <div className="control-gear-panel">
                                    <div className="control-gear-text">
                                        <h3 className="control-gear-card-heading">{product.heading}</h3>
                                        <p className="control-gear-card-desc">{product.desc}</p>
                                    </div>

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
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}