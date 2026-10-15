"use client";

import { useEffect, useRef, useState } from "react";
import { QPOLICY_S5 } from "../../data/quality-policy";

const CYCLE_MS = 3000; // time each card stays active
const FADE_MS = 250; // must match --qpolicy-s5-fade in the CSS
const COUNT = QPOLICY_S5.cards.length;

export default function QualityPolicyStages() {
    const sectionRef = useRef(null);
    const activeRef = useRef(0);
    const timeoutsRef = useRef([]);

    const [active, setActive] = useState(0); // active card (brackets, opacity)
    const [segIndex, setSegIndex] = useState(0); // position of the red segment
    const [segHidden, setSegHidden] = useState(false);
    const [segReset, setSegReset] = useState(false); // jump with no slide

    const [inView, setInView] = useState(false);
    const [tabVisible, setTabVisible] = useState(true);
    const [reduced, setReduced] = useState(false);

    // Reduced motion: stop cycling, keep card 01 active
    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setReduced(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    // Run only while the section is on screen
    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold: 0.1 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    // Pause while the tab is hidden
    useEffect(() => {
        const update = () => setTabVisible(!document.hidden);
        update();
        document.addEventListener("visibilitychange", update);
        return () => document.removeEventListener("visibilitychange", update);
    }, []);

    const running = inView && tabVisible && !reduced;

    // 3 second timer
    useEffect(() => {
        if (!running) return;

        const later = (fn, ms) => {
            const id = setTimeout(fn, ms);
            timeoutsRef.current.push(id);
        };

        const id = setInterval(() => {
            const next = (activeRef.current + 1) % COUNT;
            activeRef.current = next;
            setActive(next);

            if (next === 0) {
                // 05 -> 01: the red segment fades out, jumps, fades back in.
                // It never sweeps back across the cards.
                setSegHidden(true);
                later(() => {
                    setSegReset(true);
                    setSegIndex(0);
                }, FADE_MS);
                later(() => {
                    setSegReset(false);
                    setSegHidden(false);
                }, FADE_MS + 50);
            } else {
                setSegIndex(next);
            }
        }, CYCLE_MS);

        return () => {
            clearInterval(id);
            timeoutsRef.current.forEach(clearTimeout);
            timeoutsRef.current = [];
        };
    }, [running]);

    // Reduced motion: make sure card 01 is the active one
    useEffect(() => {
        if (reduced) {
            activeRef.current = 0;
            setActive(0);
            setSegIndex(0);
            setSegHidden(false);
            setSegReset(false);
        }
    }, [reduced]);

    const segClass = [
        "qpolicy-s5-marker",
        segHidden ? "is-hidden" : "",
        segReset ? "is-reset" : "",
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <section className="qpolicy-s5-section" ref={sectionRef}>
            <div className="qpolicy-s5-inner">
                <div className="qpolicy-s5-head">
                    <div className="about-s1-tag">
                        <span className="about-s1-tag-text">{QPOLICY_S5.tag}</span>
                        <span className="about-s1-corner about-s1-corner--tl" aria-hidden="true" />
                        <span className="about-s1-corner about-s1-corner--tr" aria-hidden="true" />
                        <span className="about-s1-corner about-s1-corner--bl" aria-hidden="true" />
                        <span className="about-s1-corner about-s1-corner--br" aria-hidden="true" />
                    </div>
                    <h2 className="qpolicy-s5-heading">{QPOLICY_S5.heading}</h2>
                </div>

                <div className="qpolicy-s5-stages">
                    <div className="qpolicy-s5-line" aria-hidden="true">
                        <span
                            className={segClass}
                            style={{ "--qpolicy-s5-i": segIndex }}
                        />
                    </div>

                    <ul className="qpolicy-s5-cards">
                        {QPOLICY_S5.cards.map((card, i) => (
                            <li
                                key={card.number}
                                className={
                                    "qpolicy-s5-card" + (i === active ? " is-active" : "")
                                }
                            >
                                <span className="qpolicy-s5-corner qpolicy-s5-corner--tl" aria-hidden="true" />
                                <span className="qpolicy-s5-corner qpolicy-s5-corner--tr" aria-hidden="true" />
                                <span className="qpolicy-s5-corner qpolicy-s5-corner--bl" aria-hidden="true" />
                                <span className="qpolicy-s5-corner qpolicy-s5-corner--br" aria-hidden="true" />

                                <span className="qpolicy-s5-number">{card.number}</span>
                                <div className="qpolicy-s5-card-text">
                                    <h3 className="qpolicy-s5-card-title">{card.title}</h3>
                                    <p className="qpolicy-s5-card-desc">{card.text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}