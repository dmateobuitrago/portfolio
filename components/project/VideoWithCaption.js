import React, { useRef, useState } from "react";
import GridBlock from "../atoms/GridBlock";
import OneBigColumn from "../layout/OneBigColumn";
import ExpandIcon from "./ExpandIcon";
import MediaCaption from "./MediaCaption";
import MediaModal from "./MediaModal";
import styles from "./Expandable.module.css";

const imgPath = "/static/images/";

const VideoWithCaption = ({ video, body }) => {
  const videoRef = useRef(null);
  // Playback state carried over to the modal. null = closed
  const [playback, setPlayback] = useState(null);
  const src = imgPath + video;

  const expand = () => {
    const inline = videoRef.current;
    setPlayback({ startTime: inline.currentTime, autoPlay: !inline.paused });
    inline.pause();
  };

  const handleClose = (currentTime) => {
    if (currentTime !== undefined) videoRef.current.currentTime = currentTime;
    setPlayback(null);
  };

  return (
    <OneBigColumn>
      <GridBlock col="8" colMedium="6">
        <div className={styles.frame}>
          <video ref={videoRef} className={styles.video} src={src} controls />
          <button
            type="button"
            className={`${styles.badge} ${styles.videoButton}`}
            onClick={expand}
            aria-label={body ? `Expand video: ${body}` : "Expand video"}
            aria-haspopup="dialog"
          >
            <ExpandIcon />
          </button>
        </div>
      </GridBlock>
      <MediaCaption body={body} colMedium="2" />
      {playback && (
        <MediaModal
          items={[{ type: "video", src, caption: body, ...playback }]}
          onClose={handleClose}
        />
      )}
    </OneBigColumn>
  );
};

export default VideoWithCaption;
