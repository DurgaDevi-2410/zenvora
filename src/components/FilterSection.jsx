import React from "react";
import "./FilterSection.css";
import { getData } from "../context/DataContext";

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

  // ✅ Handle category selection
  const handleCategoryChange = (selectedCategory) => {
    setCategory((prev) =>
      prev === selectedCategory ? "All" : selectedCategory
    );
  };

  return (
    <div className="filter-section-container">
      {/* --- Search --- */}
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* --- Category --- */}
      <h1>Category</h1>
      <div className="category-list">
        <div className="category-item">
          
        </div>

        {categoryOnlyData?.map((item, index) => {
          const checkboxId = `category-${item
            .toLowerCase()
            .replace(/\s/g, "-")}`;
          return (
            <div key={index} className="category-item">
              <input
                type="checkbox"
                id={checkboxId}
                name={item}
                checked={category === item}
                onChange={() => handleCategoryChange(item)}
              />
              <label htmlFor={checkboxId}>{item}</label>
            </div>
          );
        })}
      </div>

      {/* --- Brand --- */}
      <h1 className="brand-heading">Brand</h1>
      <div className="brand-select-container">
        <select
          name="brand-select"
          id="brand-select"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        >
          <option value="All">All Brands</option>
          {brandOnlyData?.map((item, index) => (
            <option key={index} value={item}>
              {item.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {/* --- Price Range --- */}
      <h1 className="price-heading">Price Range</h1>
      <div className="price-range-container">
        <label className="price-display" htmlFor="price-slider">
          Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
        </label>
        <input
          type="range"
          id="price-slider"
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
  );
};

export default FilterSection;
