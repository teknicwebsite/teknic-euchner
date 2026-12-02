"use client";

import { useRef, useState } from "react";
import Image from "next/image";

function Marks() {
    return (
        <>
            {["tl", "tr", "bl", "br"].map((p) => (
                <i
                    key={p}
                    className={`products-s2-mark products-s2-mark--${p}`}
                    aria-hidden="true"
                />
            ))}
        </>
    );
}

function Icon() {
    return (
        <span className="about-s4-icon" aria-hidden="true">
            <span className="about-s4-sq about-s4-sq--grey" />
            <span className="about-s4-sq about-s4-sq--red" />
        </span>
    );
}

function Item({ text }) {
    return (
        <li className="products-s2-item">
            <Icon />
            <span className="products-s2-item-text">{text}</span>
        </li>
    );
}

function TermItem({ term, description }) {
    return (
        <li className="products-s2-term">
            <Icon />
            <div className="products-s2-term-body">
                <p className="products-s2-term-title">{term}</p>
                <p className="products-s2-term-desc">{description}</p>
            </div>
        </li>
    );
}

export default function ProductsBlock({ product, infoHeading, buttonLabel }) {
    const tabs = product.tabs || [];
    const [active, setActive] = useState(0);
    const tabRefs = useRef([]);
    const current = tabs[active];
    const inset = product.imageInset;

    const tabId = (t) => `${product.id}-tab-${t.id}`;
    const panelId = (t) => `${product.id}-panel-${t.id}`;

    const onKeyDown = (e, i) => {
        let next = null;
        if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
        if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        if (e.key === "Home") next = 0;
        if (e.key === "End") next = tabs.length - 1;
        if (next === null) return;
        e.preventDefault();
        setActive(next);
        tabRefs.current[next]?.focus();
    };

    return (
        <article
            id={product.id}
            className="products-s2-block"
            aria-labelledby={`${product.id}-title`}
        >
            <Marks />

            {/* title row */}
            <div className="products-s2-top">
                <span className="products-s2-num">{product.number}</span>

                <div className="products-s2-titles">
                    <h3 id={`${product.id}-title`} className="products-s2-title">
                        {product.title}
                    </h3>
                    <p className="products-s2-sub">{product.subtitle}</p>
                </div>

                {product.catalogue ? (
                    <a
                        href={product.catalogue}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="quality-button about-s6-button products-s2-button"
                    >
                        {buttonLabel}
                    </a>
                ) : (
                    <button
                        type="button"
                        className="quality-button about-s6-button products-s2-button"
                    >
                        {buttonLabel}
                    </button>
                )}
            </div>

            {/* image + information */}
            <div className="products-s2-media-row">
                <div
                    className="products-s2-image"
                    style={
                        inset
                            ? { padding: `${inset.top}px ${inset.right}px ${inset.bottom}px ${inset.left}px` }
                            : undefined
                    }
                >
                    <Image
                        src={product.image}
                        alt={product.title}
                        width={565}
                        height={354}
                        sizes="(max-width: 600px) 92vw, (max-width: 1100px) 95vw, 565px"
                        draggable={false}
                        style={
                            product.imageScale
                                ? {
                                    transform: `scale(${product.imageScale})`,
                                    transformOrigin: product.imageOrigin || "center",
                                }
                                : undefined
                        }
                    />
                </div>

                <div className="products-s2-info">
                    <h4 className="products-s2-info-title">{infoHeading}</h4>
                    <div className="red-line" />
                    {product.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                    ))}
                </div>
            </div>

            {/* tabs (products without tabs, like 07, skip this) */}
            {tabs.length > 0 && (
                <div className="products-s2-tabs">
                    <div className="products-s2-tablist" role="tablist">
                        {tabs.map((t, i) => (
                            <button
                                key={t.id}
                                ref={(el) => (tabRefs.current[i] = el)}
                                id={tabId(t)}
                                type="button"
                                role="tab"
                                aria-selected={i === active}
                                aria-controls={panelId(t)}
                                tabIndex={i === active ? 0 : -1}
                                className={`products-s2-tab${i === active ? " is-active" : ""}`}
                                onClick={() => setActive(i)}
                                onKeyDown={(e) => onKeyDown(e, i)}
                            >
                                <span className="products-s2-tab-text">{t.label}</span>
                            </button>
                        ))}
                    </div>

                    <div
                        id={panelId(current)}
                        role="tabpanel"
                        aria-labelledby={tabId(current)}
                        className="products-s2-panel"
                    >
                        {current.columns.map((col, ci) => {
                            const grouped = col.some((entry) => typeof entry !== "string" && entry.heading);
                            const terms = col.some((entry) => typeof entry !== "string" && entry.term);
                            return (
                                <ul
                                    className={`products-s2-col${grouped ? " products-s2-col--grouped" : ""}${terms ? " products-s2-col--terms" : ""}`}
                                    key={ci}
                                >
                                    {col.map((entry, ei) => {
                                        if (typeof entry === "string") {
                                            return <Item key={ei} text={entry} />;
                                        }
                                        if (entry.term) {
                                            return (
                                                <TermItem
                                                    key={ei}
                                                    term={entry.term}
                                                    description={entry.description}
                                                />
                                            );
                                        }
                                        return (
                                            <li className="products-s2-group" key={ei}>
                                                <p className="products-s2-group-title">{entry.heading}</p>
                                                <ul className="products-s2-sublist">
                                                    {entry.items.map((text, ii) => (
                                                        <Item key={ii} text={text} />
                                                    ))}
                                                </ul>
                                            </li>
                                        );
                                    })}
                                </ul>
                            );
                        })}
                    </div>
                </div>
            )}
        </article>
    );
}