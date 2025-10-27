import React, { useEffect, useState } from "react";
import { getData } from "../context/DataContext";
import FilterSection from "../components/FilterSection";
import ProductCard from "../components/ProductCard";
import Loading from "../assets/src_assets_Loading4.webm";
import Pagination from "../components/Pagination"; // Make sure this exists
import "./Products.css";

const Products = () => {
  const { data, fetchAllProducts } = getData();

  // ✅ State variables
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchAllProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ✅ Pagination handler
  const pageHandler = (selectedPage) => {
    setPage(selectedPage);
  };

  // ✅ Filtering logic
  const filteredData = data?.filter((item) => {
    const matchesSearch = item.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      item.category?.toLowerCase() === category.toLowerCase();

    const matchesBrand =
      brand === "All" || item.brand?.toLowerCase() === brand.toLowerCase();

    const matchesPrice =
      item.price >= priceRange[0] && item.price <= priceRange[1];

    return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
  });

  // ✅ Reset filters function
  const handleResetFilters = () => {
    setSearch("");
    setCategory("All");
    setBrand("All");
    setPriceRange([0, 5000]);
  };

  // ✅ Pagination calculations
  const itemsPerPage = 8;
  const totalPages = Math.ceil(filteredData?.length / itemsPerPage);

  return (
    <div className="products-container">
      {data?.length > 0 ? (
        <div className="products-content">
          <FilterSection
            search={search}
            setSearch={setSearch}
            brand={brand}
            setBrand={setBrand}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            category={category}
            setCategory={setCategory}
            handleResetFilters={handleResetFilters}
          />

          <div className="products-list">
            {filteredData?.length > 0 ? (
              filteredData
                .slice((page - 1) * itemsPerPage, page * itemsPerPage)
                .map((product, index) => (
                  <ProductCard key={index} product={product} />
                ))
            ) : (
              <img src={Products} alt="" />
              // <p className="no-products">No products found 😔</p>
            )}
          </div>

          {/* ✅ Pagination component */}
          {totalPages > 1 && (
            <Pagination
              page={page}
              totalPages={totalPages}
              pageHandler={pageHandler}
            />
          )}
        </div>
      ) : (
        <div className="video">
          <video muted autoPlay loop>
            <source src={Loading} type="video/webm" />
          </video>
        </div>
      )}
    </div>
  );
};

export default Products;
