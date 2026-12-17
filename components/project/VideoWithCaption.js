import React, { useEffect, useRef, useState } from "react";
import ExpandIcon from "./ExpandIcon";
import MediaCaption from "./MediaCaption";
import MediaModal from "./MediaModal";
import PlayIcon from "./PlayIcon";
import { plainText } from "./renderText";
import captionStyles from "./MediaCaption.module.css";
import styles from "./Expandable.module.css";

const imgPath = "/static/images/";

// How much of the video has to be on screen before it plays
const VISIBLE_RATIO = 0.6;

// The browser can refuse to play (e.g. low power mode). The video then stays paused
const play = (video) => video.play().catch(() => {});

const VideoWithCaption = ({ video, body }) => {
  const videoRef = useRef(null);
  // Playback state carried over to the modal. null = closed
  const [playback, setPlayback] = useState(null);
  const [playing, setPlaying] = useState(false);
  // Once someone pauses the video, scrolling back to it shouldn't restart it
  const pausedByUser = useRef(false);
  const src = imgPath + video;

  useEffect(() => {
    const inline = videoRef.current;
    // Browsers only autoplay muted videos, and React doesn't render the muted attribute
    inline.muted = true;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < VISIBLE_RATIO) inline.pause();
        else if (!pausedByUser.current && !reducedMotion.matches) play(inline);
      },
      { threshold: VISIBLE_RATIO },
    );
    observer.observe(inline);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const inline = videoRef.current;
    pausedByUser.current = !inline.paused;
    if (inline.paused) play(inline);
    else inline.pause();
  };

  const expand = () => {
    const inline = videoRef.current;
    setPlayback({ startTime: inline.currentTime, autoPlay: !inline.paused });
    inline.pause();
  };

  const handleClose = (currentTime) => {
    const inline = videoRef.current;
    if (currentTime !== undefined) inline.currentTime = currentTime;
    if (playback.autoPlay) play(inline);
    setPlayback(null);
  };

  return (
    <figure className={`${styles.media} ${captionStyles.figure}`}>
      <div className={styles.frame}>
        <button
          type="button"
          className={styles.playButton}
          onClick={togglePlay}
          aria-label={`${playing ? "Pause" : "Play"} video${body ? `: ${plainText(body)}` : ""}`}
        >
          <video
            ref={videoRef}
            className={styles.video}
            src={src}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            muted
            loop
            playsInline
          />
          {!playing && (
            <span className={`${styles.badge} ${styles.playBadge}`}>
              <PlayIcon />
            </span>
          )}
        </button>
        <button
          type="button"
          className={`${styles.badge} ${styles.videoButton}`}
          onClick={expand}
          aria-label={body ? `Expand video: ${plainText(body)}` : "Expand video"}
          aria-haspopup="dialog"
        >
          <ExpandIcon />
        </button>
      </div>
      <MediaCaption body={body} />
      {playback && (
        <MediaModal
          items={[{ type: "video", src, caption: body, ...playback }]}
          onClose={handleClose}
        />
      )}
    </figure>
  );
};

export default VideoWithCaption;
