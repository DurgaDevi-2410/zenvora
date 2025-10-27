import React from "react";
import { Truck, Lock, RotateCcw, Clock } from "lucide-react";
import "./Features.css"

const features = [
  { icon: Truck, text: "Free Shipping", subtext: "On orders over ₹100" },
  { icon: Lock, text: "Secure Payment", subtext: "100% protected payments" },
  { icon: RotateCcw, text: "Easy Returns", subtext: "30-day return policy" },
  { icon: Clock, text: "24/7 Support", subtext: "Dedicated customer service" },
];

const Features = () => {
  return (
    <div className="features-section">
      <div className="features-container">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div className="feature-card" key={index}>
              <Icon size={40} strokeWidth={1.5} />
              <div className="feature-text">
                <p className="feature-title">{feature.text}</p>
                <p className="feature-subtext">{feature.subtext}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Features;
