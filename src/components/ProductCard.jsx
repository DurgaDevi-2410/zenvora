import React from "react";
import { IoCartOutline } from "react-icons/io5";
import "./ProductCard.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { cartItem, addToCart } = useCart();

  const handleAddToCart = () => {
    const isAlreadyInCart = cartItem?.some((item) => item.id === product.id);

    if (isAlreadyInCart) {
      toast.warning("This product is already in the cart!", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "light",
      });
    } else {
      addToCart(product);
      toast.success("Product is added to cart!", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "light",
      });
    }
  };

  // ✅ Handle Buy Now
  const handleBuyNow = () => {
    console.log("Navigating with product:", product);
    navigate("/buy", { state: { product } });
  };

  return (
    <div className="product-card">
      <img
        src={
          product.images && product.images.length > 0 ? product.images[0] : ""
        }
        alt={product.title}
        onClick={() => navigate(`/products/${product.id}`)}
      />
      <h1>{product.title}</h1>
      <p>₹{product.price}</p>

      <div className="product-buttons">
        <button onClick={handleAddToCart}>
          <IoCartOutline /> Add to Cart
        </button>
        <button className="buy-now" onClick={handleBuyNow}>
          🛍️ Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
