// All Products page content lives here. Components only render it.
// Text is copied from Figma. Do not retype or "fix" it.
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
        subtitle: "Built for Extreme Conditions",
        image: "/assets/home/control-gear-1.png",
        paragraphs: [
            "Teknic Euchner’s Inductive Proximity Switches are solid-state, non-contact sensing devices that detect metallic targets without physical touch, eliminating mechanical wear and providing maintenance-free, bounce-free switching signals even under continuous, high-speed cycling.",
            "Manufactured in Bangalore and Navi Mumbai with technology transfer from EUCHNER Germany, these switches connect directly into conventional relay systems as well as modern electronic and PLC control architectures.",
            "Every switch is rated to IP67 according to DIN 40050, operates reliably from -25°C to +70°C and comes with built-in short-circuit, reverse-polarity and transient-voltage protection as standard.",
            "Available across cylindrical M8, M12, M18 and M30, block and flat-profile rectangular housings, the range is offered in brass-nickel, anodised aluminium, stainless steel or plastic construction to suit different industrial environments.",
        ],
        tabs: [
            {
                id: "key-features",
                label: "Key Features",
                columns: [
                    [
                        "Non-contact sensing with zero mechanical wear",
                        "Sensing distances from 1 mm to 15 mm depending on series",
                        "Repeat accuracy as fine as ±0.05 mm",
                        "Switching speeds up to 5 million operations per hour",
                        "Flush and non-flush mounting options",
                        "AC 90–250V and DC 10–30V versions",
                        "PNP/NPN, NO/NC/NO+NC output configurations",
                    ],
                    [
                        "Encapsulated oil-resistant cable in 2 m / 5 m options",
                        "M8/M12 plug-and-socket connector options",
                        "LED status indication",
                        "Built-in short-circuit protection",
                        "Reverse-polarity protection",
                        "Transient-voltage protection",
                    ],
                ],
            },
            {
                id: "applications",
                label: "Applications",
                columns: [
                    [
                        "Position and limit sensing on hydraulic and pneumatic cylinders",
                        "Conveyor and material-handling line control",
                        "CNC and machine-tool positioning feedback",
                        "Packaging, bottling and high-speed automated production lines",
                        "Robotic arm and pick-and-place position verification",
                    ],
                    [
                        "Metal-object detection and counting",
                        "Machine guarding and safety-interlock signalling",
                        "Elevator and lift-shaft position sensing",
                    ],
                ],
            },
        ],
    },
    {
        id: "single-limit-switches-ng-series",
        number: "02",
        title: "Single Limit Switches — NG Series",
        subtitle: "Precision, Reliability and Versatility",
        image: "/assets/home/control-gear-2.png",
        // Figma: photo 531 x 354 at left 32 / top 23.5 inside the 595 x 400 box
        imageInset: { top: 23.5, right: 32, bottom: 22.5, left: 32 },
        paragraphs: [
            "Teknic Euchner’s NG Series Limit Switches are built to EN 50041, drawing on EUCHNER’s decades of switch engineering to provide a universal construction.",
            "One platform supports thirteen actuator variants, allowing the actuation style to be selected without changing switch families.",
            "Every switch uses a robust anodised die-cast alloy housing with corrosion-resistant internals and precision finishing to IP67 according to IEC 60529 / DIN 40050.",
            "Designed for dusty, wet and vibration-heavy environments, the switches are rated for 30 million mechanical switching cycles and use silver-alloy gold-flashed contacts with captive, self-lifting clamping-disc terminals for reliable wiring.",
            "CSA/cUL approved and made in India.",
        ],
        tabs: [
            {
                id: "key-features",
                label: "Key Features",
                columns: [
                    [
                        "13 actuator styles on one platform",
                        "Lever arm",
                        "Adjustable lever arm",
                        "Pivot arm",
                        "Plunger",
                        "Roller plunger",
                        "Ball plunger",
                        "Dome plunger",
                    ],
                    [
                        "Chisel plunger",
                        "Side plunger",
                        "Angular roller arm",
                        "IP67 protection",
                        "-25°C to +80°C operating range",
                        "30 million mechanical switching cycles",
                        "ES 510 snap-action switching element — 1NO + 1NC",
                        "SK 3131H slow-action switching element — 2NO + 2NC",
                    ],
                    [
                        "Contact closing time below 4 ms",
                        "Bounce time below 3 ms",
                        "4×90° indexed or infinitely adjustable 360° lever positioning",
                        "Adjustable left/right switching direction",
                        "Optional LED indication in 24V DC or 220V AC",
                        "NG1 compact and NG3 wide-housing body options",
                    ],
                ],
            },
            {
                id: "applications",
                label: "Applications",
                columns: [
                    [
                        "End-of-travel and position limiting on machine tools",
                        "Conveyor applications",
                        "Door and guard interlocking",
                        "Cylinder and actuator stroke-end detection",
                    ],
                    [
                        "Packaging equipment",
                        "Material-handling equipment",
                        "Elevator, hoist and lift position sensing",
                        "Safety and control circuit signalling",
                    ],
                ],
            },
        ],
    },
    {
        id: "single-limit-switches-nk-series",
        number: "03",
        title: "Single Limit Switches — NK Series",
        subtitle: "Precision, Reliability and Versatility",
        image: "/assets/home/control-gear-3.png",
        // TODO: send the Figma image Properties for 03 (size, left, top) to set imageInset.
        paragraphs: [
            "Teknic’s NK Series Limit Switches are built to EN 50047 and offer a compact, modular design where different actuators can be mounted on the same basic housing.",
            "This provides the flexibility to standardise on one switch family across varied machine applications.",
            "Housed in reinforced thermoplastic and rated to IP67 according to IEC 60529, these switches support four quick-change approach directions and provide 10 million mechanical operating cycles of service life.",
            "Positive-opening NC contacts make them suitable for safety-related applications, while electrical specifications conform to IEC 60947-5-1.",
        ],
        tabs: [
            {
                id: "key-features",
                label: "Key Features",
                columns: [
                    [
                        "10 actuator styles on one compact housing",
                        "Lever arm",
                        "Adjustable lever arm",
                        "Roller plunger",
                        "Dome plunger",
                        "Roller arm",
                        "Pivot arm",
                        "Spring arm",
                    ],
                    [
                        "IP67 protection",
                        "-20°C to +80°C operating range",
                        "10 million mechanical switching cycles",
                        "TS 910 — snap action, 1NO + 1NC",
                        "TS 920 — slow action, 1NO + 1NC",
                        "TS 930 — slow action, 2NC",
                        "Positive-opening contacts",
                        "Quick four-direction approach adjustment",
                    ],
                    [
                        "Silver-alloy gold-flashed contacts",
                        "Captive self-lifting clamping-disc terminals",
                        "Compact NK1 single-housing design",
                    ],
                ],
            },
            {
                id: "applications",
                label: "Applications",
                columns: [
                    [
                        "Safety interlocking on machine guards and access doors",
                        "End-of-travel and position limiting",
                        "Material-handling and conveyor control",
                    ],
                    [
                        "Space-constrained industrial installations",
                        "Packaging-line position sensing",
                        "General-purpose machine-tool limit detection",
                    ],
                ],
            },
        ],
    },
    {
        id: "precision-single-and-multiple-limit-switches",
        number: "04",
        title: "Precision Single and Multiple Limit Switches",
        subtitle: "Precision and Know-How — The Basis for Your Confidence",
        image: "/assets/home/control-gear-4.png",
        // Estimated from the Figma screenshot (selection box). Send the Properties to confirm.
        imageInset: { top: 21, right: 43, bottom: 23, left: 45 },
        paragraphs: [
            "Developed and perfected over 40 years in close cooperation with the machine-tool industry, Teknic Euchner’s Precision Single and Multiple Limit Switches are designed for applications where several precise switching points need to be monitored from a single compact unit.",
            // Figma typo kept as designed: no space after "systems."
            "They are suited to CNC machines, automated production lines and industrial positioning systems.The enclosure is machined from a special aluminium alloy, with the surface converted into a hard aluminium-oxide layer through anodising.",
            "Combined with a hardened, polished stainless-steel plunger, this provides high wear and corrosion resistance.",
            "Each switch is sealed to IP67 according to DIN 40050 using an NBR diaphragm seal rated for a minimum of 50 million operations.",
            "Multiple switching stations share a single enclosure, common cable entry and cable gland, reducing wiring complexity, space requirements and the number of sealing points compared with separate single switches.",
        ],
        tabs: [
            {
                id: "key-features",
                label: "Key Features",
                columns: [
                    [
                        "Multiple switching points in one compact enclosure",
                        "Single common cable entry",
                        "IP67 sealing",
                    ],
                    [
                        "NBR diaphragm seal rated for 50 million operations",
                        "Anodised aluminium-oxide enclosure",
                        "Hardened stainless-steel plungers",
                    ],
                ],
            },
            {
                id: "plunger-options",
                label: "Plunger Options",
                columns: [
                    [
                        {
                            heading: "1. Chisel",
                            items: [
                                "Hardened and polished",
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
                                "Not suitable for safety applications",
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
                        "Telescopic plunger protects the switching element against overtravel",
                        "ES 514 rigid-plunger safety variants",
                        "Easy-access cover for testing, adjustment and service",
                    ],
                    [
                        "LED indication available from 20–230V AC/DC",
                        "Compatible trip-rail and trip-dog accessory system",
                    ],
                ],
            },
            {
                id: "applications",
                label: "Applications",
                columns: [
                    [
                        "CNC machine-tool axis positioning and sequencing",
                        "Multi-point sequencing on automated production lines",
                        "Packaging-line sequencing",
                        "Safety-circuit monitoring on guarded machinery",
                    ],
                    [
                        "Industrial equipment requiring several precise switching points",
                        "Shaft and cam applications",
                        "Low-current and low-voltage control circuits using ES 610 gold crosspoint elements",
                    ],
                ],
            },
        ],
    },
    {
        id: "photoelectric-sensors",
        number: "05",
        title: "Photoelectric Sensors",
        subtitle: "Precision Light-Based Sensing for Automation",
        image: "/assets/home/control-gear-5.png",
        paragraphs: [
            "Teknic Euchner’s Photoelectric Sensors use an emitter-receiver light principle.",
            "Infrared or red light is emitted, interrupted or reflected by a target, and the resulting change in the light signal is converted into a clean electrical switching output.",
            // Figma typo kept as designed: "Combined wThe ... market.ith a hardened ..."
            "Combined wThe sensors offer immunity to ambient light interference and provide stock-reduction flexibility because standard programmable versions can be easily interchanged with many sensors available on the market.ith a hardened, polished stainless-steel plunger, this provides high wear and corrosion resistance.",
            "They are available in direct reflection, reflector, polarised-reflector and thru-beam emitter/receiver configurations and are designed for presence detection, counting and position control across automation applications.",
        ],
        tabs: [
            {
                id: "sensing-types",
                label: "Sensing Types",
                columns: [
                    [
                        {
                            term: "Direct Reflection - P Type",
                            description:
                                "The emitter and receiver are housed together and detect light reflected from the object itself. Sensing distance depends on object colour and surface finish.",
                        },
                        {
                            term: "Reflection with Reflector - R Type",
                            description:
                                "The emitter and receiver are housed together and operate with one or more reflectors, enabling longer sensing distances.",
                        },
                    ],
                    [
                        {
                            term: "Polarised Reflection - AR Type",
                            description:
                                "Uses polarised light for secure detection even on highly reflective objects, helping prevent false readings caused by random reflections.",
                        },
                        {
                            term: "Thru-Beam Emitter + Receiver - B Type",
                            description:
                                "Separate emitter and receiver units face one another and sensing occurs when the beam is interrupted. This configuration provides high reception security over larger distances.",
                        },
                    ],
                ],
            },
            {
                id: "key-features",
                label: "Key Features",
                columns: [
                    [
                        "Infrared or red solid-state light source",
                        "NPN/PNP programmable output",
                        "NO + NC function",
                        "Adjustable sensitivity",
                        "Yellow LED operating indicator",
                        "Green LED stability indicator on relay-output models",
                    ],
                    [
                        "Built-in short-circuit protection",
                        "Light immunity above 10,000 Lux",
                        "IP67 protection",
                        "M18 shutter options for precision small-object detection",
                        "Cable-exit or M12 connector options",
                    ],
                ],
            },
            {
                id: "applications",
                label: "Applications",
                columns: [
                    [
                        "Object presence detection",
                        "Production-line counting",
                        "Position control",
                        "Part verification",
                    ],
                    [
                        "Precision small-object detection",
                        "Packaging-line sensing",
                        "High-speed automated triggering",
                        "PLC and logic-programmer integration",
                    ],
                ],
            },
        ],
    },
    {
        id: "cable-connectors",
        number: "06",
        title: "Cable Connectors",
        subtitle: "Compact, Robust and Engineered for Performance",
        image: "/assets/home/control-gear-6.png",
        // estimated from Figma: cables are about 1.3x larger and run to the left edge
        imageScale: 1.3,
        imageOrigin: "24% 39%",

        paragraphs: [
            "Teknic Euchner’s cable connectors are designed to provide reliable industrial connectivity between control units, sensors and actuators in demanding environments.",
            "These high-quality initiator cables are available in TPU or PVC jackets with small cross-sections from 0.25 mm² to 0.34 mm².",
            "Designed for use in energy chains with bend radii from 5×d, they are oil-resistant and tested for millions of cycles, while offering versatile cable-end options for different industrial applications.",
        ],
        tabs: [
            {
                id: "key-features",
                label: "Key Features",
                columns: [
                    [
                        "IP67 protection",
                        "Flexible NO, NC or NO+NC output configurations",
                        "PNP/NPN polarity options",
                        "LED indication",
                        "2 m and 5 m cable options",
                        "PU and PVC variants",
                    ],
                    [
                        "Compact, space-saving construction",
                        "Clear ordering codes",
                        "Oil-resistant jacket",
                        "Suitable for energy-chain routing from 5×d bend radius",
                        "Tested for millions of operating cycles",
                    ],
                ],
            },
            {
                id: "applications",
                label: "Applications",
                columns: [
                    [
                        "Connecting control units to proximity switches",
                        "Connecting limit switches",
                        "Connecting photoelectric sensors",
                        "Wiring in energy chains and cable carriers",
                        "Packaging equipment",
                    ],
                    [
                        "Material-handling equipment",
                        "Elevator, hoist and lift position sensing",
                        "Moving machine axes",
                        // TODO: this line is cut off in the screenshot after "environ". Confirm the ending in Figma.
                        "Sensor and actuator connections in oil, dust or moisture-exposed environments",
                        "Field-replaceable plug-and-play sensor connections",
                    ],
                ],
            },
        ],
    },
    {
        id: "stm-pro",
        number: "07",
        title: "STM Pro",
        subtitle: "Compact Safety with Guard Locking",
        image: "/assets/home/control-gear-7.png",
        // estimated from Figma: product is about 1.6x larger
        imageScale: 1.6,
        imageOrigin: "37% 40%",
        paragraphs: [
            "The compact design of the STM Pro electromechanical safety switch makes it ideal for applications requiring guard-locking functionality with minimal installation space.",
            "Its adjustable actuating head offers both vertical and horizontal actuation openings, providing flexible mounting options.",
            "An integrated LED in the housing provides a clear indication of whether the guard-locking solenoid is energised.",
            "With four contacts, the STM Pro delivers the necessary information to the control unit. Wiring is simplified by the enlarged connection space, and a cable gland is included for secure cable attachment.",
            "Versatile and efficient, the STM Pro sets a new standard in compact safety solutions.",
        ],
        // no tabs: this product has no lists
    },
];