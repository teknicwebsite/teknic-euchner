/**
 * TEMPORARY dealer data: every dealer uses the same placeholder details.
 * Replace PLACEHOLDER with real records (or the WordPress API) later.
 * Structure: [region, state, [cities]]
 */

const PLACEHOLDER = {
    name: "Simhapuri Technologies",
    address:
        "No.25/2/813, First Floor, Savithri Nagar, 8th Cross Rd,Vedayapalem, Nellore-524004",
    contactPerson: "Mr. Mahesh",
    phone: "9322251679",
    tel: "022-22085553/22095882",
    fax: "022-22085554",
    email: "",
    website: "",
    mapUrl: "",
};

const DEALERS_PER_CITY = 2;

const LOCATIONS = [
    ["South", "Andhra Pradesh", ["Nellore", "Vijayawada"]],
    ["South", "Karnataka", ["Bangalore", "Mysuru"]],
    ["South", "Tamil Nadu", ["Chennai", "Coimbatore", "Hosur"]],
    ["South", "Telangana", ["Secunderabad"]],

    ["West", "Gujarat", ["Ahmedabad", "Gandhidham", "Rajkot", "Surendranagar", "Vadodara"]],
    ["West", "Maharashtra", ["Kolhapur", "Mumbai", "Nagpur", "Nashik", "Navi Mumbai", "Pune", "Sangli", "Vasai East"]],

    ["Central", "Madhya Pradesh", ["Indore"]],

    ["North", "Chandigarh", ["Chandigarh"]],
    ["North", "Delhi", ["New Delhi"]],
    ["North", "Haryana", ["Faridabad", "Gurgaon", "Haryana", "Hisar", "Rewari"]],
    ["North", "Punjab", ["Ludhiana", "Punjab"]],
    ["North", "Rajasthan", ["Jaipur", "Neemrana"]],
    ["North", "Uttarakhand", ["Rudrapur"]],

    ["East", "Jharkhand", ["Jamshedpur", "Ranchi"]],
    ["East", "West Bengal", ["Kolkata"]],
];

const idPart = (s) => s.toLowerCase().replace(/\s+/g, "-");

export const MOCK_DEALERS_FLAT = LOCATIONS.flatMap(([region, state, cities]) =>
    cities.flatMap((city) =>
        Array.from({ length: DEALERS_PER_CITY }, (_, i) => ({
            id: `${idPart(city)}-${i + 1}`,
            region,
            state,
            city,
            ...PLACEHOLDER,
        }))
    )
);