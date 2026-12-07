import React from "react";

function PromoHero({ promos }) {
  return (
    <section>
      {promos.map((promo) => (
        <section className="second-container" key={promo.id}>
          <img src={promo.image} alt={promo.title} className="hero-image" />
          <div className="hero-text">
            <h1 id={promo.dark ? "black" : undefined}>{promo.title}</h1>
            <p id={promo.dark ? "black" : undefined}>{promo.text}</p>
            <a href={promo.learnUrl}>Learn more </a>
            <a href={promo.buyUrl}>Buy </a>
          </div>
        </section>
      ))}
    </section>
  );
}

// how do I change it to this functional component?
// The code you provided is already a functional component. However, if you want to ensure it follows best practices and is clean, here’s a slightly refined version of your `PromoHero` functional component:
export default PromoHero;
