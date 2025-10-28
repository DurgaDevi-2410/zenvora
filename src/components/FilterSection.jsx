import React, { useState } from "react";
import "./FilterSection.css";
import { getData } from "../context/DataContext";
import { FaFilter, FaTimes } from "react-icons/fa";

const FilterSection = ({
  search,
  setSearch,
  brand,
  setBrand,
  priceRange,
  setPriceRange,
  category,
  setCategory,
  handleResetFilters,
}) => {
  const { categoryOnlyData, brandOnlyData } = getData();
  const [showFilters, setShowFilters] = useState(false);

  const handleCategoryChange = (selectedCategory) => {
    setCategory((prev) => (prev === selectedCategory ? "All" : selectedCategory));
  };

  return (
    <>
      {/* ✅ Mobile Bottom Filter Button */}
      <div className="bottom-filter-btn" onClick={() => setShowFilters(true)}>
        <FaFilter /> Filters
      </div>

      {/* ✅ Filter Sidebar / Panel */}
      <div className={`filter-panel ${showFilters ? "active" : ""}`}>
        

        {/* --- Search --- */}
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* --- Category --- */}
        <h3>Category</h3>
        <div className="category-list">
          {categoryOnlyData?.map((item, index) => {
            const checkboxId = `category-${item.toLowerCase().replace(/\s/g, "-")}`;
            return (
              <div key={index} className="category-item">
                <input
                  type="checkbox"
                  id={checkboxId}
                  checked={category === item}
                  onChange={() => handleCategoryChange(item)}
                />
                <label htmlFor={checkboxId}>{item}</label>
              </div>
            );
          })}
        </div>

        {/* --- Brand --- */}
        <h3>Brand</h3>
        <div className="brand-select-container">
          <select
            name="brand-select"
            id="brand-select"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          >
            <option value="All">All</option>
            {brandOnlyData?.map((item, index) => (
              <option key={index} value={item}>
                {item.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {/* --- Price Range --- */}
        <h3>Price Range</h3>
        <div className="price-range-container">
          <label>Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}</label>
          <input
            type="range"
            min="0"
            max="5000"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, Number(e.target.value)])}
          />
        </div>

        {/* --- Reset Button --- */}
        <button className="reset-button" onClick={handleResetFilters}>
          Reset Filters
        </button>
      </div>

      {/* ✅ Overlay when filter open */}
      {showFilters && <div className="overlay" onClick={() => setShowFilters(false)}></div>}
    </>
  );
};

export default FilterSection;
