import React from "react";
import { getData } from "../context/DataContext";
import "./ProductsList.css";

const ProductsList = () => {
  const { filteredData, selectedCategory } = getData() || {};

  return (
    <div className="products-list-page">
      <div className="back-button-container">
        <button className="back-button">
          <span style={{ fontSize: "1.2em" }}>&lsaquo;</span> Back
        </button>
      </div>

      <h2 className="products-heading">
        {selectedCategory
          ? selectedCategory.toLowerCase() === "all"
            ? "All Products"
            : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Products`
          : "Products"}
      </h2>

      <div className="products-grid">
        {filteredData && filteredData.length > 0 ? (
          filteredData.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img src={product.thumbnail} alt={product.title} className="product-image" />
              </div>
              <div className="product-details">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-description">
                  {product.description.length > 80
                    ? product.description.substring(0, 80) + "..."
                    : product.description}
                </p>
                <p className="product-price">
                  ${product.price}{" "}
                  <span className="discount-tag">
                    ({Math.round(product.discountPercentage)}% off)
                  </span>
                </p>
                <p className="delivery-info">
                  FREE delivery: <strong>Fri, 18 Apr</strong>
                  <br />
                  Or fastest delivery <strong>Tomorrow, 17 Apr</strong>
                </p>
                <button className="add-to-cart-btn">Add to cart</button>
              </div>
            </div>
          ))
        ) : (
          <p>No products found in the category "{selectedCategory || 'All'}".</p>
        )}
      </div>
    </div>
  );
};

export default ProductsList;
