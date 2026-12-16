const BASE_URL = "https://www.teknic-euchner.co.in";

export default function sitemap() {
    return [
        {
            url: BASE_URL,
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: `${BASE_URL}/overview`,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/products`,
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/quality-policy`,
            changeFrequency: "yearly",
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/dealers`,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/events`,
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/contact`,
            changeFrequency: "yearly",
            priority: 0.8,
        },
    ];
}
