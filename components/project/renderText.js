import React from "react";

// Project copy is plain text in data.js; <em> and <a href="..."> are the only markup it supports
const MARKUP = /(<em>.*?<\/em>|<a href="[^"]*">.*?<\/a>)/;

export const renderText = (text) =>
  text.split(MARKUP).map((part, index) => {
    const link = part.match(/^<a href="([^"]*)">(.*)<\/a>$/);
    if (link) {
      return (
        <a
          key={index}
          href={link[1]}
          style={{ color: "inherit", textDecoration: "underline" }}
        >
          {link[2]}
        </a>
      );
    }
    const em = part.match(/^<em>(.*)<\/em>$/);
    return em ? <em key={index}>{em[1]}</em> : part;
  });

// For attributes such as alt and aria-label, which can't hold markup
export const plainText = (text) =>
  text.replace(/<\/?em>|<a href="[^"]*">|<\/a>/g, "");
