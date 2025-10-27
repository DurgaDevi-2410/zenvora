import React from 'react';
// 1. Import the useNavigate hook from react-router-dom
import { useNavigate } from 'react-router-dom'; 
import './About.css'; 

const About = () => {
    // 2. Initialize the hook
    const navigate = useNavigate();

    // 3. Define the click handler function
    const handleStartShopping = () => {
        // Change '/products' to the actual path of your product page
        navigate('/products'); 
    };

    return (
        <div className="about-page-container">
            <div className="about-content-box">

                {/* Main Heading with the new name */}
                <h1 className="main-heading">About Zenvora</h1>

                <p className="intro-paragraph">
                    Welcome to <span className="highlight-zenvora">Zenvora</span>, your one-stop destination for the latest and greatest in electronics. From cutting-edge gadgets to must-have accessories, we're here to power up your tech life with premium products and unbeatable service.
                </p>

                <h2 className="section-heading red-text">Our Mission</h2>

                <p className="section-paragraph">
                    At Zenvora, our mission is to make innovative technology accessible to everyone. We're passionate about connecting people with the tools and tech they need to thrive in a digital world — all at competitive prices and delivered with speed and care.
                </p>

                <h2 className="section-heading red-text">Why Choose Zenvora?</h2>

                <ul className="list-why-choose">
                    <li>Top-quality electronic products from trusted brands</li>
                    <li>Lightning-fast and secure shipping</li>
                    <li>Reliable customer support, always ready to help</li>
                    <li>Easy returns and hassle-free shopping experience</li>
                </ul>

                <h2 className="section-heading red-text">Our Vision</h2>

                <p className="section-paragraph">
                    We envision a future where technology elevates everyday life. At Zenvora, we're committed to staying ahead of the curve, offering cutting-edge solutions that are both practical and affordable.
                </p>

                <div className="join-family-section">
                    <h2 className="join-heading red-text">Join the Zenvora Family</h2>
                    <p className="join-paragraph">
                        Whether you're a tech enthusiast, a professional, or just looking for something cool and functional — Zenvora has something for everyone.
                    </p>
                    {/* 4. Attach the click handler to the button */}
                    <button 
                        className="start-shopping-button"
                        onClick={handleStartShopping} 
                    >
                        Start Shopping
                    </button>
                </div>
            </div>
        </div>
    );
}

export default About;