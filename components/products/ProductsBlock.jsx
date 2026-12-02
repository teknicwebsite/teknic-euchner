import Image from "next/image";
import ProductsPanel from "./ProductsPanel";
import ProductsTabs from "./ProductsTabs";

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

export default function ProductsBlock({ product, infoHeading, buttonLabel }) {
    const tabs = product.tabs || [];
    const inset = product.imageInset;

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
                <ProductsTabs
                    productId={product.id}
                    tabs={tabs.map((t, i) => (i === 0 ? { id: t.id, label: t.label } : t))}
                >
                    <ProductsPanel productId={product.id} tab={tabs[0]} />
                </ProductsTabs>
            )}
        </article>
    );
}
