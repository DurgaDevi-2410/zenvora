// src/components/Category/Category.jsx
import React from "react";
import { getData } from "../context/DataContext";
import "./Category.css";
import { useNavigate } from "react-router-dom";

const Category = () => {
  // Destructure selectedCategory and setSelectedCategory
  const { categoryOnlyData, selectedCategory, setSelectedCategory } = getData();
  const navigate = useNavigate()
  // Handler for category button click
  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div className="category-container">
      {categoryOnlyData.length > 0 ? (
        // Note: The <marquee> tag is generally deprecated and should be replaced with modern CSS/JS scrolling solutions for production.
        <marquee
          className="category-marquee"
          behavior="scroll"
          direction="left"
          scrollamount="15"
        >
          {categoryOnlyData.map((item, index) => (
            <button
              key={index}
              className={`category-btn ${
                item === selectedCategory ? "active-category" : ""
              }`}
              onClick={() => navigate(`/category/${item}`)} 
            >
              {item}
            </button>
          ))}
        </marquee>
      ) : (
        <p>Loading categories...</p>
      )}
    </div>
  );
};

export default Category;