"use client";

import { useEffect, useRef } from "react";

export default function HeroVideo() {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        video.muted = true;
        const playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => { });
        }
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