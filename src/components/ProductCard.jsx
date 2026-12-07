import React from "react";

const linkStyle = { color: "rgb(83, 83, 182)" };

function ProductCard({
  type,
  image,
  alt = "",
  logo,
  extraLogo,
  title,
  lines = [],
}) {
  const renderLinks = () => (
    <nav id="down">
      <a href="#" style={linkStyle}>
        Learn more {">"}
      </a>
      <a href="#" style={linkStyle}>
        Buy {">"}
      </a>
    </nav>
  );

  if (type === "tv") {
    return (
      <div className="watch">
        <img src={image} alt={alt} className="image" />
        <div className="inside-text">
          <h1>
            <img src={logo} alt="" />
          </h1>
          <p>
            <img src={extraLogo} alt="" id="servant" />
          </p>
          {renderLinks()}
        </div>
      </div>
    );
  }

  if (type === "airpod") {
    return (
      <div className="airpod">
        <img src={image} alt={alt} className="image airpodIm" />
        <div className="text">
          <h1 id="white">{title}</h1>
          {lines.map((line) => (
            <p id="white" key={line}>
              {line}
            </p>
          ))}
          {renderLinks()}
        </div>
      </div>
    );
  }

  if (type === "mac") {
    return (
      <div className="watch" id="mac-card">
        <div className="inside-text">
          <h1>{title}</h1>
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {renderLinks()}
          <img src={image} alt={alt} className="image" id="mac" />
        </div>
      </div>
    );
  }

  return (
    <div className="watch">
      <img src={image} alt={alt} className="image" />
      <div className="inside-text">
        <h1>
          <img src={logo} alt={alt} />
        </h1>
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
        {renderLinks()}
      </div>
    </div>
  );
}

export default ProductCard;
