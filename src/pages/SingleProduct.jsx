import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Loading from "../assets/src_assets_Loading4.webm";
import { Breadcrumb } from "react-bootstrap";
import "./SingleProduct.css";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { IoCartOutline } from "react-icons/io5";

const SingleProduct = () => {
  const { id } = useParams();
  const [singleProduct, setSingleProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();

  const { cartItem, addToCart } = useCart();

  // ✅ Discount Calculation
  const calculateDiscountedPrice = (price, discountPercentage) => {
    if (!price || !discountPercentage) return price;
    const discountAmount = price * (discountPercentage / 100);
    return (price - discountAmount).toFixed(0);
  };

  // ✅ Fetch Single Product
  const getSingleProduct = async () => {
    try {
      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      setSingleProduct(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching product:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    getSingleProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="video">
        <video muted autoPlay loop>
          <source src={Loading} type="video/webm" />
        </video>
      </div>
    );
  }

  if (!singleProduct) {
    return <p className="product-not-found">Product not found</p>;
  }

  const originalPrice = singleProduct.price;
  const discount = singleProduct.discountPercentage;
  const finalPrice = calculateDiscountedPrice(originalPrice, discount);

  // ✅ Total Price based on quantity
  const totalPrice = (finalPrice * quantity).toFixed(0);

  const subCategory = singleProduct.category.toUpperCase();
  const subBrand = singleProduct.brand
    ? singleProduct.brand.toUpperCase()
    : "GENERAL";

  // ✅ Add to Cart Handler
  const handleAddToCart = () => {
    const isAlreadyInCart = cartItem?.some(
      (item) => item.id === singleProduct.id
    );

    if (isAlreadyInCart) {
      toast.warning("This product is already in your cart!", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "light",
      });
    } else {
      const productWithQuantity = { ...singleProduct, quantity };
      addToCart(productWithQuantity);

      toast.success("Product added to cart successfully!", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "light",
      });
    }
  };

  // ✅ Buy Now Handler
  const handleBuyNow = () => {
    const productWithQuantity = { ...singleProduct, quantity };
    navigate("/buy", { state: { product: productWithQuantity } });
  };

  return (
    <div className="single-product-container">
      {/* --- Breadcrumb --- */}
      <Breadcrumb className="custom-breadcrumb">
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>
          Home
        </Breadcrumb.Item>
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/products" }}>
          Products
        </Breadcrumb.Item>
        <Breadcrumb.Item active>{singleProduct.title}</Breadcrumb.Item>
      </Breadcrumb>

      {/* --- Product Content --- */}
      <div className="product-main-content">
        {/* Left: Image */}
        <div className="product-image-area">
          <img
            src={singleProduct.thumbnail}
            alt={singleProduct.title}
            className="product-image"
          />
        </div>

        {/* Right: Details */}
        <div className="product-details">
          <h1 className="product-title">{singleProduct.title}</h1>

          <div className="product-sub-info">
            {subBrand} / {subCategory}
          </div>

          {/* --- Price Section --- */}
          <div className="price-section">
            <span className="final-price">₹{totalPrice}</span>
            <span className="original-price-strikethrough">
              ₹{(originalPrice * quantity).toFixed(0)}
            </span>
            <span className="discount-badge">{discount.toFixed(0)}% OFF</span>
          </div>

          {/* --- Description --- */}
          <p className="product-description">{singleProduct.description}</p>

          <hr className="detail-separator" />

          {/* --- Quantity and Buttons --- */}
          <div className="purchase-controls">
            <div className="quantity-control">
              <span className="quantity-label">Quantity:</span>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.max(1, Number(e.target.value)))
                }
                className="quantity-input"
              />
            </div>

            <div className="buttons-group">
              <button className="add-to-cart-button" onClick={handleAddToCart}>
                <IoCartOutline
                  className="cart-icon"
                  style={{ color: "white" }}
                />{" "}
                Add to Cart
              </button>

              <button className="buy-now-button" onClick={handleBuyNow}>
                🛍️ Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
