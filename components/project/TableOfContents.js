import React, { useEffect, useRef, useState } from "react";
import Typography from "../atoms/Typography";
import styles from "./TableOfContents.module.css";

// A heading is current once it reaches this distance from the top of the window.
// Has to be a bit more than the scroll-margin-top of .anchor, where links land
const CURRENT_OFFSET = 24;

const findCurrentIndex = (headings) => {
  const { scrollHeight, clientHeight } = document.documentElement;
  const atBottom =
    window.scrollY > 0 && window.scrollY + clientHeight >= scrollHeight - 2;
  // The last sections can be too short to ever reach the top
  if (atBottom) return headings.length - 1;

  return headings.findLastIndex(({ id }) => {
    const element = document.getElementById(id);
    return element && element.getBoundingClientRect().top <= CURRENT_OFFSET;
  });
};

/**
 * Place it inside a container with the `container` class from TableOfContents.module.css.
 * It stays hidden until the top of that container leaves the window, so the container
 * should start where the project intro ends.
 */
const TableOfContents = ({ headings }) => {
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [visible, setVisible] = useState(false);
  const railRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    let frame = null;
    const update = () => {
      frame = null;
      setCurrentIndex(findCurrentIndex(headings));
      if (railRef.current) {
        setVisible(railRef.current.getBoundingClientRect().top <= 0);
      }
    };
    const requestUpdate = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [headings]);

  // In short windows the list scrolls on its own: keep the current link visible
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector("[aria-current]");
    if (!link) return;

    const navBox = nav.getBoundingClientRect();
    const linkBox = link.getBoundingClientRect();
    if (linkBox.top < navBox.top) {
      nav.scrollTop -= navBox.top - linkBox.top;
    } else if (linkBox.bottom > navBox.bottom) {
      nav.scrollTop += linkBox.bottom - navBox.bottom;
    }
  }, [currentIndex]);

  if (headings.length < 2) return null;

  // The top level heading that the current one belongs to
  const parentIndex = headings.findLastIndex(
    ({ nested }, index) => !nested && index <= currentIndex
  );

  return (
    <div
      ref={railRef}
      className={`${styles.rail} ${visible ? styles.visible : ""}`}
    >
      <nav ref={navRef} className={styles.nav} aria-label="Table of contents" data-toc>
        <Typography type="small" dark>
          <ul className={styles.list}>
            {headings.map(({ id, title, nested }, index) => (
              <li key={id} className={nested ? undefined : styles.top}>
                <a
                  href={`#${id}`}
                  className={`${nested ? styles.dash : styles.link} ${
                    index === currentIndex || index === parentIndex
                      ? styles.active
                      : ""
                  }`}
                  aria-current={index === currentIndex ? "location" : undefined}
                  aria-label={nested ? title : undefined}
                  title={nested ? title : undefined}
                >
                  {nested ? null : title}
                </a>
              </li>
            ))}
          </ul>
        </Typography>
      </nav>
    </div>
  );
};

export default TableOfContents;
