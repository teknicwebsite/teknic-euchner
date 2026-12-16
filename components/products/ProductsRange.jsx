"use client";

import { Children, useCallback, useEffect, useMemo, useRef, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { RANGE } from "../../data/products";

const ALL = "all";
const SCROLL_KEYS = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "]);

function getValidHash(validIds) {
    const raw = window.location.hash.slice(1);
    if (!raw) return null;
    try {
        const decoded = decodeURIComponent(raw);
        return validIds.has(decoded) ? decoded : null;
    } catch {
        return null;
    }
}

function isInteractiveTarget(target) {
    if (!target || typeof target.tagName !== "string") return false;
    const tag = target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON") return true;
    if (target.isContentEditable) return true;
    const role = target.getAttribute?.("role");
    return role === "option" || role === "tab" || role === "listbox";
}

function getStickyOffset(filtersEl) {
    const nav = document.querySelector(".navbar");
    const navBottom = nav ? nav.getBoundingClientRect().bottom : 0;
    if (!filtersEl) return navBottom + 20;
    const style = window.getComputedStyle(filtersEl);
    if (style.position === "sticky") {
        const stickyTop = parseFloat(style.top) || navBottom;
        return Math.max(navBottom, stickyTop) + filtersEl.offsetHeight + 16;
    }
    return navBottom + 20;
}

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
    const filtersRef = useRef(null);
    const pendingHashRef = useRef(null);
    const navGenRef = useRef(0);
    const userInteractedRef = useRef(false);
    const validIds = useMemo(() => new Set(items.map((item) => item.id)), [items]);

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

    const scrollToProduct = useCallback((id, smooth = false) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const offset = getStickyOffset(filtersRef.current);
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top, behavior: smooth && !reduce ? "smooth" : "auto" });
        return true;
    }, []);

    useEffect(() => {
        let raf1 = 0;
        let raf2 = 0;
        let cancelled = false;
        let lastPop = { hash: null, time: 0 };

        const markInteracted = () => {
            userInteractedRef.current = true;
            pendingHashRef.current = null;
        };

        const onKeyDown = (e) => {
            if (!SCROLL_KEYS.has(e.key) || isInteractiveTarget(e.target)) return;
            markInteracted();
        };

        const alignHash = (smooth) => {
            const gen = ++navGenRef.current;
            pendingHashRef.current = null;
            cancelAnimationFrame(raf1);
            cancelAnimationFrame(raf2);

            const id = getValidHash(validIds);
            if (!id) return;

            if (!document.getElementById(id)) {
                userInteractedRef.current = false;
                pendingHashRef.current = { id, smooth, gen };
                setSelected(ALL);
                setQuery("");
                return;
            }

            userInteractedRef.current = false;

            raf1 = requestAnimationFrame(() => {
                raf2 = requestAnimationFrame(() => {
                    if (cancelled || userInteractedRef.current || navGenRef.current !== gen) return;
                    if (getValidHash(validIds) !== id) return;
                    scrollToProduct(id, smooth);

                    if (!smooth && document.fonts?.ready) {
                        document.fonts.ready.then(() => {
                            if (cancelled || userInteractedRef.current || navGenRef.current !== gen) return;
                            if (getValidHash(validIds) !== id) return;
                            const target = document.getElementById(id);
                            if (!target) return;
                            const expectedOffset = getStickyOffset(filtersRef.current);
                            if (Math.abs(target.getBoundingClientRect().top - expectedOffset) > 4) {
                                scrollToProduct(id, false);
                            }
                        });
                    }
                });
            });
        };

        const onHashChange = () => {
            if (
                lastPop.hash === window.location.hash &&
                performance.now() - lastPop.time < 50
            ) {
                return;
            }
            alignHash(true);
        };

        const onPopState = () => {
            lastPop = { hash: window.location.hash, time: performance.now() };
            alignHash(false);
        };

        window.addEventListener("hashchange", onHashChange);
        window.addEventListener("popstate", onPopState);
        window.addEventListener("wheel", markInteracted, { passive: true });
        window.addEventListener("touchstart", markInteracted, { passive: true });
        window.addEventListener("pointerdown", markInteracted, { passive: true });
        window.addEventListener("keydown", onKeyDown, { passive: true });

        alignHash(false);

        return () => {
            cancelled = true;
            navGenRef.current += 1;
            pendingHashRef.current = null;
            cancelAnimationFrame(raf1);
            cancelAnimationFrame(raf2);
            window.removeEventListener("hashchange", onHashChange);
            window.removeEventListener("popstate", onPopState);
            window.removeEventListener("wheel", markInteracted);
            window.removeEventListener("touchstart", markInteracted);
            window.removeEventListener("pointerdown", markInteracted);
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [validIds, scrollToProduct]);

    useEffect(() => {
        const pending = pendingHashRef.current;
        if (!pending) return;

        if (
            userInteractedRef.current ||
            navGenRef.current !== pending.gen ||
            getValidHash(validIds) !== pending.id
        ) {
            pendingHashRef.current = null;
            return;
        }

        if (!document.getElementById(pending.id)) return;
        pendingHashRef.current = null;

        let raf1 = 0;
        let raf2 = 0;
        raf1 = requestAnimationFrame(() => {
            raf2 = requestAnimationFrame(() => {
                if (
                    userInteractedRef.current ||
                    navGenRef.current !== pending.gen ||
                    getValidHash(validIds) !== pending.id
                ) {
                    return;
                }
                scrollToProduct(pending.id, pending.smooth);
            });
        });
        return () => {
            cancelAnimationFrame(raf1);
            cancelAnimationFrame(raf2);
        };
    }, [selected, query, validIds, scrollToProduct]);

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
                    <div className="products-s2-filters" ref={filtersRef}>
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