import React from "react";
import Typography from "../atoms/Typography";
import styles from "./MediaCaption.module.css";

/** Render inside a <figure> with the `figure` class from MediaCaption.module.css */
const MediaCaption = ({ body }) =>
  body ? (
    <figcaption className={styles.caption}>
      <Typography type="body" dark className={styles.arrow} />
      <Typography type="small" dark>
        {body}
      </Typography>
    </figcaption>
  ) : null;

export default MediaCaption;
