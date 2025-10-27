import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./CategoryProduct.css";

const CategoryProduct = () => {
  const [searchData, setSearchData] = useState([]);
  const { category } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // Fetch products by category
  const getFilterData = async () => {
    try {
      const res = await axios.get(
        `https://dummyjson.com/products/category/${category}`
      );
      setSearchData(res.data.products || []);
    } catch (error) {
      console.error("Error fetching category products:", error);
    }
  };

  useEffect(() => {
    getFilterData();
  }, [category]);

  return (
    <div className="category-container">
      {/* Header Section */}
      <div className="category-header">
        <button className="back-button" onClick={() => navigate("/")}>
          ← Back
        </button>
        <h2 className="category-title">{category?.toUpperCase()}</h2>
      </div>

      {/* Products Grid */}
      <div className="products-grid">
        {searchData.length > 0 ? (
          searchData.map((item) => (
            <div key={item.id} className="product-card">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="product-img"
              />
              <h3 className="product-title">{item.title}</h3>
              <p className="price">Price: ${item.price}</p>
              <p className="delivery">Delivery: 3–5 days</p>
              <button
                className="add-to-cart-btn"
                onClick={() =>
                  addToCart({
                    id: item.id,
                    title: item.title,
                    price: item.price,
                    image: item.thumbnail,
                  })
                }
              >
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p className="no-products">No products found.</p>
        )}
      </div>
    </div>
  );
};

export default CategoryProduct;
