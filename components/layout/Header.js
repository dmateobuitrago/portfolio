import React from "react";
import Divider from "../atoms/Divider";
import Typography from "../atoms/Typography";
import Link from "next/link";
import MyLink from "../atoms/MyLink";
import { data } from "../../static/data/data.js";
import styles from "./Header.module.css";

const imgPath = "/static/images/";

const Header = ({ isHome }) => {
  const renderLinks = () => {
    return (
      <div className={styles.linksBlock}>
        {data.navBarLinks.map((item, index) => (
          <Typography type="small" dark>
            <Link className="textLink" key={index} href={item[1]}>
              {item[0]}
            </Link>
          </Typography>
        ))}
      </div>
    );
  };

  return (
    <div className={styles.navBar}>
      {isHome ? (
        <Typography type="small" bold dark>
          Mateo Buitrago Jara
        </Typography>
      ) : (
        <Typography type="small" dark>
          <Link className="textLink" href="/">
            ← Home
          </Link>
        </Typography>
      )}

      {renderLinks()}
    </div>
  );
};

export default Header;
