import Image from "next/image";

export default function PageHeroBg() {
    return (
        <Image
            src="/assets/about/about-hero-bg.webp"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="about-s1-bg"
            aria-hidden="true"
        />
    );
}
