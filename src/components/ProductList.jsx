import React from "react";
import ProductCard from "../../../Card/ProductCard";

class ProductList extends React.Component {
  render() {
    const { products } = this.props;
    return (
      <section className="big-container">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </section>
    );
  }
}

export default ProductList;
