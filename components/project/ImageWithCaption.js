import React, { useState } from "react";
import GridBlock from "../atoms/GridBlock";
import OneBigColumn from "../layout/OneBigColumn";
import ExpandableImage from "./ExpandableImage";
import MediaCaption from "./MediaCaption";
import MediaModal from "./MediaModal";

const imgPath = "/static/images/";

const ImageWithCaption = ({ image, body, layout }) => {
  const [expanded, setExpanded] = useState(false);
  const isHalf = layout === "half";
  const src = imgPath + image;

  return (
    <OneBigColumn>
      <GridBlock col="8" colMedium={isHalf ? "4" : "6"}>
        <ExpandableImage
          src={src}
          label={body ? `Expand image: ${body}` : "Expand image"}
          onExpand={() => setExpanded(true)}
        />
      </GridBlock>
      <MediaCaption body={body} colMedium={isHalf ? "4" : "2"} />
      {expanded && (
        <MediaModal
          items={[{ type: "image", src, caption: body }]}
          onClose={() => setExpanded(false)}
        />
      )}
    </OneBigColumn>
  );
};

export default ImageWithCaption;
