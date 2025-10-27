// src/pages/Cart.jsx
import React, { useState, useMemo } from "react";
import { useCart } from "../context/CartContext";
import "./Cart.css";
import { useUser } from "@clerk/clerk-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Cart = () => {
  const { cartItem, incrementQuantity, decrementQuantity, removeItem } = useCart();
  const { isLoaded, user } = useUser();

  const [deliveryInfo, setDeliveryInfo] = useState({
    fullName: "",
    address: "",
    state: "",
    postCode: "",
    country: "",
    phone: "",
  });

  // Fill user details
  const handleDetectLocation = () => {
    if (!isLoaded || !user) {
      toast.warn("User not loaded yet. Please wait or sign in.");
      return;
    }

    setDeliveryInfo({
      fullName: user.fullName || "",
      address: user.publicMetadata?.address || "",
      state: user.publicMetadata?.state || "",
      postCode: user.publicMetadata?.postCode || "",
      country: user.publicMetadata?.country || "",
      phone: user.phoneNumbers?.[0]?.phoneNumber || "",
    });

    toast.success("User location detected successfully!");
  };

  // Handle input changes
  const handleChange = (e) => {
    setDeliveryInfo({ ...deliveryInfo, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("✅ Delivery info saved successfully!");
    console.log("Delivery Info Submitted:", deliveryInfo);
  };

  // Proceed to checkout
  const handleCheckout = () => {
    if (cartItem.length === 0) {
      toast.error("Cart is empty! Add some items first.");
      return;
    }

    toast.info("🚚 Your order will be delivered in 2 days!");
  };

  // Totals calculation
  const { itemsTotal, deliveryCharge, handlingCharge, grandTotal } = useMemo(() => {
    const total = cartItem.reduce(
      (sum, item) => sum + item.price * (item.quantity || 1),
      0
    );
    const delivery = total > 1000 ? 0 : 25;
    const handling = 5;
    return {
      itemsTotal: total,
      deliveryCharge: delivery,
      handlingCharge: handling,
      grandTotal: total + delivery + handling,
    };
  }, [cartItem]);

  return (
    <div className="cart-page">
      <ToastContainer position="top-center" autoClose={2000} hideProgressBar />

      {cartItem.length > 0 ? (
        <div className="cart-main">
          {/* LEFT SIDE */}
          <div className="cart-left">
            <h1 className="cart-title">My Cart ({cartItem.length})</h1>

            <div className="cart-items-list">
              {cartItem.map((item) => (
                <div key={item.id} className="cart-item-card">
                  <div className="item-details-wrapper">
                    <img
                      src={item.images?.[0] || ""}
                      alt={item.title}
                      className="item-image"
                    />
                    <div className="item-info">
                      <h2 className="item-title">{item.title}</h2>
                      <p className="item-price">₹{item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex-spacer"></div>
                    <div className="quantity-controls">
                      <button onClick={() => decrementQuantity(item.id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => incrementQuantity(item.id)}>+</button>
                    </div>
                    <button
                      className="delete-button"
                      onClick={() => removeItem(item.id)}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* DELIVERY FORM */}
            <div className="delivery-section">
              <h2>Delivery Info</h2>
              <form className="delivery-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={deliveryInfo.fullName}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Address"
                  value={deliveryInfo.address}
                  onChange={handleChange}
                  required
                />
                <div className="form-row">
                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={deliveryInfo.state}
                    onChange={handleChange}
                  />
                  <input
                    type="text"
                    name="postCode"
                    placeholder="Postcode"
                    value={deliveryInfo.postCode}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-row">
                  <input
                    type="text"
                    name="country"
                    placeholder="Country"
                    value={deliveryInfo.country}
                    onChange={handleChange}
                  />
                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={deliveryInfo.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="delivery-buttons">
                  <button type="submit" className="btn-submit">
                    Submit
                  </button>
                  <button
                    type="button"
                    className="btn-detect"
                    onClick={handleDetectLocation}
                  >
                    Detect Location
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="bill-details">
            <h2>Bill Details</h2>
            <div className="bill-row">
              <span>🧾 Items total</span>
              <span>₹{itemsTotal.toFixed(2)}</span>
            </div>
            <div className="bill-row">
              <span>🚚 Delivery charge</span>
              {deliveryCharge === 0 ? (
                <span>
                  <del>₹25</del> FREE
                </span>
              ) : (
                <span>₹{deliveryCharge.toFixed(2)}</span>
              )}
            </div>
            <div className="bill-row">




              
              <span>📦 Handling charge</span>
              <span>₹{handlingCharge.toFixed(2)}</span>
            </div>
            <hr />
            <div className="bill-row total">
              <span>Grand Total</span>
              <span>₹{grandTotal.toFixed(2)}</span>
            </div>

            <div className="promo-section">
              <input type="text" placeholder="Enter code" />
              <button>Apply</button>
            </div>

            <button className="btn-checkout" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      ) : (
        <div className="cart-empty">Your cart is empty</div>
      )}
    </div>
  );
};

export default Cart;
