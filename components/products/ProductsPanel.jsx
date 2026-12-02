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

export default function ProductsPanel({ productId, tab }) {
    return (
        <div
            id={`${productId}-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`${productId}-tab-${tab.id}`}
            className="products-s2-panel"
        >
            {tab.columns.map((col, ci) => {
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
    );
}
