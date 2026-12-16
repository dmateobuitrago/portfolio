import React from "react";
import Typography from "../atoms/Typography";
import Divider from "../atoms/Divider";
import { data } from "../../static/data/data.js";
import Link from "next/link";
import styles from "./Footer.module.css";

const Footer = () => (
  <>
    <div className={styles.footer}>
      <Typography type="small" dark>
        ®{new Date().getFullYear()}
      </Typography>
      <div className={styles.links}>
        {data.footerLinks.map((item, index) => (
          <Typography key={index} type="small" dark>
            <Link className="textLink" href={item[1]}>
              {item[0]}
            </Link>
          </Typography>
        ))}
      </div>
    </div>
    <Divider size="small" />
  </>
);

export default Footer;
