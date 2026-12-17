import React from "react";
import Typography from "../atoms/Typography";
import tocStyles from "./TableOfContents.module.css";
import styles from "./ImpactCallOut.module.css";

const ImpactCallOut = ({ id, title, subtitle, body = [] }) => (
  <section id={id} className={tocStyles.anchor}>
    <div className={styles.heading}>
      <Typography type="subtitle" dark bold>
        {title}
      </Typography>
      <Typography type="body" dark>
        {subtitle}
      </Typography>
    </div>
    <div className={styles.content}>
      {body.map((item, index) => (
        <div key={index} className={styles.card}>
          <Typography type="subtitle" dark>
            {item.top_content}
          </Typography>
          <Typography type="body" dark>
            {item.bottom_content}
          </Typography>
        </div>
      ))}
    </div>
  </section>
);

export default ImpactCallOut;
