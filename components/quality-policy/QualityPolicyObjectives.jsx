import Image from "next/image";
import { QPOLICY_S3 } from "../../data/quality-policy";

/* People + sparkle icon: same paths as the Home "1989" Decades icon,
   all strokes white, viewBox cropped to the artwork so it fills 40 x 40 */
function PeopleIcon() {
    return (
        <svg
            className="qpolicy-s3-icon"
            viewBox="5 5 50 50"
            width="40"
            height="40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <g stroke="#FFFFFF" strokeWidth="3.125" strokeLinecap="round" strokeLinejoin="round">
                <path d="M30 7.8125V12.5M30 12.5V17.1875M30 12.5H26.25M30 12.5H33.75M37.5 12.5L34.2467 11.4156C32.7537 10.9179 31.582 9.74633 31.0845 8.2533L30 5L28.9155 8.2533C28.418 9.74633 27.2463 10.9179 25.7533 11.4156L22.5 12.5L25.7533 13.5844C27.2463 14.0821 28.418 15.2537 28.9155 16.7467L30 20L31.0845 16.7467C31.582 15.2537 32.7537 14.0821 34.2467 13.5844L37.5 12.5Z" />
                <path d="M48.75 35C52.2018 35 55 32.2018 55 28.75C55 25.2982 52.2018 22.5 48.75 22.5C45.2982 22.5 42.5 25.2982 42.5 28.75C42.5 32.2018 45.2982 35 48.75 35Z" />
                <path d="M55 55V48.2825C55 44.0515 55 41.9358 54.171 40.3223C53.455 38.929 52.321 37.795 50.9277 37.079C49.314 36.25 47.1985 36.25 42.9675 36.25C41.864 36.25 41.3122 36.25 40.7872 36.1357C40.3297 36.0362 39.8887 35.8732 39.4767 35.651C39.0037 35.396 38.5847 35.037 37.747 34.3187L32.0187 29.409C31.5227 28.9838 30.8908 28.75 30.2375 28.75C28.7255 28.75 27.5 29.9755 27.5 31.4875V31.7838C27.5 32.2548 27.6065 32.72 27.831 33.134C29.1995 35.658 31.8825 39.5508 35.4872 42.8455C37.9295 45.0778 39.1505 46.1938 39.5753 47.1575C40 48.121 40 49.3847 40 51.912V55" />
                <path d="M5 54.9965V48.2793C5 44.048 5 41.9325 5.8291 40.3188C6.54498 38.9258 7.6791 37.7915 9.0723 37.0758C10.6859 36.2465 12.8014 36.2465 17.0326 36.2465C18.136 36.2465 18.6878 36.2465 19.2129 36.1325C19.6702 36.033 20.1113 35.8697 20.5233 35.6475C20.7594 35.5202 20.9821 35.367 21.25 35.1562M20 54.9965V51.9085C20 49.3812 20 48.1175 20.4247 47.154C20.8494 46.1905 22.0706 45.0743 24.5128 42.842C24.6771 42.6918 24.8395 42.5402 25 42.3877" />
                <path d="M5 28.75C5 32.2017 7.79822 35 11.25 35C14.7018 35 17.5 32.2017 17.5 28.75C17.5 25.2983 14.7018 22.5 11.25 22.5C7.79822 22.5 5 25.2983 5 28.75Z" />
            </g>
        </svg>
    );
}

export default function QualityPolicyObjectives() {
    const { tag, heading, image, cards } = QPOLICY_S3;

    return (
        <section className="qpolicy-s3-section">
            <Image
                className="qpolicy-s3-bg"
                src={image}
                alt=""
                width={735}
                height={490}
                sizes="(max-width: 735px) 100vw, 735px"
            />

            <div className="qpolicy-s3-inner">
                <div className="qpolicy-s3-head">
                    <div className="about-s1-tag">
                        <span className="about-s1-corner about-s1-corner--tl" />
                        <span className="about-s1-corner about-s1-corner--tr" />
                        <span className="about-s1-corner about-s1-corner--bl" />
                        <span className="about-s1-corner about-s1-corner--br" />
                        <span className="about-s1-tag-text">{tag}</span>
                    </div>

                    <h2 className="qpolicy-s3-heading">
                        {heading.map((line) => (
                            <span key={line}>{line}</span>
                        ))}
                    </h2>
                </div>

                <ul className="qpolicy-s3-cards">
                    {cards.map((card) => (
                        <li className="qpolicy-s3-card" key={card.title}>
                            <span className="qpolicy-s3-corner qpolicy-s3-corner--tl" />
                            <span className="qpolicy-s3-corner qpolicy-s3-corner--tr" />
                            <span className="qpolicy-s3-corner qpolicy-s3-corner--bl" />
                            <span className="qpolicy-s3-corner qpolicy-s3-corner--br" />

                            {card.icon === "people" ? (
                                <PeopleIcon />
                            ) : (
                                <img
                                    className="qpolicy-s3-icon"
                                    src={card.icon}
                                    alt=""
                                    width="40"
                                    height="40"
                                    loading="lazy"
                                    decoding="async"
                                />
                            )}

                            <div className="qpolicy-s3-card-text">
                                <h3 className="qpolicy-s3-card-title">{card.title}</h3>
                                <p className="qpolicy-s3-card-desc">{card.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}