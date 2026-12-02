"use client";

import { useRef, useState } from "react";
import ProductsPanel from "./ProductsPanel";

export default function ProductsTabs({ productId, tabs, children }) {
    const [active, setActive] = useState(0);
    const tabRefs = useRef([]);
    const current = tabs[active];

    const tabId = (t) => `${productId}-tab-${t.id}`;
    const panelId = (t) => `${productId}-panel-${t.id}`;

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
        <div className="products-s2-tabs">
            <div className="products-s2-tablist" role="tablist">
                {tabs.map((t, i) => (
                    <button
                        key={t.id}
                        ref={(el) => { tabRefs.current[i] = el; }}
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

            {active === 0 ? children : <ProductsPanel productId={productId} tab={current} />}
        </div>
    );
}
