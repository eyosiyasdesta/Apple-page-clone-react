import React from "react";

function LaunchHero({ model, name, description, image, alt }) {
  return (
    <section className="first-container">
      <div className="model">{model}</div>
      <div className="product-name">{name}</div>
      <div className="discritpion">{description}</div>
      <nav className="nav">
        <a href="#">Learn more {">"}</a>
        <a href="#"> Buy {">"}</a>
      </nav>
      <div>
        <img src={image} alt={alt} />
      </div>
    </section>
  );
}

export default LaunchHero;
