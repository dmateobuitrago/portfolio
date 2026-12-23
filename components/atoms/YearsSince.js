import React, { useEffect, useState } from "react";
import styles from "./YearsSince.module.css";

const YEAR_IN_MS = 1000 * 60 * 60 * 24 * 365.25;

// Single source for the experience numbers shown across the site
export const DIGITAL_START = "2016-07-01";
export const PRODUCT_DESIGN_START = "2018-07-01";

const yearsSince = (date) =>
  parseFloat(((Date.now() - new Date(date)) / YEAR_IN_MS).toFixed(1));

const formatMonth = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/** Years elapsed since `date`. Clicking the number reveals the date it counts from. */
const YearsSince = ({ date, unit = "" }) => {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Pages are prerendered, so the number in the HTML can be older than today's.
  // Changing the key after mount swaps it for the current one.
  useEffect(() => setMounted(true), []);

  return (
    <>
      <button
        type="button"
        className={styles.button}
        aria-expanded={open}
        title={open ? "Hide start date" : "Show start date"}
        onClick={() => setOpen(!open)}
      >
        <span key={mounted ? "live" : "prerendered"} suppressHydrationWarning>
          {`${yearsSince(date)}${unit}`}
        </span>
      </button>
      {open && (
        <span className={styles.date}>{` (since ${formatMonth(date)})`}</span>
      )}
    </>
  );
};

export default YearsSince;
