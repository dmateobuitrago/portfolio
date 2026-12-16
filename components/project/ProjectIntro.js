import React from "react";
import Typography from "../atoms/Typography";
import styles from "./ProjectIntro.module.css";

const imgPath = "/static/images/";

const ProjectIntro = ({ image, title, tagline }) => (
  <>
    <img className={styles.image} src={imgPath + image} />
    <Typography type="title" dark bold>
      {title}
    </Typography>
    <Typography type="subtitle" dark>
      {tagline}
    </Typography>
  </>
);

export default ProjectIntro;
