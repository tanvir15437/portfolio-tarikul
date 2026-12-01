"use client"; // Needs to react to play/pause, so it runs in the browser

import { useRef, useState } from "react";
import { Play } from "@/components/shared/icons";
import { cn } from "@/lib/utils";

// "#t=0.1" makes browsers show the first frame as the cover before playing
const VIDEO_SRC = "/videos/portfolio-reel-2k.mp4#t=0.1";

export default function Showreel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false); // has it ever been played?
  const [playing, setPlaying] = useState(false); // is it playing right now?

  function handlePlay() {
    setStarted(true);
    videoRef.current?.play();
  }

  return (
    <div
      id="showreel"
      className="relative aspect-video overflow-hidden rounded-[1.75rem] bg-primary-900"
    >
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        preload="metadata"
        playsInline
        loop
        controls={started}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />

      {/* Play button: shown before the first play and whenever the video is paused */}
      {!playing && (
        <div
          className={cn(
            "pointer-events-none absolute inset-0 grid place-items-center",
            !started && "bg-primary-900/25",
          )}
        >
          <button
            type="button"
            onClick={handlePlay}
            aria-label={started ? "Resume showreel" : "Play showreel with sound"}
            className="glass-button pointer-events-auto grid size-18 cursor-pointer place-items-center rounded-full text-white transition-transform duration-300 hover:scale-110 active:scale-95 md:size-24"
          >
            <Play width={34} height={34} className="relative drop-shadow-sm md:size-10" />
          </button>
        </div>
      )}
    </div>
  );
}
