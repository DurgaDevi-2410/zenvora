import React from "react";
import Carousel from "../components/Carousel";
import MidBanner from "../components/MidBanner";
import Category from "../components/Category";
import Features from "../components/Features";
import ProductsList from "../components/ProductsList";

const Home = () => {
  return (
    <div>
      <Carousel />
      <Category />
      <MidBanner />
      <Features />
      {/* <ProductsList /> */}
    </div>
  );
};

export default Home;
