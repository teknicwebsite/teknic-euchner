function DesignedArc({ id }) {
    return (
        <svg
            width="112"
            height="178"
            viewBox="0 0 112 178"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <defs>
                <linearGradient
                    id={id}
                    gradientUnits="userSpaceOnUse"
                    x1="0"
                    y1="0"
                    x2="112"
                    y2="178"
                >
                    <stop offset="0" stopColor="#0F0F0F" />
                    <stop offset="0.5" stopColor="#7A7A7A" />
                    <stop offset="1" stopColor="#0F0F0F" />
                </linearGradient>
            </defs>
            <path
                d="M0.5 0 V66 A111.5 111.5 0 0 0 112 177.5"
                stroke={`url(#${id})`}
                strokeWidth="1"
            />
        </svg>
    );
}

const rows = [
    { number: "01", title: "Machine Tools", desc: "Precision sensing and positioning for machine-tool applications." },
    { number: "02", title: "Industrial Automation", desc: "Reliable detection and switching for automated processes." },
    { number: "03", title: "Manufacturing Equipment", desc: "Components designed for demanding production environments." },
    { number: "04", title: "Material Handling", desc: "Sensing and switching solutions for movement, positioning and control." },
    { number: "05", title: "Safety Applications", desc: "Products designed to support machine safety and reliable control." },
    { number: "06", title: "Custom Industrial Applications", desc: "Solutions selected around the specific requirements of your equipment." },
];

export default function DesignedSection() {
    return (
        <section id="designed" className="designed-machines">
            <span className="designed-arc" aria-hidden="true">
                <DesignedArc id="designed-arc-a" />
            </span>

            <div className="designed-row-top">
                <h2 className="designed-heading">
                    Designed for Machines.<br />
                    Trusted Across Industries.
                </h2>

                <div className="designed-caption">
                    <div className="red-line"></div>
                    <p>
                        Our products support the machines and systems that keep
                        modern manufacturing moving.
                    </p>
                </div>
            </div>

            <div className="designed-rows">
                {rows.map((row) => (
                    <div className="designed-row" key={row.number}>
                        <span className="designed-number">{row.number}</span>
                        <h3 className="designed-title">{row.title}</h3>
                        <p className="designed-desc">{row.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}