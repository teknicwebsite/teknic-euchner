import Link from "next/link";

export default function ProductsCta({ heading, text, buttonLabel, href }) {
    return (
        <section
            className="products-s3-section"
            aria-labelledby="products-s3-heading"
        >
            <div className="products-s3-stack">
                <h2 id="products-s3-heading" className="products-s3-heading">
                    {heading}
                </h2>

                <div className="products-s3-lower">
                    <div className="products-s3-body">
                        <div className="red-line" aria-hidden="true" />
                        <p className="products-s3-text">{text}</p>
                    </div>

                    <Link href={href} className="products-s3-button">
                        {buttonLabel}
                    </Link>
                </div>
            </div>
        </section>
    );
}