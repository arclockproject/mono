import Link from "@docusaurus/Link";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import ManageSearchIcon from "@mui/icons-material/ManageSearch";
import OndemandVideoIcon from "@mui/icons-material/OndemandVideo";
import ViewInArIcon from "@mui/icons-material/ViewInAr";
import Heading from "@theme/Heading";
import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./styles.module.css";

type FeatureItem = {
  icon: ReactNode;
  title: string;
  to: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    icon: <OndemandVideoIcon fontSize="inherit" />,
    title: "Player",
    to: "/docs/common/components/Player",
    description: (
      <>
        Separate video and audio files kept in sync, a mini player that keeps
        the music going between pages, styled subtitles, subtitle tracks read
        directly from MKV and MP4 files, and 180, 360 degree and 3D videos with
        VR.
      </>
    ),
  },
  {
    icon: <ViewInArIcon fontSize="inherit" />,
    title: "MMDPlayer",
    to: "/docs/mmd-player/component",
    description: (
      <>
        A whole MMD viewer in one component: several models, a camera motion, a
        stage and music in 3D, with real time physics and presets users can
        save.
      </>
    ),
  },
  {
    icon: <ManageSearchIcon fontSize="inherit" />,
    title: "Search",
    to: "/docs/common/library/Search",
    description: (
      <>
        Turns search text like
        <br />
        <code>cat -dog likes&gt;=10</code>
        <br />
        into a safe SQL query, with cursor paging, a seeded random order and
        several tables searched as one.
      </>
    ),
  },
  {
    icon: <AutoStoriesIcon fontSize="inherit" />,
    title: "Reader and GalleryBrowser",
    to: "/docs/common/components/Reader",
    description: (
      <>
        A book reader with single/double page and scroll views, and a paged
        gallery viewer of images and videos with zoom, pan and bookmarks.
      </>
    ),
  },
];

function Feature({ icon, title, to, description }: FeatureItem) {
  return (
    <div className="col col--3 margin-bottom--md">
      <Link to={to} className={clsx("card", styles.card)}>
        <ArrowOutwardIcon
          className={styles.linkHint}
          fontSize="small"
          aria-hidden="true"
        />
        <div className={styles.icon} aria-hidden="true">
          {icon}
        </div>
        <Heading as="h3">{title}</Heading>
        <p className="margin-bottom--none">{description}</p>
      </Link>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <Heading as="h2" className="text--center margin-bottom--lg">
          Highlights
        </Heading>
        <div className="row">
          {FeatureList.map((props) => (
            <Feature key={props.title} {...props} />
          ))}
        </div>
        <p className="text--center">
          Every guide has live examples you can edit in the browser, and every
          component and library has its own import path, so you only bundle what
          you use.
        </p>
      </div>
    </section>
  );
}
