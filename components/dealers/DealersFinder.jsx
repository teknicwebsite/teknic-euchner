"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const ALL = "all";

/* ---------- small pieces ---------- */

// Corner marks (8 x 8, 1px). tone: "dark" | "red" | "light"
function Marks({ tone = "dark" }) {
    return (
        <>
            {["tl", "tr", "bl", "br"].map((p) => (
                <i
                    key={p}
                    className={`dealers-s2-mark dealers-s2-mark--${p} dealers-s2-mark--${tone}`}
                    aria-hidden="true"
                />
            ))}
        </>
    );
}

// Same icon as the navbar search: white circle, red handle
function SearchIcon() {
    return (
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
                fill="#37353a"
                stroke="#E60000"
                strokeWidth="1.5"
            />
        </svg>
    );
}

function Chevron() {
    return (
        <svg
            className="dealers-s2-chevron"
            width="14"
            height="8"
            viewBox="0 0 14 8"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M1 1L7 7L13 1"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

/* ---------- custom dropdown (keyboard accessible) ----------
   A native <select> cannot be styled when open, so this is a small
   select-only combobox: Enter / Space / Arrows open it, Arrows move,
   Enter picks, Escape / Tab / outside click close it. */

function DealersSelect({ id, label, value, options, onChange }) {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const rootRef = useRef(null);
    const btnRef = useRef(null);
    const listRef = useRef(null);

    const selectedIndex = Math.max(
        0,
        options.findIndex((o) => o.value === value)
    );
    const selected = options[selectedIndex];
    const optId = (i) => `${id}-opt-${i}`;

    useEffect(() => {
        if (!open) return;
        const onDown = (e) => {
            if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
        };
        document.addEventListener("mousedown", onDown);
        return () => document.removeEventListener("mousedown", onDown);
    }, [open]);

    // keep the highlighted option visible inside the list
    useEffect(() => {
        if (!open || !listRef.current) return;
        const list = listRef.current;
        const el = list.children[active];
        if (!el) return;
        if (el.offsetTop < list.scrollTop) {
            list.scrollTop = el.offsetTop;
        } else if (el.offsetTop + el.offsetHeight > list.scrollTop + list.clientHeight) {
            list.scrollTop = el.offsetTop + el.offsetHeight - list.clientHeight;
        }
    }, [open, active]);

    const openList = () => {
        setActive(selectedIndex);
        setOpen(true);
    };

    const choose = (i) => {
        onChange(options[i].value);
        setOpen(false);
        btnRef.current?.focus();
    };

    const onKeyDown = (e) => {
        if (!open) {
            if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
                e.preventDefault();
                openList();
            }
            return;
        }
        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                setActive((i) => Math.min(i + 1, options.length - 1));
                break;
            case "ArrowUp":
                e.preventDefault();
                setActive((i) => Math.max(i - 1, 0));
                break;
            case "Home":
                e.preventDefault();
                setActive(0);
                break;
            case "End":
                e.preventDefault();
                setActive(options.length - 1);
                break;
            case "Enter":
            case " ":
                e.preventDefault();
                choose(active);
                break;
            case "Escape":
                e.preventDefault();
                setOpen(false);
                break;
            case "Tab":
                setOpen(false);
                break;
            default:
        }
    };

    return (
        <div className={`dealers-s2-field${open ? " is-open" : ""}`} ref={rootRef}>
            <label className="dealers-s2-label" htmlFor={`${id}-btn`}>
                {label}
            </label>

            <div className="dealers-s2-dd">
                <button
                    ref={btnRef}
                    id={`${id}-btn`}
                    type="button"
                    role="combobox"
                    aria-haspopup="listbox"
                    aria-expanded={open}
                    aria-controls={`${id}-list`}
                    aria-activedescendant={open ? optId(active) : undefined}
                    className={`dealers-s2-dd-btn${value !== ALL ? " is-set" : ""}`}
                    onClick={() => (open ? setOpen(false) : openList())}
                    onKeyDown={onKeyDown}
                >
                    <span className="dealers-s2-dd-value">{selected?.label}</span>
                    <Chevron />
                </button>

                {open && (
                    <ul
                        ref={listRef}
                        id={`${id}-list`}
                        role="listbox"
                        aria-labelledby={`${id}-btn`}
                        className="dealers-s2-dd-list"
                    >
                        {options.map((o, i) => (
                            <li
                                key={o.value}
                                id={optId(i)}
                                role="option"
                                aria-selected={o.value === value}
                                className={`dealers-s2-dd-option${i === active ? " is-active" : ""}${o.value === value ? " is-selected" : ""
                                    }`}
                                onMouseDown={(e) => e.preventDefault()}
                                onMouseEnter={() => setActive(i)}
                                onClick={() => choose(i)}
                            >
                                {o.label}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

/* ---------- main component ---------- */

export default function DealersFinder({ initialData = { regions: [] } }) {
    const regions = initialData?.regions || [];

    // value formats: region "south" | state "south/andhra-pradesh" | city "south/andhra-pradesh/nellore"
    const [search, setSearch] = useState("");
    const [region, setRegion] = useState(ALL);
    const [state, setState] = useState(ALL);
    const [city, setCity] = useState(ALL);

    const resultsRef = useRef(null);

    const finderRef = useRef(null);
    const needsScroll = useRef(false);

    const pick = (r, s, c) => {
        setRegion(r);
        setState(s);
        setCity(c);
        needsScroll.current = true; // scroll happens after the new list has rendered
    };

    // runs after the filtered list is on the page, so the measurement is correct
    useEffect(() => {
        if (!needsScroll.current) return;
        needsScroll.current = false;
        const el = finderRef.current;
        if (!el) return;
        requestAnimationFrame(() => {
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            // finder top sits just under the fixed navbar (85) + 20 of air, same as the sidebar's sticky top
            const y = el.getBoundingClientRect().top + window.pageYOffset - 105;
            window.scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : "smooth" });
        });
    }, [region, state, city]);

    const onRegion = (v) => pick(v, ALL, ALL);
    const onState = (v) => (v === ALL ? pick(region, ALL, ALL) : pick(v.split("/")[0], v, ALL));
    const onCity = (v) => {
        if (v === ALL) return pick(region, state, ALL);
        const [r, s] = v.split("/");
        return pick(r, `${r}/${s}`, v);
    };
    const reset = () => {
        setSearch("");
        pick(ALL, ALL, ALL);
    };

    /* dropdown options, built from the data */
    const regionOptions = useMemo(
        () => [{ value: ALL, label: "All region" }, ...regions.map((r) => ({ value: r.slug, label: r.name }))],
        [regions]
    );

    const stateOptions = useMemo(() => {
        const list = regions
            .filter((r) => region === ALL || r.slug === region)
            .flatMap((r) => (r.states || []).map((s) => ({ value: `${r.slug}/${s.slug}`, label: s.name })))
            .sort((a, b) => a.label.localeCompare(b.label));
        return [{ value: ALL, label: "All states" }, ...list];
    }, [regions, region]);

    const cityOptions = useMemo(() => {
        const list = regions
            .filter((r) => region === ALL || r.slug === region)
            .flatMap((r) =>
                (r.states || [])
                    .filter((s) => state === ALL || `${r.slug}/${s.slug}` === state)
                    .flatMap((s) =>
                        (s.cities || []).map((c) => ({
                            value: `${r.slug}/${s.slug}/${c.slug}`,
                            label: c.name,
                        }))
                    )
            )
            .sort((a, b) => a.label.localeCompare(b.label));
        return [{ value: ALL, label: "All cities" }, ...list];
    }, [regions, region, state]);

    /* the filter: only matching state blocks stay, everything else is hidden */
    const blocks = useMemo(() => {
        const q = search.trim().toLowerCase();
        const out = [];

        regions.forEach((r) => {
            if (region !== ALL && r.slug !== region) return;

            (r.states || []).forEach((s) => {
                const sKey = `${r.slug}/${s.slug}`;
                if (state !== ALL && sKey !== state) return;

                const cities = (s.cities || [])
                    .map((c) => {
                        if (city !== ALL && `${sKey}/${c.slug}` !== city) return null;
                        if (!q) return c;

                        const placeMatch = [c.name, s.name, r.name].some((t) => t.toLowerCase().includes(q));
                        if (placeMatch) return c;

                        const dealers = (c.dealers || []).filter((d) =>
                            [d.name, d.address, d.contactPerson, d.phone, d.tel].some((v) =>
                                (v || "").toLowerCase().includes(q)
                            )
                        );
                        return dealers.length ? { ...c, dealers } : null;
                    })
                    .filter(Boolean);

                if (cities.length) {
                    out.push({ key: sKey, name: s.name, slug: s.slug, regionName: r.name, cities });
                }
            });
        });

        return out;
    }, [regions, search, region, state, city]);

    const totals = useMemo(() => {
        let cities = 0;
        let dealers = 0;
        blocks.forEach((b) => {
            cities += b.cities.length;
            b.cities.forEach((c) => {
                dealers += c.dealers.length;
            });
        });
        return { cities, states: blocks.length, dealers };
    }, [blocks]);

    const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

    const handleViewDealers = (stateKey, citySlug) => {
        // stateKey is "south/andhra-pradesh"; Section 3 ids are dealer-details-south-andhra-pradesh-nellore
        const id = `dealer-details-${stateKey.replace("/", "-")}-${citySlug}`;
        const target =
            document.getElementById(id) || document.getElementById("dealer-details");
        if (!target) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const y = target.getBoundingClientRect().top + window.pageYOffset - 100;
        window.scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : "smooth" });
    };

    return (
        <div className="dealers-s2-finder-grid" ref={finderRef}>
            {/* ===== SIDEBAR ===== */}
            <aside className="dealers-s2-sidebar" aria-label="Find your dealer">
                <div className="dealers-s2-sidebar-head">
                    <h3 className="dealers-s2-sidebar-title">Find your dealer</h3>
                </div>

                <div className="dealers-s2-field">
                    <label className="dealers-s2-label" htmlFor="dealers-s2-search">
                        Search
                    </label>
                    <div className="dealers-s2-search">
                        <input
                            id="dealers-s2-search"
                            type="text"
                            placeholder="Search..."
                            autoComplete="off"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <SearchIcon />
                    </div>
                </div>

                <div className="dealers-s2-filter">
                    <Marks tone="light" />
                    <DealersSelect
                        id="dealers-s2-region"
                        label="Region"
                        value={region}
                        options={regionOptions}
                        onChange={onRegion}
                    />
                    <DealersSelect
                        id="dealers-s2-state"
                        label="State"
                        value={state}
                        options={stateOptions}
                        onChange={onState}
                    />
                    <DealersSelect
                        id="dealers-s2-city"
                        label="Cities"
                        value={city}
                        options={cityOptions}
                        onChange={onCity}
                    />
                </div>

                <button
                    type="button"
                    className="dealers-s2-reset"
                    onClick={reset}
                    disabled={region === ALL && state === ALL && city === ALL && !search}
                >
                    Reset Filters
                </button>
            </aside>

            {/* ===== RESULTS ===== */}
            <div className="dealers-s2-results" id="dealers-results">
                <div className="dealers-s2-results-header">
                    <h3 className="dealers-s2-results-title">Dealers Across India</h3>
                    <div className="dealers-s2-tags" aria-live="polite">
                        <span className="dealers-s2-tag-item">
                            <span className="dealers-s2-dot" aria-hidden="true" />
                            <span className="dealers-s2-tag-text">{plural(totals.cities, "CITY", "CITIES")}</span>
                        </span>
                        <span className="dealers-s2-tag-item">
                            <span className="dealers-s2-dot" aria-hidden="true" />
                            <span className="dealers-s2-tag-text">{plural(totals.states, "STATE", "STATES")}</span>
                        </span>
                        <span className="dealers-s2-tag-item">
                            <span className="dealers-s2-dot" aria-hidden="true" />
                            <span className="dealers-s2-tag-text">{plural(totals.dealers, "DEALER", "DEALERS")}</span>
                        </span>
                    </div>
                </div>

                {blocks.length === 0 ? (
                    <div className="dealers-s2-empty">
                        <p className="dealers-s2-empty-text">No dealers match your selection.</p>
                        <button
                            type="button"
                            onClick={reset}
                            className="quality-button about-s6-button dealers-s2-empty-btn"
                        >
                            Reset filters
                        </button>
                    </div>
                ) : (
                    <div className="dealers-s2-list">
                        {blocks.map((b) => {
                            const stateDealers = b.cities.reduce((n, c) => n + c.dealers.length, 0);
                            return (
                                <section key={b.key} className="dealers-s2-block" aria-label={b.name}>
                                    <Marks tone="dark" />

                                    <div className="dealers-s2-block-head">
                                        <div className="dealers-s2-block-title">
                                            <span className="dealers-s2-bar" aria-hidden="true" />
                                            <h4 className="dealers-s2-block-name">{b.name}</h4>
                                        </div>

                                        <div className="dealers-s2-tags dealers-s2-tags--sm">
                                            <span className="dealers-s2-tag-item">
                                                <span className="dealers-s2-dot" aria-hidden="true" />
                                                <span className="dealers-s2-tag-text">{b.regionName}</span>
                                            </span>
                                            <span className="dealers-s2-tag-item">
                                                <span className="dealers-s2-dot" aria-hidden="true" />
                                                <span className="dealers-s2-tag-text">
                                                    {plural(b.cities.length, "CITY", "CITIES")}
                                                </span>
                                            </span>
                                            <span className="dealers-s2-tag-item">
                                                <span className="dealers-s2-dot" aria-hidden="true" />
                                                <span className="dealers-s2-tag-text">
                                                    {plural(stateDealers, "DEALER", "DEALERS")}
                                                </span>
                                            </span>
                                        </div>
                                    </div>

                                    <div className="dealers-s2-cities">
                                        {b.cities.map((c) => (
                                            <article key={`${b.key}/${c.slug}`} className="dealers-s2-card">
                                                <Marks tone="red" />

                                                <div className="dealers-s2-card-top">
                                                    <div className="dealers-s2-card-place">
                                                        <h5 className="dealers-s2-card-city">{c.name}</h5>
                                                        <p className="dealers-s2-card-state">{b.name}</p>
                                                    </div>
                                                    <div className="dealers-s2-card-icon" aria-hidden="true">
                                                        <img
                                                            src="/assets/overview/overview-s8-icon-customer-delight.svg"
                                                            alt=""
                                                            width="40"
                                                            height="40"
                                                            loading="lazy"
                                                            decoding="async"
                                                        />
                                                    </div>
                                                </div>

                                                <p className="dealers-s2-count">
                                                    <span className="dealers-s2-count-num">{c.dealers.length}</span>
                                                    <span className="dealers-s2-count-label">
                                                        {c.dealers.length === 1 ? "Dealer" : "Dealers"}
                                                    </span>
                                                </p>

                                                <button
                                                    type="button"
                                                    className="quality-button about-s6-button dealers-s2-view-btn"
                                                    onClick={() => handleViewDealers(b.key, c.slug)}
                                                    aria-label={`View dealers in ${c.name}, ${b.name}`}
                                                >
                                                    View dealers
                                                </button>
                                            </article>
                                        ))}
                                    </div>
                                </section>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}