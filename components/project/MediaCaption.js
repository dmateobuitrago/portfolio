import React from "react";
import Typography from "../atoms/Typography";
import GridBlock from "../atoms/GridBlock";
import styles from "./MediaCaption.module.css";

const MediaCaption = ({ body, colMedium }) => (
  <GridBlock
    className={styles.container}
    col="8"
    colMedium={colMedium}
    isGridContainer
  >
    {body && <Typography type="body" dark className={styles.arrow} />}
    <Typography type="small" dark>
      {body}
    </Typography>
  </GridBlock>
);

export default MediaCaption;
