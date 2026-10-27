"use client";

import { useEffect, useRef, useState } from "react";

const COMPACT_MQ = "(max-width: 1100px)";
const DESKTOP_SRC = "/assets/home/hero.mp4";
const MOBILE_SRC = "/assets/home/hero-mobile.mp4";

export default function HeroVideo() {
    const videoRef = useRef(null);
    const [src, setSrc] = useState(null);

    // Pick the video file based on screen size (and update if the window is resized)
    useEffect(() => {
        const mq = window.matchMedia(COMPACT_MQ);
        const update = () => setSrc(mq.matches ? MOBILE_SRC : DESKTOP_SRC);

        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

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
        <video
            ref={videoRef}
            id="heroVideo"
            className="hero-video"
            src={src || undefined}
            autoPlay
            playsInline
            muted
            loop
            preload="auto"
        ></video>
    );
}