import React from "react";
import "./App.css";
import Header from "./components/Header";
import LaunchHero from "./components/LaunchHero";
import PromoHero from "./components/PromoHero";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";

import { logo, links } from "./data/headerData";
import launchHero from "./data/launchHeroData";
import promos from "./data/promoData";
import products from "./data/productsData";
import { disclaimer, footerColumns } from "./data/footerData";
import Youtube from "./components/YouTube/Youtube";

class App extends React.Component {
  render() {
    return (
      <main className="App">
        <Header logo={logo} links={links} />
        <LaunchHero {...launchHero} />
        <PromoHero promos={promos} />
        <ProductList products={products} />
        <Youtube />
        <Footer disclaimer={disclaimer} columns={footerColumns} />
      </main>
    );
  }
}

export default App;
