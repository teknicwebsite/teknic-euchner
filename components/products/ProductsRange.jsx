"use client";

import { Children, useCallback, useEffect, useRef, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { RANGE } from "../../data/products";

const ALL = "all";

const normalize = (s) =>
    s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();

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

function ProductsSearchParamsSync({ onUrlQuery }) {
    const searchParams = useSearchParams();
    const prevUrlQRef = useRef(null);

    useEffect(() => {
        const urlQ = searchParams.get("q") || "";
        if (urlQ && prevUrlQRef.current !== urlQ) {
            prevUrlQRef.current = urlQ;
            onUrlQuery(urlQ);
        } else if (!urlQ) {
            prevUrlQRef.current = "";
        }
    }, [searchParams, onUrlQuery]);

    return null;
}

export default function ProductsRange({ items, children }) {
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState(ALL);
    const [open, setOpen] = useState(false);
    const [activeIdx, setActiveIdx] = useState(0);
    const fieldRef = useRef(null);
    const sectionRef = useRef(null);

    const options = [
        { id: ALL, label: RANGE.productDefault },
        ...items.map((p) => ({ id: p.id, label: p.title })),
    ];

    const handleUrlQuery = useCallback((urlQ) => {
        setQuery(urlQ);
        setSelected(ALL);
        requestAnimationFrame(() => {
            sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    }, []);

    const total = items.length;
    const childList = Children.toArray(children);

    const words = normalize(query).split(" ").filter(Boolean);
    const patterns = words.map(
        (w) => new RegExp("(^|[^a-z0-9])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    );

    const visibleChildren =
        selected === ALL && patterns.length === 0
            ? childList
            : items.reduce((acc, item, i) => {
                if (selected !== ALL && item.id !== selected) return acc;
                if (patterns.every((p) => p.test(item.text))) {
                    acc.push(childList[i]);
                }
                return acc;
            }, []);

    const selectedIdx = Math.max(0, options.findIndex((o) => o.id === selected));
    const selectedLabel = options[selectedIdx].label;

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
        setSelected(options[idx].id);
        setQuery("");
        setOpen(false);
    };

    const reset = () => {
        setQuery("");
        setSelected(ALL);
        setOpen(false);
    };

    const onSelectKeyDown = (e) => {
        const last = options.length - 1;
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
            <Suspense fallback={null}>
                <ProductsSearchParamsSync onUrlQuery={handleUrlQuery} />
            </Suspense>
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
                                {`Showing ${visibleChildren.length} of ${total} products`}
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
                                    {options.map((opt, i) => (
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
                        {visibleChildren.length > 0 ? (
                            visibleChildren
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