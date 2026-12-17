import React from "react";

// Project copy is plain text in data.js; <em> is the only markup it supports
export const renderText = (text) =>
  text
    .split(/<em>(.*?)<\/em>/)
    .map((part, index) => (index % 2 ? <em key={index}>{part}</em> : part));

// For attributes such as alt and aria-label, which can't hold markup
export const plainText = (text) => text.replace(/<\/?em>/g, "");
