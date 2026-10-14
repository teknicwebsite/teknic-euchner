"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductsBlock from "./ProductsBlock";
import { PRODUCTS, RANGE } from "../../data/products";

const ALL = "all";

const normalize = (s) =>
    s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();

// Everything a visitor can read in a product, as one searchable string.
function collectText(product) {
    const parts = [product.title, product.subtitle, ...product.paragraphs];
    (product.tabs || []).forEach((tab) => {
        parts.push(tab.label);
        tab.columns.forEach((col) =>
            col.forEach((entry) => {
                if (typeof entry === "string") parts.push(entry);
                else if (entry.term) parts.push(entry.term, entry.description);
                else if (entry.heading) parts.push(entry.heading, ...entry.items);
            })
        );
    });
    return normalize(parts.join(" "));
}

const INDEX = PRODUCTS.map((product) => ({ product, text: collectText(product) }));

const OPTIONS = [
    { id: ALL, label: RANGE.productDefault },
    ...PRODUCTS.map((p) => ({ id: p.id, label: p.title })),
];

function SearchIcon() {
    return (
        <svg
            className="products-s2-search-icon"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path d="M15 15L20 20" stroke="#E60000" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="10.5" cy="10.5" r="6" stroke="#0F0F0F" strokeWidth="1.5" />
        </svg>
    );
}

