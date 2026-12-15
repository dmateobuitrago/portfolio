import React, { useState } from "react";
import OneBigColumn from "../layout/OneBigColumn";
import GridBlock from "../atoms/GridBlock";
import ExpandableImage from "./ExpandableImage";
import MediaModal from "./MediaModal";

const imgPath = "/static/images/";

const ImageGallery = ({ images, columns }) => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  // To-do: Refactor this, cause it is adding paddings to all images, so it creates margin on the sides of the whole gallery and it doesn't show up aligned to the rest of the content. E.g. first and last image of the row has left and right margins
  const renderedImages = images.map((image, index) => (
    <GridBlock key={index} col="8" colMedium={columns} pl pr pb pt>
      <ExpandableImage
        src={imgPath + image}
        label={`Expand image ${index + 1} of ${images.length}`}
        onExpand={() => setExpandedIndex(index)}
      />
    </GridBlock>
  ));

  return (
    <OneBigColumn>
      {renderedImages}
      {expandedIndex !== null && (
        <MediaModal
          items={images.map((image) => ({ type: "image", src: imgPath + image }))}
          initialIndex={expandedIndex}
          onClose={() => setExpandedIndex(null)}
        />
      )}
    </OneBigColumn>
  );
};

export default ImageGallery;
