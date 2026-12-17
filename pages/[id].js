import React from "react";
import Layout from "../components/layout/Layout";
import { data } from "../static/data/data";
import ProjectIntro from "../components/project/ProjectIntro";
import TitleAndText from "../components/project/TitleAndText";
import ImpactCallOut from "../components/project/ImpactCallOut";
import BigImage from "../components/project/BigImage";
import ImageWithCaption from "../components/project/ImageWithCaption";
import VideoWithCaption from "../components/project/VideoWithCaption";
import Placeholder from "../components/project/Placeholder";
import Divider from "../components/atoms/Divider";
import ImageGallery from "../components/project/ImageGallery";
import TableOfContents from "../components/project/TableOfContents";
import { getHeadings } from "../components/project/getHeadings";
import tocStyles from "../components/project/TableOfContents.module.css";

class Project extends React.Component {
  constructor() {
    super();
  }

  renderTitleAndText(item, index, id) {
    return <TitleAndText key={index} id={id} title={item.title} titleType={item.titleType} body={item.content} />;
  }

  renderPlaceholder(item, index) {
    return <Placeholder key={index} label={item.label} />;
  }

  renderImpactCallOut(item, index, id) {
    return <ImpactCallOut key={index} id={id} title={item.title} subtitle={item.subtitle} body={item.content} />;
  }

  renderImageWithCaption(item, index) {
    return <ImageWithCaption key={index} image={item.image} body={item.caption} />;
  }

  renderVideoWithCaption(item, index) {
    return <VideoWithCaption key={index} video={item.video} body={item.caption} />;
  }

  renderBigImage(item, index) {
    return <BigImage key={index} image={item.image} />;
  }

  renderImageGallery(item, index) {
    return <ImageGallery key={index} images={item.images} columns={item.columns} />;
  }

  renderContent(content, headings) {
    if(!content){
      return "";
    }
    const headingIds = Object.fromEntries(headings.map(({ index, id }) => [index, id]));
    let renderElement = []
    content.map((item,index) => {
      let type = item.type;

      switch (type) {
        case "TitleAndText":
          renderElement.push( this.renderTitleAndText(item, index, headingIds[index]));
          break;
        case "ImpactCallOut":
          renderElement.push( this.renderImpactCallOut(item, index, headingIds[index]));
          break;
        case "ImageWithCaption":
          renderElement.push( this.renderImageWithCaption(item, index));
          break;
        case "VideoWithCaption":
          renderElement.push( this.renderVideoWithCaption(item, index));
          break;
        case "BigImage":
          renderElement.push( this.renderBigImage(item, index));
          break;
        case "ImageGallery":
          renderElement.push( this.renderImageGallery(item, index));
          break;
        case "Placeholder":
          renderElement.push( this.renderPlaceholder(item, index));
          break;
        case "Divider":
          renderElement.push(<Divider key={index} size={item.size}/>);
          break;
        }
    });

    return renderElement;
  }

  render() {
    const headings = getHeadings(this.props.content);

    return (
      <Layout>
        <ProjectIntro
          title={this.props.title}
          tagline={this.props.tagline}
          image={this.props.image}
        />
        <div className={tocStyles.container}>
          <TableOfContents headings={headings} />
          <Divider />
            {this.renderContent(this.props.content, headings)}
          <Divider />
        </div>
      </Layout>
    );
  }
}

Project.getInitialProps = async function(context) {
  const { id } = context.query;
  let index = data.projects.findIndex(project => project.slug == id)
  return data.projects[index];
};

export default Project;
