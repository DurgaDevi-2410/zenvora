import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Buy.css";

const Buy = () => {
  const location = useLocation();
  const { product } = location.state || {};

  // ✅ Default quantity and price handling
  const pricePerItem = product?.price || 0;
  const quantity = product?.quantity || 1;
  const totalPrice = product?.totalPrice || pricePerItem * quantity;

  // ✅ State variables
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMode, setPaymentMode] = useState("");
  const [onlineMethod, setOnlineMethod] = useState("");
  const [cardDetails, setCardDetails] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: "",
  });
  const [upiId, setUpiId] = useState("");
  const [step, setStep] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!phone || !address || !paymentMode) {
      alert("Please fill all required details!");
      return;
    }

    if (paymentMode === "Online Payment") {
      if (!onlineMethod) {
        alert("Please select an online payment method!");
        return;
      }

      if (onlineMethod === "Card") {
        if (
          !cardDetails.name ||
          !cardDetails.number ||
          !cardDetails.expiry ||
          !cardDetails.cvv
        ) {
          alert("Please fill all card details!");
          return;
        }
      }

      if (onlineMethod === "GPay" && !upiId) {
        alert("Please enter your UPI ID!");
        return;
      }
    }

    setStep(2);
  };

  return (
    <div className="buy-page">
      {product ? (
        <>
          {/* 🧾 Step 1: Checkout Form */}
          {step === 1 && (
            <div className="checkout-container">
              <h2>🛒 Checkout</h2>
              <div className="checkout-content">
                <img
                  src={product.thumbnail || (product.images && product.images[0])}
                  alt={product.title}
                  className="checkout-image"
                />
                <div className="checkout-details">
                  <h3>{product.title}</h3>
                  <p>Price per item: ₹{pricePerItem}</p>
                  <p>Quantity: {quantity}</p>

                  {/* ✅ Total Amount (always correct even if quantity = 1) */}
                  <h4 className="total-amount">Total Amount: ₹{totalPrice}</h4>

                  <p>Category: {product.category}</p>

                  <form className="checkout-form" onSubmit={handleSubmit}>
                    <label>📞 Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter your phone number"
                      required
                    />

                    <label>🏠 Address</label>
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Enter your delivery address"
                      required
                    ></textarea>

                    <label>💳 Payment Mode</label>
                    <select
                      value={paymentMode}
                      onChange={(e) => setPaymentMode(e.target.value)}
                      required
                    >
                      <option value="">Select</option>
                      <option value="Cash on Delivery">Cash on Delivery</option>
                      <option value="Online Payment">Online Payment</option>
                    </select>

                    {/* 🪙 Online Payment Details */}
                    {paymentMode === "Online Payment" && (
                      <>
                        <label>🪙 Select Online Method</label>
                        <select
                          value={onlineMethod}
                          onChange={(e) => setOnlineMethod(e.target.value)}
                          required
                        >
                          <option value="">Select</option>
                          <option value="GPay">GPay</option>
                          <option value="Card">Card</option>
                        </select>

                        {/* ✅ GPay Fields */}
                        {onlineMethod === "GPay" && (
                          <>
                            <label>Enter your UPI ID</label>
                            <input
                              type="text"
                              value={upiId}
                              onChange={(e) => setUpiId(e.target.value)}
                              placeholder="example@upi"
                              required
                            />
                          </>
                        )}

                        {/* ✅ Card Payment Fields */}
                        {onlineMethod === "Card" && (
                          <>
                            <label>Cardholder Name</label>
                            <input
                              type="text"
                              value={cardDetails.name}
                              onChange={(e) =>
                                setCardDetails({
                                  ...cardDetails,
                                  name: e.target.value,
                                })
                              }
                              placeholder="Name on Card"
                              required
                            />

                            <label>Card Number</label>
                            <input
                              type="text"
                              maxLength="16"
                              value={cardDetails.number}
                              onChange={(e) =>
                                setCardDetails({
                                  ...cardDetails,
                                  number: e.target.value.replace(/\D/g, ""),
                                })
                              }
                              placeholder="1234 5678 9012 3456"
                              required
                            />

                            <div className="card-inputs">
                              <div>
                                <label>Expiry Date</label>
                                <input
                                  type="text"
                                  placeholder="MM/YY"
                                  maxLength="5"
                                  value={cardDetails.expiry}
                                  onChange={(e) =>
                                    setCardDetails({
                                      ...cardDetails,
                                      expiry: e.target.value,
                                    })
                                  }
                                  required
                                />
                              </div>
                              <div>
                                <label>CVV</label>
                                <input
                                  type="password"
                                  maxLength="3"
                                  placeholder="***"
                                  value={cardDetails.cvv}
                                  onChange={(e) =>
                                    setCardDetails({
                                      ...cardDetails,
                                      cvv: e.target.value.replace(/\D/g, ""),
                                    })
                                  }
                                  required
                                />
                              </div>
                            </div>
                          </>
                        )}
                      </>
                    )}

                    <button type="submit" className="payment-btn">
                      Proceed to Payment
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* ✅ Step 2: Confirmation */}
          {step === 2 && (
            <div className="confirmation-box">
              {paymentMode === "Cash on Delivery" ? (
                <>
                  <h2>✅ Order Confirmed!</h2>
                  <p>Thank you! Your order has been placed successfully.</p>
                  <p>
                    Payment Mode: <b>Cash on Delivery</b>
                  </p>
                  <p>
                    Item: <b>{product.title}</b>
                  </p>
                  <p>Quantity: {quantity}</p>
                  <p>Total Amount: ₹{totalPrice}</p>
                  <p>Delivery Address:</p>
                  <p className="address-box">{address}</p>
                </>
              ) : (
                <>
                  <h2>✅ Payment Successful!</h2>
                  <p>
                    Your payment via{" "}
                    <b>{onlineMethod === "GPay" ? "GPay" : "Card"}</b> has been
                    processed.
                  </p>
                  <p>
                    Order placed for <b>{product.title}</b> (x{quantity})
                  </p>
                  <p>Total Amount: ₹{totalPrice}</p>
                  <p>Delivery Address:</p>
                  <p className="address-box">{address}</p>
                </>
              )}
            </div>
          )}
        </>
      ) : (
        <p>No product selected.</p>
      )}
    </div>
  );
};

export default Buy;
