import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ProductsHero from "../../components/products/ProductsHero";
import ProductsCta from "../../components/products/ProductsCta";
import ProductsRange from "../../components/products/ProductsRange";

export const metadata = {
    title: "Products | Teknic Euchner",
};

export default function ProductsPage() {
    return (
        <>
            <Navbar page="products" />
            <main>
                {/* Section 1: hero */}
                <ProductsHero />

                {/* Section 2: product range */}
                <ProductsRange />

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