function Chevron() {
    return (
        <svg
            className="products-s2-chevron"
            width="12"
            height="7"
            viewBox="0 0 12 7"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M1 1L6 6L11 1"
                stroke="#0F0F0F"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function ProductsRangeInner() {
    const searchParams = useSearchParams();
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState(ALL);
    const [open, setOpen] = useState(false);
    const [activeIdx, setActiveIdx] = useState(0);
    const fieldRef = useRef(null);
    const sectionRef = useRef(null);
    const didScrollRef = useRef(false);

    // On first mount, read ?q from the URL and pre-fill the search.
    // Only fires once; subsequent client-side query changes are ignored here.
    useEffect(() => {
        const urlQ = searchParams.get("q");
        if (urlQ) {
            setQuery(urlQ);
            setSelected(ALL);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // run once on mount

    // Smooth-scroll to this section whenever a ?q param lands us here
    // (either on initial load or after navigation). Guard with a ref so
    // we only scroll once per fresh URL-driven search.
    useEffect(() => {
        const urlQ = searchParams.get("q");
        if (urlQ && sectionRef.current && !didScrollRef.current) {
            didScrollRef.current = true;
            // requestAnimationFrame lets the DOM settle before scrolling
            requestAnimationFrame(() => {
                sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
            });
        }
        if (!urlQ) didScrollRef.current = false;
    }, [searchParams]);

    const total = PRODUCTS.length;

    const words = normalize(query).split(" ").filter(Boolean);
    const patterns = words.map(
        (w) => new RegExp("(^|[^a-z0-9])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    );

    const visible = INDEX.filter(({ product, text }) => {
        if (selected !== ALL && product.id !== selected) return false;
        return patterns.every((p) => p.test(text));
    }).map(({ product }) => product);

    const selectedIdx = Math.max(0, OPTIONS.findIndex((o) => o.id === selected));
    const selectedLabel = OPTIONS[selectedIdx].label;

    // close the list when clicking outside it
    useEffect(() => {
        if (!open) return;
        const onDown = (e) => {
            if (fieldRef.current && !fieldRef.current.contains(e.target)) setOpen(false);
        };
        document.addEventListener("pointerdown", onDown);
        return () => document.removeEventListener("pointerdown", onDown);
    }, [open]);

    const openList = () => {
        setActiveIdx(selectedIdx);
        setOpen(true);
    };

    const choose = (idx) => {
        setSelected(OPTIONS[idx].id);
        setQuery("");
        setOpen(false);
    };

    const reset = () => {
        setQuery("");
        setSelected(ALL);
        setOpen(false);
    };

    const onSelectKeyDown = (e) => {
        const last = OPTIONS.length - 1;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            if (!open) return openList();
            setActiveIdx((i) =>
                e.key === "ArrowDown" ? Math.min(i + 1, last) : Math.max(i - 1, 0)
            );
        } else if (e.key === "Home" && open) {
            e.preventDefault();
            setActiveIdx(0);
        } else if (e.key === "End" && open) {
            e.preventDefault();
            setActiveIdx(last);
        } else if ((e.key === "Enter" || e.key === " ") && open) {
            e.preventDefault();
            choose(activeIdx);
        } else if (e.key === "Escape" && open) {
            e.preventDefault();
            setOpen(false);
        } else if (e.key === "Tab") {
            setOpen(false);
        }
    };

    const onSelectKeyUp = (e) => {
        // stops the browser from also firing a click when Space chooses an option
        if (e.key === " " && open) e.preventDefault();
    };

    return (
        <section ref={sectionRef} className="products-s2-section" aria-labelledby="products-s2-heading">
            <div className="products-s2-inner">
                <div className="products-s2-head">
                    <div className="about-s4-tag">
                        <span className="about-s4-corner about-s4-corner--tl" aria-hidden="true" />
                        <span className="about-s4-corner about-s4-corner--tr" aria-hidden="true" />
                        <span className="about-s4-corner about-s4-corner--bl" aria-hidden="true" />
                        <span className="about-s4-corner about-s4-corner--br" aria-hidden="true" />
                        <span className="about-s4-tag-text" style={{ textTransform: "none" }}>Product Range</span>
                    </div>
                    <h2 id="products-s2-heading" className="products-s2-heading">
                        {RANGE.heading}
                    </h2>
                </div>

                <div className="products-s2-content">
                    <div className="products-s2-filters">
                        <div className="products-s2-field products-s2-field--search">
                            <label className="products-s2-label" htmlFor="products-s2-search">
                                {RANGE.searchLabel}
                            </label>
                            <div className="products-s2-box products-s2-search">
                                <input
                                    id="products-s2-search"
                                    type="text"
                                    placeholder={RANGE.searchPlaceholder}
                                    autoComplete="off"
                                    value={query}
                                    onChange={(e) => {
                                        setQuery(e.target.value);
                                        setSelected(ALL);
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === "Escape") setQuery("");
                                    }}
                                />
                                <SearchIcon />
                            </div>
                            <p className="products-s2-count" aria-live="polite">
                                {`Showing ${visible.length} of ${total} products`}
                            </p>
                        </div>

                        <div
                            className="products-s2-field products-s2-field--product"
                            ref={fieldRef}
                        >
                            <label className="products-s2-label" htmlFor="products-s2-product">
                                {RANGE.productLabel}
                            </label>
                            <button
                                id="products-s2-product"
                                type="button"
                                className="products-s2-box products-s2-select"
                                aria-haspopup="listbox"
                                aria-expanded={open}
                                aria-controls="products-s2-menu"
                                aria-activedescendant={open ? `products-s2-opt-${activeIdx}` : undefined}
                                onClick={() => (open ? setOpen(false) : openList())}
                                onKeyDown={onSelectKeyDown}
                                onKeyUp={onSelectKeyUp}
                            >
                                <span>{selectedLabel}</span>
                                <Chevron />
                            </button>

                            {open && (
                                <ul
                                    id="products-s2-menu"
                                    className="products-s2-menu"
                                    role="listbox"
                                    aria-labelledby="products-s2-product"
                                >
                                    {OPTIONS.map((opt, i) => (
                                        <li
                                            key={opt.id}
                                            id={`products-s2-opt-${i}`}
                                            role="option"
                                            aria-selected={opt.id === selected}
                                            className={
                                                "products-s2-option" +
                                                (opt.id === selected ? " is-selected" : "") +
                                                (i === activeIdx ? " is-active" : "")
                                            }
                                            onMouseEnter={() => setActiveIdx(i)}
                                            onClick={() => choose(i)}
                                        >
                                            {opt.label}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>

                    <div className="products-s2-list">
                        {visible.length > 0 ? (
                            visible.map((product) => (
                                <ProductsBlock
                                    key={product.id}
                                    product={product}
                                    infoHeading={RANGE.infoHeading}
                                    buttonLabel={RANGE.buttonLabel}
                                />
                            ))
                        ) : (
                            <div className="products-s2-empty" role="status">
                                <p className="products-s2-empty-text">No products match your search.</p>
                                <button
                                    type="button"
                                    className="products-s2-empty-reset"
                                    onClick={reset}
                                >
                                    Reset filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function ProductsRange() {
    return (
        <Suspense fallback={null}>
            <ProductsRangeInner />
        </Suspense>
    );
}