// All Products page content lives here. Components only render it.
// Text is copied word for word from the "TEEPL Website 2026" document.
// Do not retype or "fix" it.
// A column item is a string, a group { heading, items: [...] },
// or a term { term, description }.

export const PRODUCTS_TOTAL = 7; // part 2f makes this live

export const RANGE = {
    tag: "OUR PRODUCTS",
    heading: "Product Range",
    searchLabel: "Search",
    searchPlaceholder: "Search products",
    productLabel: "Product",
    productDefault: "All Products",
    infoHeading: "Product Information",
    buttonLabel: "View Catalog",
};

export const PRODUCTS = [
    {
        id: "inductive-proximity-switches",
        number: "01",
        title: "Inductive Proximity Switches",
        subtitle: "Built for extreme conditions",
        image: "/assets/home/control-gear-1.webp",
        catalogue: "/catalogues/inductive-proximity-switches.pdf",
        paragraphs: [
            "Teknic Euchner’s Inductive Proximity Switches are solid-state, non-contact sensing devices that detect metallic targets without physical touch — eliminating mechanical wear and giving you maintenance-free, bounce-free switching signals even under continuous, high-speed cycling.",
            "Manufactured in Bangalore & Navi Mumbai with technology transfer from EUCHNER, Germany — a company that built the world’s first multiple limit switch back in 1952 — these switches connect directly into both conventional relay systems and modern electronic/PLC control architectures. Every switch is rated to IP67 (DIN 40050), operates reliably from -25°C to +70°C, and comes with built-in short-circuit, reverse-polarity, and transient-voltage protection as standard.",
            "Available across cylindrical (M8, M12, M18, M30), block, and flat-profile rectangular housings, in brass-nickel, anodised aluminium, stainless steel, or plastic construction — so you can match the switch to the environment, not the other way around.",
        ],
        tabs: [
            {
                id: "key-features",
                label: "Key Features",
                columns: [
                    [
                        "Non-contact sensing — zero mechanical wear, no actuator or plunger required",
                        "Sensing distances from 1 mm to 15 mm depending on series, with repeat accuracy as fine as ±0.05 mm",
                        "Switching speeds up to 5 million operations per hour",
                        "Flush and non-flush mounting options for tight or open installations",
                    ],
                    [
                        "AC (90–250V) and DC (10–30V) versions; PNP/NPN, NO/NC/NO+NC output configurations",
                        "Encapsulated oil-resistant cable (2m/5m) or plug-and-socket (M8/M12 connector) termination",
                        "LED status indication for quick visual diagnostics",
                        "Built-in short-circuit, reverse-polarity, and transient-voltage protection",
                    ],
                ],
            },
            {
                id: "applications",
                label: "Applications",
                columns: [
                    [
                        "Position and limit sensing on hydraulic/pneumatic cylinders",
                        "Conveyor and material handling line control",
                        "CNC and machine tool positioning feedback",
                        "Packaging, bottling, and high-speed automated production lines",
                        "Robotic arm and pick-and-place position verification",
                    ],
                    [
                        "Metal object detection and counting on production lines",
                        "Rotating shaft speed and position monitoring",
                        "Machine guarding and safety interlock signaling",
                        "Elevator/lift shaft position sensing",
                    ],
                ],
            },
        ],
    },
    {
        id: "single-limit-switches-ng-series",
        number: "02",
        title: "Single Limit Switch - NG Series",
        subtitle: "Precision, reliability and versatility",
        catalogue: "/catalogues/single-limit-switch-ng-series.pdf",
        image: "/assets/home/control-gear-2.webp",
        // Figma: photo 531 x 354 at left 32 / top 23.5 inside the 595 x 400 box
        imageInset: { top: 23.5, right: 32, bottom: 22.5, left: 32 },
        paragraphs: [
            "Teknic Euchner’s NG Series Limit Switches are built to EN 50041, drawing on EUCHNER’s decades of switch engineering to deliver a genuinely universal construction — one platform, thirteen actuator variants, so you specify the actuation style without changing switch families.",
            "Every switch uses a robust anodised die-cast alloy housing with corrosion-resistant internals, precision-finished to IP67 (IEC 60529 / DIN 40050) for trouble-free operation in dusty, wet, or vibration-heavy environments. Rated for 30 million mechanical switching cycles, with silver-alloy gold-flashed contacts and captive, self-lifting clamping-disc terminals for fast, reliable wiring. CSA/cUL approved, made in India.",
        ],
        tabs: [
            {
                id: "key-features",
                label: "Key Features",
                columns: [
                    [
                        "13 actuator styles on one platform — lever arm, adjustable lever arm, pivot arm, plunger, roller plunger, ball plunger, dome plunger, chisel plunger, side plunger, and angular roller arm",
                        "IP67 protection, -25°C to +80°C operating range",
                        "30 million mechanical switching cycles rated life",
                        "Snap-action (ES 510, 1NO+1NC) or slow-action (SK 3131H, 2NO+2NC) switching elements",
                    ],
                    [
                        "Contact closing time <4 ms, bounce time <3 ms",
                        "Adjustable mounting: 4×90° indexed or infinitely adjustable 360° lever positioning; switching direction adjustable (left/right, left-only, right-only)",
                        "Optional LED status indication (24V DC or 220V AC)",
                        "Compact (NG1) and wide-housing (NG3) body options",
                    ],
                ],
            },
            {
                id: "applications",
                label: "Applications",
                columns: [
                    [
                        "End-of-travel and position limiting on machine tools and conveyors",
                        "Door and guard interlocking on industrial enclosures",
                        "Cylinder and actuator stroke-end detection",
                    ],
                    [
                        "Packaging and material handling equipment control",
                        "Elevator, hoist, and lift position sensing",
                        "Safety and control circuit signaling on production machinery",
                    ],
                ],
            },
        ],
    },
    {
        id: "single-limit-switches-nk-series",
        number: "03",
        title: "Single Limit Switch - NK Series",
        subtitle: "Precision, reliability and versatility",
        catalogue: "/catalogues/single-limit-switch-nk-series.pdf",
        image: "/assets/home/control-gear-3.webp",
        // TODO: send the Figma image Properties for 03 (size, left, top) to set imageInset.
        paragraphs: [
            "Teknic’s NK Series Limit Switches are built to EN 50047, offering a compact, modular design where different actuators mount onto the same basic housing — giving you flexibility to standardize on one switch family across varied machine applications.",
            "Housed in reinforced thermoplastic and rated IP67 (IEC 60529), these switches support four quick-change approach directions and deliver 10 million mechanical operating cycles of service life. Positive-opening NC contacts make them suitable for safety-related applications, and electrical specs conform to IEC 60947-5-1.",
        ],
        tabs: [
            {
                id: "key-features",
                label: "Key Features",
                columns: [
                    [
                        "10 actuator styles on one compact housing — lever arm, adjustable lever arm, roller plunger, dome plunger, roller arm, pivot arm, and spring arm",
                        "IP67 protection, -20°C to +80°C operating range",
                        "10 million mechanical switching cycles rated life",
                        "Choice of 3 contact elements: TS 910 (snap action, 1NO+1NC), TS 920 (slow action, 1NO+1NC), TS 930 (slow action, 2NC) — all positive opening",
                    ],
                    [
                        "Easy, quick-change 4-direction approach adjustment",
                        "Silver-alloy gold-flashed contacts, captive self-lifting clamping-disc terminals",
                        "Compact single-housing (NK1) design throughout",
                    ],
                ],
            },
            {
                id: "applications",
                label: "Applications",
                columns: [
                    [
                        "Safety interlocking on machine guards and access doors (positive-opening NC contacts)",
                        "End-of-travel and position limiting on compact machinery",
                        "Material handling and conveyor control in space-constrained installations",
                    ],
                    [
                        "Packaging line position sensing",
                        "General-purpose machine tool limit detection where a compact footprint matters",
                    ],
                ],
            },
        ],
    },
    {
        id: "precision-single-and-multiple-limit-switches",
        number: "04",
        title: "Precision Single and Multiple Limit Switches",
        subtitle: "Precision and know-how, the basis for your confidence",
        catalogue: "/catalogues/precision-single-multiple-limit-switches.pdf",
        image: "/assets/home/control-gear-4.webp",
        // Estimated from the Figma screenshot (selection box). Send the Properties to confirm.
        imageInset: { top: 21, right: 43, bottom: 23, left: 45 },
        paragraphs: [
            "Developed and perfected over 40 years in close cooperation with the machine tool industry, Teknic Euchner’s Precision Single and Multiple Limit Switches are the control of choice where several precise switching points need to be monitored from a single compact unit — ideal for CNC machines, automated production lines, and industrial positioning systems.",
            "The enclosure is machined from a special aluminium alloy, with the surface converted into a hard aluminium-oxide layer through anodising. Combined with a hardened, polished stainless-steel plunger, this gives exceptional wear and corrosion resistance. Each switch is sealed to IP67 (DIN 40050) using an NBR (nitrile rubber) diaphragm seal rated for a minimum 50 million operations — and because the seal returns via the plunger’s own return spring rather than the switching element, switching-point displacement is eliminated entirely. Multiple switching stations share a single enclosure, a common cable entry, and a single cable gland — cutting wiring complexity, space requirements, and the number of sealing points compared to using separate single switches.",
        ],
        tabs: [
            {
                id: "key-features",
                label: "Key Features",
                columns: [
                    [
                        "Multiple switching points in one compact enclosure — minimum space, single common cable entry",
                        "IP67 sealed, NBR diaphragm seal rated 50 million operations",
                    ],
                    [
                        "Anodised aluminium-oxide enclosure + hardened stainless-steel plunger for high wear/corrosion resistance",
                    ],
                ],
            },
            {
                id: "plunger-options",
                label: "Plunger Options",
                columns: [
                    [
                        "Three plunger designs for different actuation needs:",
                        {
                            heading: "1. Chisel",
                            items: [
                                "Hardened & polished",
                                "Reproducibility up to ±0.002 mm",
                                "Approach speed up to 40 m/min",
                            ],
                        },
                        {
                            heading: "2. Roller",
                            items: [
                                "Hardened roller on plain bearings",
                                "Reproducibility up to ±0.01 mm",
                                "Approach speed up to 120 m/min",
                            ],
                        },
                    ],
                    [
                        {
                            heading: "3. Ball",
                            items: [
                                "Hardened ball",
                                "Multi-directional actuation",
                                "Reproducibility up to ±0.01 mm",
                                "Approach speed up to 40 m/min",
                                "Not for safety applications",
                            ],
                        },
                    ],
                ],
            },
            {
                id: "additional-features",
                label: "Additional Features",
                columns: [
                    [
                        "Telescopic plunger design protects the switching element from damage on overtravel; rigid-plunger safety variants (ES 514) open the safety circuit even if contacts weld",
                        "Easy-access cover for testing, adjustment, and service",
                    ],
                    [
                        "LED status indication available (20–230V AC/DC, luminous output held constant regardless of voltage)",
                        "Compatible trip rail and trip dog accessory system for multi-point actuation",
                    ],
                ],
            },
            {
                id: "applications",
                label: "Applications",
                columns: [
                    [
                        "CNC machine tool axis positioning and sequencing",
                        "Multi-point sequencing on automated production and packaging lines",
                        "Safety circuit monitoring on guarded machinery (ES 514 safety element)",
                    ],
                    [
                        "Industrial equipment requiring several precise, compact switching points on one shaft/cam",
                        "Low-current/low-voltage control circuits (ES 610 gold crosspoint element)",
                    ],
                ],
            },
        ],
    },
    {
        id: "photoelectric-sensors",
        number: "05",
        title: "Photoelectric Sensors",
        subtitle: "Precision light-based sensing for automation",
        image: "/assets/home/control-gear-5.webp",
        catalogue: "/catalogues/photoelectric-sensors.pdf",
        paragraphs: [
            "Teknic Euchner’s Photoelectric Sensors use an emitter-receiver light principle — infrared or red light is emitted, interrupted or reflected by a target, and the resulting change in the light signal is converted into a clean electrical switching output. They’re immune to ambient light interference and offer stock-reduction flexibility, since the standard programmable versions are easily interchangeable with most sensors available on the market.",
            "Available in direct reflection, reflector, polarized-reflector, and thru-beam emitter/receiver configurations, these sensors are built for presence detection, counting, and position control across automation applications, and are compatible with most logic programmers/PLCs.",
        ],
        tabs: [
            {
                id: "sensing-types",
                label: "Sensing Types",
                columns: [
                    [
                        {
                            term: "Direct Reflection (P type)",
                            description:
                                "Emitter and receiver together; senses by detecting light reflected off the object itself. Sensing distance is affected by object colour and surface finish.",
                        },
                        {
                            term: "Reflection with Reflector (R type)",
                            description:
                                "Emitter and receiver together, with one or more reflectors; allows longer sensing distances since emitted rays are almost totally reflected back.",
                        },
                    ],
                    [
                        {
                            term: "Polarized Reflection (AR type)",
                            description:
                                "Similar to R type but uses an antireflex device based on polarized light, giving secure readings even on highly reflective objects, unaffected by random reflections.",
                        },
                        {
                            term: "Thru-Beam Emitter + Receiver (B type)",
                            description:
                                "Separate emitter and receiver face each other; sensing occurs when the beam is interrupted. High reception security with no dispersion — ideal for large distances requiring high reliability.",
                        },
                    ],
                ],
            },
            {
                id: "key-features",
                label: "Key Features",
                columns: [
                    [
                        "Infrared (or red) solid-state light source — unlimited life, easily modulated",
                        "NPN/PNP programmable output with NO+NC function",
                        "Adjustable sensitivity with trimmer",
                        "Yellow LED operation indicator (+ green LED stability indicator on relay-output models)",
                        "Built-in short-circuit protection",
                    ],
                    [
                        "Light immunity >10,000 Lux (incandescent/sunlight interference resistant)",
                        "IP67 protection (6 = dust-tight, 7 = protected against full immersion)",
                        "M18 types accept shutters of various diameters for precision small-object detection",
                        "Cable-exit or M12 plug connector options throughout",
                    ],
                ],
            },
            {
                id: "applications",
                label: "Applications",
                columns: [
                    [
                        "Object presence detection and counting on production lines",
                        "Position control and part verification in automation",
                        "Small-object precision detection (with shutter accessory on M18 types)",
                    ],
                    [
                        "Packaging line detection where high-speed, reliable triggering is needed",
                        "Integration with PLCs and logic programmers for automated sequencing",
                    ],
                ],
            },
        ],
    },
    {
        id: "cable-connectors",
        number: "06",
        title: "Cable Connectors",
        subtitle: "Compact, robust, and engineered for performance",
        image: "/assets/home/control-gear-6.webp",
        // estimated from Figma: cables are about 1.3x larger and run to the left edge
        imageScale: 1.3,
        imageOrigin: "24% 39%",

        paragraphs: [
            "Teknic Euchner’s cable connectors are built to keep your automation running smoothly — reliable industrial connectivity for sensors and actuators, designed to perform in the most demanding environments.",
            "These high-quality initiator cables connect control units to sensors and actuators, available in TPU or PVC jackets with small cross-sections (0.25–0.34 mm²). Built for durability in energy chains with bend radii of 5×d, they’re oil-resistant and tested for millions of cycles — meeting industry standards with versatile end options for varied applications.",
        ],
        tabs: [
            {
                id: "key-features",
                label: "Key Features",
                columns: [
                    [
                        "IP67 protection — reliable operation in harsh industrial environments",
                        "Flexible output configurations — NO, NC, or NO+NC versions",
                        "Output polarity options — PNP/NPN for broad system compatibility",
                        "LED indication for quick status diagnostics at a glance",
                        "Cable length choices — 2m or 5m, with PU and PVC cable options",
                    ],
                    [
                        "Compact, space-saving, robust design",
                        "Clear, simple ordering codes for faster procurement",
                        "Oil-resistant jacket, suitable for energy chain routing (bend radii from 5×d)",
                        "Tested for millions of operating cycles",
                    ],
                ],
            },
            {
                id: "applications",
                label: "Applications",
                columns: [
                    [
                        "Connecting control units to proximity switches, limit switches, and photoelectric sensors",
                        "Wiring in energy chains and cable carriers on moving machine axes",
                    ],
                    [
                        "Sensor/actuator connections in oil, dust, or moisture-exposed environments",
                        "Field-replaceable sensor connections requiring quick plug-and-play wiring",
                    ],
                ],
            },
        ],
    },
    {
        id: "stm-pro",
        number: "07",
        title: "STM Pro: Safety Switch",
        subtitle: "More than safety. Versatile and compact.",
        catalogue: "/catalogues/stm-pro.pdf",
        image: "/assets/home/control-gear-7.webp",
        // estimated from Figma: product is about 1.6x larger
        imageScale: 1.6,
        imageOrigin: "37% 40%",
        paragraphs: [
            "The STM Pro electromechanical safety switch is purpose-built for applications requiring guard-locking functionality within minimal installation space. Its adjustable actuating head offers both vertical and horizontal actuation openings, ensuring flexible mounting across a wide range of guard configurations, while a high locking force of 1,000 N delivers dependable personnel and process protection.",
            "An integrated LED in the housing provides clear, at a glance indication of whether the guard locking solenoid is energized, so operators can verify status without opening the unit. With four contacts across two independent switching elements, the STM Pro delivers complete door monitoring and guard lock status information to the control unit. Wiring is simplified by an enlarged connection space inside the housing, and an included cable gland ensures secure, reliable cable attachment.",
            "Rated IP67 and built for 2 million mechanical operating cycles, the STM Pro is versatile, space efficient, and engineered to set a new standard in compact safety switch design.",
        ],
        tabs: [
            {
                id: "key-features",
                label: "Key Features",
                columns: [
                    [
                        "Guard locking with a high locking force of 1,000 N for reliable personnel and process protection",
                        "Four contacts across two independent switching elements for door monitoring and guard lock monitoring",
                        "Integrated LED status indication showing whether the guard locking solenoid is energized",
                        "Adjustable actuating head with vertical and horizontal actuation openings for mounting flexibility",
                        "Enlarged connection space inside the housing for easier wiring, with an included cable gland",
                    ],
                    [
                        "IP67 protection, reinforced thermoplastic housing",
                        "Suitable for door radii of 200 mm or above",
                        "2 million mechanical operating cycles rated life",
                        "Slow action switching contacts with an optional fixed positioning screw for safety applications",
                    ],
                ],
            },
            {
                id: "applications",
                label: "Applications",
                columns: [
                    [
                        "Guard door interlocking with locking on machine tools and automated cells",
                        "Process protection where a hazardous process must complete before guard access is permitted",
                        "Personnel safety on enclosures, safety fences, and access panels with door radii of 200 mm or above",
                    ],
                    [
                        "Compact installations where limited space rules out larger guard locking switches",
                        "Safety circuits requiring independent door position and lock status feedback to the control unit",
                    ],
                ],
            },
        ],
    },
];