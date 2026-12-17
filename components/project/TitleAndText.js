import React from "react";
import Typography from "../atoms/Typography";
import { renderText } from "./renderText";
import tocStyles from "./TableOfContents.module.css";
import styles from "./TitleAndText.module.css";

class TitleAndText extends React.Component {
  renderList(listItems) {
    return listItems.map((listItem, index) => (
      <Typography key={index} type="body" dark>
        * {renderText(listItem)}
      </Typography>
    ));
  }

  renderContent(content) {
    if (!content) return;

    return content.map((item, index) => {
      switch (item.type) {
        case "body":
          return (
            <Typography key={index} type="body" dark>
              {renderText(item.text)}
            </Typography>
          );
        case "list":
          return (
            <div key={index}>{this.renderList(item.list)}</div>
          );
        case "quote":
          return (
            <div key={index} className={styles.quote}>
              <Typography type="body" dark>
                “{renderText(item.text)}”
              </Typography>
            </div>
          );
        default:
          return null;
      }
    });
  }

  render() {
    return (
      <section id={this.props.id} className={tocStyles.anchor}>
        {this.props.title && (
          <div className={styles.title}>
            <Typography type={this.props.titleType || "subtitle"} dark bold>
              {this.props.title}
            </Typography>
          </div>
        )}
        <div className={styles.content}>
          {this.renderContent(this.props.body)}
        </div>
      </section>
    );
  }
}

export default TitleAndText;
