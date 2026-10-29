import { DEALERS_FLAT } from "../data/dealers";

/**
 * Creates a clean URL-friendly slug from any string.
 * @param {string} str 
 * @returns {string}
 */
export function slugify(str) {
    if (!str) return "";
    return str
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_-]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

// Different spellings of the same city are shown as one city (also applies to dealers added in WordPress)
const CITY_ALIASES = {
    bangalore: "Bengaluru",
    "new delhi": "Delhi",
};

// Region order shown in the finder; any other region name goes after these
const REGION_ORDER = ["South", "North-East-Central", "West"];
const regionRank = (name) => {
    const i = REGION_ORDER.indexOf(name);
    return i === -1 ? REGION_ORDER.length : i;
};

/**
 * Groups flat dealer records into the hierarchical structure required by the UI:
 * {
 *   regions: [
 *     {
 *       name: "South",
 *       slug: "south",
 *       states: [
 *         {
 *           name: "Andhra Pradesh",
 *           slug: "andhra-pradesh",
 *           cities: [
 *             {
 *               name: "Nellore",
 *               slug: "nellore",
 *               dealers: [ { id, name, address, contactPerson, phone, tel, fax } ]
 *             }
 *           ]
 *         }
 *       ]
 *     }
 *   ]
 * }
 * 
 * @param {Array} flatDealers - List of flat dealer records
 * @returns {{ regions: Array }}
 */
export function groupDealers(flatDealers = []) {
    if (!Array.isArray(flatDealers) || flatDealers.length === 0) {
        return { regions: [] };
    }

    const regionMap = new Map();

    flatDealers.forEach((d) => {
        const regionName = (d.region || "Other").trim();
        const stateName = (d.state || "Other").trim();
        const rawCity = (d.city || "Other").trim();
        const cityName = CITY_ALIASES[rawCity.toLowerCase()] || rawCity;

        const regionSlug = slugify(regionName);
        const stateSlug = slugify(stateName);
        const citySlug = slugify(cityName);

        // Region Level
        if (!regionMap.has(regionSlug)) {
            regionMap.set(regionSlug, {
                name: regionName,
                slug: regionSlug,
                stateMap: new Map()
            });
        }
        const regionObj = regionMap.get(regionSlug);

        // State Level
        if (!regionObj.stateMap.has(stateSlug)) {
            regionObj.stateMap.set(stateSlug, {
                name: stateName,
                slug: stateSlug,
                cityMap: new Map()
            });
        }
        const stateObj = regionObj.stateMap.get(stateSlug);

        // City Level
        if (!stateObj.cityMap.has(citySlug)) {
            stateObj.cityMap.set(citySlug, {
                name: cityName,
                slug: citySlug,
                dealers: []
            });
        }
        const cityObj = stateObj.cityMap.get(citySlug);

        // Push dealer record (protecting all fields)
        cityObj.dealers.push({
            id: d.id || `${citySlug}-${cityObj.dealers.length + 1}`,
            name: d.name || "",
            address: d.address || "",
            contactPerson: d.contactPerson || "",
            phone: d.phone || "",
            tel: d.tel || "",
            fax: d.fax || ""
        });
    });

    // Convert Maps to nested arrays and sort alphabetically
    const regions = Array.from(regionMap.values())
        .map((r) => ({
            name: r.name,
            slug: r.slug,
            states: Array.from(r.stateMap.values())
                .map((s) => ({
                    name: s.name,
                    slug: s.slug,
                    cities: Array.from(s.cityMap.values())
                        .map((c) => ({
                            name: c.name,
                            slug: c.slug,
                            dealers: c.dealers
                        }))
                        .sort((a, b) => a.name.localeCompare(b.name))
                }))
                .sort((a, b) => a.name.localeCompare(b.name))
        }))
        .sort((a, b) => regionRank(a.name) - regionRank(b.name) || a.name.localeCompare(b.name));

    return { regions };
}

/**
 * Calculates summary metrics (total cities, states, dealers) across the dataset.
 * @param {{ regions: Array }} data 
 * @returns {{ totalCities: number, totalStates: number, totalDealers: number }}
 */
export function getDealerStats(data) {
    let totalCities = 0;
    let totalStates = 0;
    let totalDealers = 0;

    if (!data?.regions) return { totalCities: 0, totalStates: 0, totalDealers: 0 };

    data.regions.forEach((region) => {
        totalStates += region.states?.length || 0;
        region.states?.forEach((state) => {
            totalCities += state.cities?.length || 0;
            state.cities?.forEach((city) => {
                totalDealers += city.dealers?.length || 0;
            });
        });
    });

    return { totalCities, totalStates, totalDealers };
}

/* ---------- WordPress connection ---------- */

const WP_URL = (process.env.WORDPRESS_API_URL || "").replace(/\/+$/, "");

// WordPress returns names like "A &amp; B"; turn them back into plain text
function decode(str = "") {
    return String(str)
        .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
        .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&amp;/g, "&")
        .trim();
}

// WordPress gives at most 100 items per request, so keep asking for pages
async function fetchAllPages(path) {
    const items = [];
    let page = 1;
    let totalPages = 1;
    do {
        const sep = path.includes("?") ? "&" : "?";
        const res = await fetch(
            `${WP_URL}/wp-json/wp/v2/${path}${sep}per_page=100&page=${page}`,
            { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) }
        );
        if (!res.ok) throw new Error(`WordPress responded with ${res.status}`);
        totalPages = Number(res.headers.get("X-WP-TotalPages")) || 1;
        items.push(...(await res.json()));
        page += 1;
    } while (page <= totalPages);
    return items;
}

// Reads dealers from WordPress and returns them in the same flat shape as the mock data
async function getWordPressDealers() {
    if (!WP_URL) return [];

    const [terms, posts] = await Promise.all([
        fetchAllPages("location?_fields=id,name,parent"),
        fetchAllPages("dealers"),
    ]);

    const termById = new Map(terms.map((t) => [t.id, t]));

    // ["South", "Karnataka", "Bangalore"] for a city term
    const chainOf = (id) => {
        const chain = [];
        let t = termById.get(id);
        while (t) {
            chain.unshift(decode(t.name));
            t = t.parent ? termById.get(t.parent) : null;
        }
        return chain;
    };

    return posts.map((p) => {
        const chains = (p.location || []).map(chainOf);
        // the deepest ticked location (the city) tells us the whole path
        const best = chains.sort((a, b) => b.length - a.length)[0] || [];
        const [region, state, city] = best;
        const a = p.acf || {};

        return {
            id: `wp-${p.id}`,
            name: decode(p.title?.rendered || ""),
            region,
            state,
            city,
            address: a.address || "",
            contactPerson: a.contact_person || "",
            phone: a.phone || "",
            tel: a.tel || "",
            fax: a.fax || "",
        };
    });
}

/**
 * Primary data fetcher for the dealer finder.
 * Dealers from data/dealers.js always show. Dealers added in WordPress are added on top.
 * If WordPress is unreachable, only the data-file dealers are shown.
 *
 * @returns {Promise<{ regions: Array }>}
 */
export async function getDealers() {
    let fromWordPress = [];
    try {
        fromWordPress = await getWordPressDealers();
    } catch (err) {
        console.error("WordPress unavailable, showing data-file dealers only:", err.message);
    }

    try {
        return groupDealers([...DEALERS_FLAT, ...fromWordPress]);
    } catch (err) {
        console.error("Error loading dealer data:", err);
        return { regions: [] };
    }
}