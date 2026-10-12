import { MOCK_DEALERS_FLAT } from "../data/dealers-mock";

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
 *               dealers: [ { id, name, address, contactPerson, phone, tel, fax, email, website, mapUrl } ]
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
        const cityName = (d.city || "Other").trim();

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
            fax: d.fax || "",
            email: d.email || "",
            website: d.website || "",
            mapUrl: d.mapUrl || ""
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
                            dealers: c.dealers.sort((a, b) => a.name.localeCompare(b.name))
                        }))
                        .sort((a, b) => a.name.localeCompare(b.name))
                }))
                .sort((a, b) => a.name.localeCompare(b.name))
        }))
        .sort((a, b) => a.name.localeCompare(b.name));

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

/**
 * Primary data fetcher for the dealer finder.
 * In Part A, retrieves and groups local mock data.
 * In Part B, this will connect to the headless WordPress ACF endpoint.
 *
 * @returns {Promise<{ regions: Array }>}
 */
export async function getDealers() {
    try {
        // Mock data access (isolated here; ready for WordPress API in Part B)
        return groupDealers(MOCK_DEALERS_FLAT);
    } catch (err) {
        console.error("Error loading dealer data:", err);
        return { regions: [] };
    }
}
