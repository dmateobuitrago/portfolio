import React, { useState } from "react";
import ExpandableImage from "./ExpandableImage";
import MediaCaption from "./MediaCaption";
import MediaModal from "./MediaModal";
import { plainText } from "./renderText";
import captionStyles from "./MediaCaption.module.css";
import styles from "./Expandable.module.css";

const imgPath = "/static/images/";

const ImageWithCaption = ({ image, body }) => {
  const [expanded, setExpanded] = useState(false);
  const src = imgPath + image;

  return (
    <figure className={`${styles.media} ${captionStyles.figure}`}>
      <ExpandableImage
        src={src}
        label={body ? `Expand image: ${plainText(body)}` : "Expand image"}
        onExpand={() => setExpanded(true)}
      />
      <MediaCaption body={body} />
      {expanded && (
        <MediaModal
          items={[{ type: "image", src, caption: body }]}
          onClose={() => setExpanded(false)}
        />
      )}
    </figure>
  );
};

export default ImageWithCaption;
