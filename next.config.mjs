/** @type {import('next').NextConfig} */
const nextConfig = {
    devIndicators: false,
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "cms.teknic-euchner.co.in",
                port: "",
                pathname: "/wp-content/uploads/**",
                search: "",
            },
        ],
    },
    async redirects() {
        return [
            {
                source: "/wp-content/uploads/2021/05/Teknic-Euchner-Proximity-Switches-.pdf",
                destination: "/catalogues/inductive-proximity-switches.pdf",
                permanent: true,
            },
            {
                source: "/wp-content/uploads/2025/01/Teknic-Euchner-Proximity-Switches-.pdf",
                destination: "/catalogues/inductive-proximity-switches.pdf",
                permanent: true,
            },
            {
                source: "/wp-content/uploads/2021/05/Teknic-Euchner-Single-Limit-Switches-.pdf",
                destination: "/catalogues/single-limit-switch-ng-series.pdf",
                permanent: true,
            },
            {
                source: "/wp-content/uploads/2025/01/Catalogue-NG-Switches.pdf",
                destination: "/catalogues/single-limit-switch-ng-series.pdf",
                permanent: true,
            },
            {
                source: "/wp-content/uploads/2021/05/NK_Limit-Switch-Catalogue-1.pdf",
                destination: "/catalogues/single-limit-switch-nk-series.pdf",
                permanent: true,
            },
            {
                source: "/wp-content/uploads/2025/01/NK_Limit-Switch-Catalogue_2025.pdf",
                destination: "/catalogues/single-limit-switch-nk-series.pdf",
                permanent: true,
            },
            {
                source: "/wp-content/uploads/2021/05/Teknic-Euchner-Multiple-Limit-Switches-1.pdf",
                destination: "/catalogues/precision-single-multiple-limit-switches.pdf",
                permanent: true,
            },
            {
                source: "/wp-content/uploads/2025/01/Catalogue-Multiple-Limit-Switch.pdf",
                destination: "/catalogues/precision-single-multiple-limit-switches.pdf",
                permanent: true,
            },
            {
                source: "/wp-content/uploads/2021/05/Teknic-Euchner-Photosensors-.pdf",
                destination: "/catalogues/photoelectric-sensors.pdf",
                permanent: true,
            },
            {
                source: "/wp-content/uploads/2025/01/Teknic-Euchner-Photosensors-.pdf",
                destination: "/catalogues/photoelectric-sensors.pdf",
                permanent: true,
            },
            {
                source: "/wp-content/uploads/2025/01/STM-Pro-Teknic-Euchner-1.pdf",
                destination: "/catalogues/stm-pro.pdf",
                permanent: true,
            },
            {
                source: "/wp-content/uploads/2025/01/STM-Pro-Teknic-Euchner.pdf",
                destination: "/catalogues/stm-pro.pdf",
                permanent: true,
            },
            {
                source: "/wp-content/uploads/2025/01/teepl-2025-selection-guide-website.pdf",
                destination: "/products",
                permanent: true,
            },
            {
                source: "/home",
                destination: "/",
                permanent: true,
            },
            {
                source: "/about",
                destination: "/overview",
                permanent: true,
            },
        ];
    },
};

export default nextConfig;