import watchLogo from "../assets/images/icons/watch-series5-logo.png";
import watchSeries5 from "../assets/images/home/watch-series-5.jpg";
import appleCard from "../assets/images/home/apple-card.jpg";
import appleCardLogo from "../assets/images/icons/apple-card-logo.png";
import appleTvBackground from "../assets/images/home/apple-tv-background.jpg";
import appleTvLogo from "../assets/images/icons/apple-tv-logo.png";
import servantLogo from "../assets/images/icons/servant-logo.png";
import airpods from "../assets/images/home/air-pods.jpg";
import macLaptop from "../assets/images/home/mac-laptop.jpg";
import newIpad from "../assets/images/home/new-ipad.jpg";
import newIpadLogo from "../assets/images/icons/new-ipad-logo.png";

// type: "standard" | "tv" | "airpod" | "mac"
// (tv, airpod and mac have different HTML in your original, so they get their own type)
const products = [
  {
    id: 1,
    type: "standard",
    image: watchSeries5,
    alt: "Apple Watch Series 5",
    logo: watchLogo,
    lines: ["With the row Always on Retina display.", "You've never seen a watch like this."],
  },
  {
    id: 2,
    type: "standard",
    image: appleCard,
    alt: "",
    logo: appleCardLogo,
    lines: ["Daily cash on purchase from", "Apple Using Apple card."],
  },
  {
    id: 3,
    type: "tv",
    image: appleTvBackground,
    logo: appleTvLogo,
    extraLogo: servantLogo,
  },
  {
    id: 4,
    type: "airpod",
    image: airpods,
    title: "Airpod Pro",
    lines: ["Daily cash on purchase from", "Apple Using Apple card."],
  },
  {
    id: 5,
    type: "mac",
    image: macLaptop,
    title: "MacBook",
    lines: ["Daily cash on purchase from", "Apple Using Apple card."],
  },
  {
    id: 6,
    type: "standard",
    image: newIpad,
    alt: "",
    logo: newIpadLogo,
    lines: ["Daily cash on purchase from", "Apple Using Apple card."],
  },
];

export default products;
