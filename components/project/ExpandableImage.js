import React from "react";
import ExpandIcon from "./ExpandIcon";
import styles from "./Expandable.module.css";

const ExpandableImage = ({ src, label, onExpand }) => (
  <button
    type="button"
    className={`${styles.frame} ${styles.imageButton}`}
    onClick={onExpand}
    aria-label={label}
    aria-haspopup="dialog"
  >
    <img className={styles.image} src={src} alt="" />
    <span className={`${styles.badge} ${styles.hoverBadge}`}>
      <ExpandIcon />
    </span>
  </button>
);

export default ExpandableImage;
