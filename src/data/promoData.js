import iphone11 from "../assets/images/home/iphone11-bg.jpg";
import iphone11Pro from "../assets/images/home/iphone11-pro-bg.jpg";

const promos = [
  {
    id: 1,
    image: iphone11Pro,
    title: "iPhone 11 Pro",
    text: "Pro cameras. Pro display. Pro performance.",
    learnUrl: "https://www.apple.com/iphone/",
    buyUrl: "https://www.apple.com/shop/buy-iphone",
    dark: false,
  },
  {
    id: 2,
    image: iphone11,
    title: "iPhone 11",
    text: "Just the right amount of everything.",
    learnUrl: "#",
    buyUrl: "#",
    dark: true, // adds id="black" for your CSS
  },
];

export default promos;
