import { getDealers } from "../../lib/dealers";
import { DealersBackDelegate } from "./DealersBackButton";

// third value true = always shown, "N/A" when the dealer has no value
const FIELDS = [
    ["Address", "address", true],
    ["Contact person", "contactPerson", true],
    ["Phone", "phone", true],
    ["Tel", "tel"],
    ["Fax", "fax"],
];

// 10-digit Indian numbers get +91; anything else keeps its digits
function telHref(phone) {
    const digits = (phone || "").replace(/[^\d+]/g, "");
    if (!digits) return null;
    return `tel:${/^\d{10}$/.test(digits) ? "+91" : ""}${digits}`;
}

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

export default async function DealersDetails() {
    const data = await getDealers();
    const regions = data?.regions || [];

    // one block per city, same order as Section 2
    const blocks = [];
    regions.forEach((r) =>
        (r.states || []).forEach((s) =>
            (s.cities || []).forEach((c) => {
                const dealers = c.dealers || [];
                if (!dealers.length) return;
                blocks.push({
                    id: `dealer-details-${r.slug}-${s.slug}-${c.slug}`,
                    region: r.name,
                    state: s.name,
                    city: c.name,
                    dealers,
                });
            })
        )
    );

    if (!blocks.length) return null;

    return (
        <section
            id="dealer-details"
            className="dealers-s3-section"
            aria-label="Dealer details"
        >
            <DealersBackDelegate className="dealers-s3-inner">
                {blocks.map((b) => (
                    <section
                        key={b.id}
                        id={b.id}
                        className="dealers-s3-block"
                        aria-labelledby={`${b.id}-title`}
                    >
                        <Marks tone="dark" />

                        <div className="dealers-s2-block-head dealers-s3-head">
                            <div className="dealers-s2-block-title">
                                <span className="dealers-s2-bar" aria-hidden="true" />
                                <h3 id={`${b.id}-title`} className="dealers-s2-block-name">
                                    {b.state} / <span className="dealers-s3-city">{b.city}</span>
                                </h3>
                            </div>

                            <div className="dealers-s2-tags dealers-s2-tags--sm">
                                <span className="dealers-s2-tag-item">
                                    <span className="dealers-s2-dot" aria-hidden="true" />
                                    <span className="dealers-s2-tag-text">{b.region}</span>
                                </span>
                                <span className="dealers-s2-tag-item">
                                    <span className="dealers-s2-dot" aria-hidden="true" />
                                    <span className="dealers-s2-tag-text">
                                        {b.dealers.length} {b.dealers.length === 1 ? "DEALER" : "DEALERS"}
                                    </span>
                                </span>
                            </div>
                        </div>

                        <div className="dealers-s3-cards">
                            {b.dealers.map((d, i) => {
                                const href = telHref(d.phone);

                                return (
                                    <article key={d.id ?? `${b.id}-${i}`} className="dealers-s3-card">

                                        <div className="dealers-s3-card-top">
                                            <div className="dealers-s3-card-place">
                                                <h4 className="dealers-s2-card-city">{d.name}</h4>
                                                <p className="dealers-s3-card-sub">
                                                    {b.state} / {b.city}
                                                </p>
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

                                        <dl className="dealers-s3-fields">
                                            {FIELDS.filter(([, key, always]) => always || d[key]).map(([label, key]) => (
                                                <div key={key} className="dealers-s3-field">
                                                    <dt className="dealers-s3-label">{label}</dt>
                                                    <dd className="dealers-s3-value">{d[key] || "N/A"}</dd>
                                                </div>
                                            ))}
                                        </dl>

                                        <div className="dealers-s3-actions">
                                            <button
                                                type="button"
                                                className="dealers-s3-back"
                                                data-dealer-back="true"
                                                aria-label="Back to dealer finder"
                                            >
                                                Back
                                            </button>
                                            {href && (
                                                <a
                                                    className="quality-button about-s6-button dealers-s3-call"
                                                    href={href}
                                                    aria-label={`Call ${d.name}`}
                                                >
                                                    <svg
                                                        className="dealers-s3-call-icon"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        aria-hidden="true"
                                                    >
                                                        <path
                                                            d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                                                            stroke="#ffffff"
                                                            strokeWidth="1.5"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                    <span>Call dealer</span>
                                                </a>
                                            )}
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </section>
                ))}
            </DealersBackDelegate>
        </section>
    );
}