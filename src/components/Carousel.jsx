import React, { useContext, useEffect } from "react";
import Slider from "react-slick";
import {  getData } from "../context/DataContext";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Carousel.css";
import Category from "./Category";

const Carousel = () => {
  const { data, fetchAllProducts } = getData()

  useEffect(() => {
    fetchAllProducts();
  }, []);

 const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    arrows: false,
  };

  return (
    <div className="carousel-wrapper">
      <Slider {...settings}>
        {data?.slice(0, 8).map((item) => (
          <div key={item.id} className="carousel-slide">
  <div className="carousel-left">
    <img
      src={item.images?.[0] || "https://via.placeholder.com/400x400"}
      alt={item.title}
    />
  </div>

  <div className="carousel-right">
    <p className="tagline">Powering Your World with the Best in Electronics.</p>
    <h2 className="title">{item.title}</h2>
    <p className="description">{item.description?.slice(0, 150)}...</p>
    <button className="shop-btn">Shop Now</button>
  </div>
</div>

        ))}
      </Slider>
        
    </div>
  );
};

export default Carousel;
