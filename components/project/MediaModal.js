import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Typography from "../atoms/Typography";
import { plainText, renderText } from "./renderText";
import styles from "./MediaModal.module.css";

// Only offer zoom when the file holds noticeably more detail than what fits on screen
const MIN_ZOOM_RATIO = 1.1;

/**
 * Full-screen viewer. Mount it to open it, unmount it in `onClose`.
 *
 * items: [{ type: "image" | "video", src, caption, startTime, autoPlay }]
 * onClose: receives the video's current time, or undefined if there isn't one
 */
const MediaModal = ({ items, initialIndex = 0, onClose }) => {
  const dialogRef = useRef(null);
  const stageRef = useRef(null);
  const imageRef = useRef(null);
  const videoRef = useRef(null);
  const [index, setIndex] = useState(initialIndex);
  const [canZoom, setCanZoom] = useState(false);
  // Point of the image to center on while zoomed in, as 0-1 fractions. null = fit to screen
  const [zoomPoint, setZoomPoint] = useState(null);

  const item = items[index];
  const isVideo = item.type === "video";
  const hasMany = items.length > 1;
  const zoomed = zoomPoint !== null;

  useEffect(() => {
    // showModal() gives us the focus trap, Escape to close and focus restoration
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  const updateCanZoom = () => {
    const image = imageRef.current;
    if (!image || zoomed) return;
    setCanZoom(image.naturalWidth > image.clientWidth * MIN_ZOOM_RATIO);
  };

  useEffect(() => {
    window.addEventListener("resize", updateCanZoom);
    return () => window.removeEventListener("resize", updateCanZoom);
  });

  useLayoutEffect(() => {
    if (!zoomPoint) return;
    const stage = stageRef.current;
    stage.scrollLeft = zoomPoint.x * stage.scrollWidth - stage.clientWidth / 2;
    stage.scrollTop = zoomPoint.y * stage.scrollHeight - stage.clientHeight / 2;
  }, [zoomPoint]);

  const close = () => dialogRef.current.close();

  const handleClose = () => {
    const video = videoRef.current;
    onClose(video && video.readyState > 0 ? video.currentTime : undefined);
  };

  const move = (step) => {
    setZoomPoint(null);
    setCanZoom(false);
    setIndex((index + step + items.length) % items.length);
  };

  const handleKeyDown = (event) => {
    // While zoomed in, the arrow keys scroll the image
    if (!hasMany || zoomed) return;
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };

  const handleImageClick = (event) => {
    if (zoomed) return setZoomPoint(null);
    if (!canZoom) return;
    const box = event.currentTarget.getBoundingClientRect();
    setZoomPoint({
      x: (event.clientX - box.left) / box.width,
      y: (event.clientY - box.top) / box.height,
    });
  };

  const handleVideoMetadata = (event) => {
    if (item.startTime) event.currentTarget.currentTime = item.startTime;
  };

  const imageClasses = [
    styles.image,
    canZoom && !zoomed ? styles.zoomable : null,
    zoomed ? styles.zoomed : null,
  ]
    .filter(Boolean)
    .join(" ");

  return createPortal(
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-label={isVideo ? "Expanded video" : "Expanded image"}
      onClose={handleClose}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.toolbar}>
        {hasMany && (
          <div className={styles.group}>
            <button
              type="button"
              className={styles.button}
              onClick={() => move(-1)}
              aria-label="Previous image"
            >
              ←
            </button>
            <span className={styles.counter} aria-live="polite">
              {index + 1} / {items.length}
            </span>
            <button
              type="button"
              className={styles.button}
              onClick={() => move(1)}
              aria-label="Next image"
            >
              →
            </button>
          </div>
        )}
        <div className={styles.actions}>
          {!isVideo && (canZoom || zoomed) && (
            <button
              type="button"
              className={styles.button}
              onClick={() => setZoomPoint(zoomed ? null : { x: 0.5, y: 0.5 })}
            >
              {zoomed ? "Fit to screen" : "Zoom in"}
            </button>
          )}
          <button type="button" className={styles.button} onClick={close}>
            Close
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className={styles.stage}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {isVideo ? (
          <video
            ref={videoRef}
            className={styles.video}
            src={item.src}
            autoPlay={item.autoPlay}
            onLoadedMetadata={handleVideoMetadata}
            controls
            playsInline
          />
        ) : (
          <img
            key={item.src}
            ref={imageRef}
            className={imageClasses}
            src={item.src}
            alt={plainText(item.caption || "")}
            onLoad={updateCanZoom}
            onClick={handleImageClick}
          />
        )}
      </div>

      {item.caption && (
        <Typography type="small" className={styles.caption}>
          {renderText(item.caption)}
        </Typography>
      )}
    </dialog>,
    document.body,
  );
};

export default MediaModal;
