import React, { useState } from "react";
import ExpandableImage from "./ExpandableImage";
import MediaModal from "./MediaModal";
import mediaStyles from "./Expandable.module.css";
import styles from "./ImageGallery.module.css";

const imgPath = "/static/images/";

// `columns` is how many eighths of the row each image takes: 4 = two per row, 2 = four per row
const ImageGallery = ({ images, columns }) => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  return (
    <div
      className={`${mediaStyles.media} ${styles.gallery} ${columns <= 2 ? styles.dense : ""}`}
      style={{ "--gallery-columns": 8 / columns }}
    >
      {images.map((image, index) => (
        <ExpandableImage
          key={index}
          src={imgPath + image}
          label={`Expand image ${index + 1} of ${images.length}`}
          onExpand={() => setExpandedIndex(index)}
        />
      ))}
      {expandedIndex !== null && (
        <MediaModal
          items={images.map((image) => ({ type: "image", src: imgPath + image }))}
          initialIndex={expandedIndex}
          onClose={() => setExpandedIndex(null)}
        />
      )}
    </div>
  );
};

export default ImageGallery;
