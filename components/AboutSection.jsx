import Link from "next/link";

function ArcShape({ id }) {
    return (
        <svg
            width="300"
            height="100"
            viewBox="0 0 300 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <defs>
                <linearGradient
                    id={id}
                    gradientUnits="userSpaceOnUse"
                    x1="50"
                    y1="-50"
                    x2="250"
                    y2="150"
                >
                    <stop offset="0" stopColor="#0F0F0F" />
                    <stop offset="0.5" stopColor="#7A7A7A" />
                    <stop offset="1" stopColor="#0F0F0F" />
                </linearGradient>
            </defs>
            <path
                d="M0.5 0 A99.5 99.5 0 0 0 100 99.5 H300"
                stroke={`url(#${id})`}
                strokeWidth="1"
            />
        </svg>
    );
}

export default function AboutSection() {
    return (
        <section className="about2" id="about" aria-labelledby="about2-heading">
            <span className="about2__arc about2__arc--tr" aria-hidden="true">
                <ArcShape id="about2-arc-a" />
            </span>
            <span className="about2__arc about2__arc--bl" aria-hidden="true">
                <ArcShape id="about2-arc-b" />
            </span>

            <div className="about2__inner">
                <div className="about2__left">
                    <h2 className="about2__heading" id="about2-heading">
                        <span>Engineering You Can Rely On.</span>
                        <span>Experience You Can Trust.</span>
                    </h2>
                    <Link href="/about" className="about2__btn">
                        Discover Teknic Euchner
                    </Link>
                </div>

                <div className="about2__right">
                    <span className="about2__line" aria-hidden="true" />
                    <div className="about2__text">
                        <p>
                            Since 1989, <span className="about2__hl">Teknic Euchner</span> has
                            been building its expertise around one simple principle:{" "}
                            <span className="about2__hl">
                                industrial components should perform reliably, every time they
                                are called upon.
                            </span>
                        </p>
                        <p>
                            With the engineering know-how of Euchner Germany and decades of
                            manufacturing experience in India, we develop control gear and
                            sensing solutions for demanding industrial applications.
                        </p>
                        <p>
                            From machine positioning and object detection to switching and
                            safety-related applications, our products are built to deliver
                            consistent performance where it matters most.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}