import React from "react";
import styles from "./Column.module.css";

const Column = ({ wide, children }) => (
  <div className={`${styles.column} ${wide ? styles.wide : ""}`}>
    {children}
  </div>
);

export default Column;
