import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ProductsHero from "../../components/products/ProductsHero";
import ProductsCta from "../../components/products/ProductsCta";
import ProductsRange from "../../components/products/ProductsRange";
import ProductsBlock from "../../components/products/ProductsBlock";
import { PRODUCTS, RANGE } from "../../data/products";

export const metadata = {
    title: "Products | Teknic Euchner",
    description:
        "Explore Teknic Euchner industrial control, sensing, and switching products including inductive proximity switches, limit switches, and safety solutions.",
    alternates: {
        canonical: "/products",
    },
};

const normalize = (s) =>
    s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();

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

export default function ProductsPage() {
    const searchItems = PRODUCTS.map((p) => ({
        id: p.id,
        title: p.title,
        text: collectText(p),
    }));

    return (
        <>
            <Navbar page="products" />
            <main>
                {/* Section 1: hero */}
                <ProductsHero />

                {/* Section 2: product range */}
                <ProductsRange items={searchItems}>
                    {PRODUCTS.map((product) => (
                        <ProductsBlock
                            key={product.id}
                            product={product}
                            infoHeading={RANGE.infoHeading}
                            buttonLabel={RANGE.buttonLabel}
                        />
                    ))}
                </ProductsRange>

                {/* Section 3: call to action */}
                <ProductsCta
                    heading="Get In Touch With Our Dealers"
                    text="Find your nearest Teknic Euchner dealer for product information and assistance with your requirements."
                    buttonLabel="Get In Touch With Dealers"
                    href="/dealers"
                />
            </main>
            <Footer />
        </>
    );
}