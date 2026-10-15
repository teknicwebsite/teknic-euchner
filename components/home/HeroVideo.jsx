"use client";

import { useEffect, useRef } from "react";

export default function HeroVideo() {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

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
    }, []);

    return (
        <video
            ref={videoRef}
            id="heroVideo"
            className="hero-video"
            src="/assets/home/hero.mp4"
            autoPlay
            playsInline
            muted
            loop
            preload="auto"
        ></video>
    );
}