import React from "react";
import Typography from "../atoms/Typography";
import mediaStyles from "./Expandable.module.css";
import styles from "./Placeholder.module.css";

// Marks where media still has to be added. Swap the item in data.js for an
// ImageWithCaption, VideoWithCaption or ImageGallery once the asset is ready.
const Placeholder = ({ label }) => (
  <div className={`${mediaStyles.media} ${styles.box}`}>
    <Typography type="small" dark align="center">
      {label}
    </Typography>
  </div>
);

export default Placeholder;
