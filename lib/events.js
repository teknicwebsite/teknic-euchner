// Reads the Event Photos from WordPress and sorts them by category.
// If WordPress is off, or the address is not set, it returns empty lists
// and the page keeps showing the photos that are already in the code.

const WP_URL = (process.env.WORDPRESS_API_URL || "").replace(/\/+$/, "");

// WordPress category name -> key used by the page
const CATEGORY_KEYS = {
    "our events": "ourEvents",
    "labour day": "labourDay",
    "company events": "companyEvents",
    "special occasions": "specialOccasions",
    "industry events": "industryEvents",
};

function emptyGroups() {
    return {
        ourEvents: [],
        labourDay: [],
        companyEvents: [],
        specialOccasions: [],
        industryEvents: [],
    };
}

// WordPress sends titles with codes like &#8217; - turn them back into text
function decodeHtml(text = "") {
    return text
        .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#039;/g, "'")
        .replace(/&amp;/g, "&");
}

// Pick the first size that exists, so we do not load a huge file
function pickUrl(media, sizeNames) {
    const sizes = media?.media_details?.sizes || {};
    for (const name of sizeNames) {
        if (sizes[name]?.source_url) return sizes[name].source_url;
    }
    return media?.source_url || "";
}

export async function getEventPhotos() {
    const groups = emptyGroups();
    if (!WP_URL) return groups;

    try {
        const res = await fetch(
            `${WP_URL}/wp-json/wp/v2/events-photos?_embed&per_page=100&orderby=date&order=desc`,
            { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) }
        );
        if (!res.ok) return groups;

        const posts = await res.json();
        if (!Array.isArray(posts)) return groups;

        for (const post of posts) {
            const media = post?._embedded?.["wp:featuredmedia"]?.[0];
            const image = pickUrl(media, ["1536x1536", "2048x2048", "full"]);
            if (!image) continue; // a photo without a picture is skipped

            const thumb = pickUrl(media, ["large", "medium_large", "full"]);
            const alt = decodeHtml(post?.title?.rendered || "");

            const terms = (post?._embedded?.["wp:term"] || [])
                .flat()
                .filter((t) => t?.taxonomy === "event-category");

            const item = { thumb, image, alt };

            for (const term of terms) {
                const key = CATEGORY_KEYS[(term.name || "").trim().toLowerCase()];
                if (key) groups[key].push(item);
            }
        }
    } catch (err) {
        // WordPress is off or unreachable: keep the existing photos
        return emptyGroups();
    }

    return groups;
}