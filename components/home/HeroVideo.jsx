"use client";

import { useEffect, useRef, useState } from "react";

const COMPACT_MQ = "(max-width: 1100px)";
const DESKTOP_SRC = "/assets/home/hero.mp4";
const MOBILE_SRC = "/assets/home/hero-mobile.mp4";
const DESKTOP_POSTER = "/assets/home/hero-poster.webp";
const MOBILE_POSTER = "/assets/home/hero-mobile-poster.webp";

export default function HeroVideo() {
    const videoRef = useRef(null);
    const [isCompact, setIsCompact] = useState(null);
    const [ready, setReady] = useState(false);

    // Pick the video file based on screen size (and update if the window is resized)
    useEffect(() => {
        const mq = window.matchMedia(COMPACT_MQ);
        const update = () => {
            setReady(false);
            setIsCompact(mq.matches);
        };

        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    const src = isCompact === null ? undefined : isCompact ? MOBILE_SRC : DESKTOP_SRC;
    const poster = isCompact === null ? undefined : isCompact ? MOBILE_POSTER : DESKTOP_POSTER;

    // Force muted + autoplay whenever the source changes
    useEffect(() => {
        const video = videoRef.current;
        if (!video || !src) return;

        video.setAttribute("muted", "");
        video.defaultMuted = true;
        video.muted = true;

        const tryPlay = () => {
            const playPromise = video.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => { });
            }
        };

        tryPlay();
        video.addEventListener("canplay", tryPlay);
        return () => video.removeEventListener("canplay", tryPlay);
    }, [src]);

    return (
        <>
            <picture aria-hidden="true">
                <source media={COMPACT_MQ} srcSet={MOBILE_POSTER} />
                <img
                    src={DESKTOP_POSTER}
                    alt=""
                    className="hero-video"
                    fetchPriority="high"
                    decoding="async"
                />
            </picture>
            <video
                ref={videoRef}
                id="heroVideo"
                className="hero-video"
                src={src}
                poster={poster}
                autoPlay
                playsInline
                muted
                loop
                preload="metadata"
                style={{ opacity: ready ? 1 : 0, transition: "opacity 0.25s ease" }}
                onPlaying={() => setReady(true)}
                onError={() => setReady(false)}
            ></video>
        </>
    );
}