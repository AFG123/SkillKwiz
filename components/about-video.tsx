"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export default function AboutVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const startPlayback = async () => {
    try {
      await videoRef.current?.play();
    } catch {
      setHasStarted(false);
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        className="w-full h-auto rounded-lg"
        controls
        preload="none"
        poster="/images/aboutpage/about-video-frame.jpg"
        onPlay={() => setHasStarted(true)}
      >
        <source src="/images/aboutpage/about_video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {!hasStarted && (
        <button
          type="button"
          onClick={startPlayback}
          aria-label="Play About Us video"
          className="absolute left-[47.8%] top-1/2 flex aspect-square w-[15.4%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#00418d] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
        >
          <Play className="ml-1 h-1/3 w-1/3 fill-current" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
