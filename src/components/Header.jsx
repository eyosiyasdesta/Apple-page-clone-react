import React from "react";
import searchIcon from "../assets/images/icons/search-icon.png";
import cart from "../assets/images/icons/cart.png";

function Header({ logo, links }) {
  return (
    <header>
      <div className="header-container">
        <ul>
          <li>
            <a href="#">
              <img src={logo} alt="Apple" />
            </a>
          </li>

          {links.map((link) => (
            <li key={link.text}>
              <a href={link.url}>{link.text}</a>
            </li>
          ))}

          <li>
            <a href="#">
              <img src={searchIcon} alt="Search" />
            </a>
          </li>
          <li>
            <a href="#">
              <img src={cart} alt="Cart" />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Header;
