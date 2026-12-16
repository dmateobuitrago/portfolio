import React from "react";
import mediaStyles from "./Expandable.module.css";
import styles from "./BigImage.module.css";

const imgPath = "/static/images/";

const BigImage = ({ image }) => (
  <img
    className={`${mediaStyles.media} ${styles.image}`}
    src={imgPath + image}
  />
);

export default BigImage;
