import axios from "axios";
import { createContext, useContext, useState } from "react";

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState([]);

  const fetchAllProducts = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/products?limit=200");
      setData(res.data.products); // ✅ fix: products are inside res.data.products
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

   const getUniqueCategory = (data, property) => {
    if (!data || data.length === 0) return [];

    let newVal = data.map((curElem) => curElem[property]?.name || curElem[property]);
    newVal = ["All",...new Set(newVal.filter(Boolean))];
    return newVal;
  };

  const categoryOnlyData = getUniqueCategory(data, "category")
  const brandOnlyData = getUniqueCategory(data,"brand")

  return (
    <DataContext.Provider value={{ data, setData,  fetchAllProducts, categoryOnlyData, brandOnlyData }}>
      {children}
    </DataContext.Provider>
  );
};

export const getData = () => useContext(DataContext);
