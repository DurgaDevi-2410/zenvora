import React from 'react';
// Import the necessary icons from react-icons/fa
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from 'react-icons/fa';
import "./Footer.css"

const Footer = () => {
    // Data structures for the links and social media
    const customerServiceLinks = [
        { name: "Contact Us", href: "#contact" },
        { name: "Shipping & Returns", href: "#shipping-returns" },
        { name: "FAQs", href: "#faqs" },
        { name: "Order Tracking", href: "#order-tracking" },
        { name: "Size Guide", href: "#size-guide" },
    ];

    const socialMediaIcons = [
        { icon: FaFacebookF, href: "#facebook" },
        { icon: FaInstagram, href: "#instagram" },
        { icon: FaTwitter, href: "#twitter" },
        { icon: FaPinterestP, href: "#pinterest" },
    ];

    return (
        <footer className="footer-section">
            <div className="footer-top-container">
                
                {/* 1. Company Info Column */}
                <div className="footer-col footer-col-info">
                    <h2 className="footer-logo">Zenvora</h2>
                    <p className="footer-tagline">
                        Powering Your World with the Best in Electronics.
                    </p>
                    <div className="footer-contact-info">
                        <p>123,K.K NAGAR MADURAI-9.</p>
                        <p>Email: <a href="mailto:support@zaptro.com">support@Zenvora.com</a></p>
                        <p>Phone: (123) 456-7890</p>
                    </div>
                </div>

                {/* 2. Customer Service Column (Links) */}
                <div className="footer-col">
                    <h3 className="footer-heading">Customer Service</h3>
                    <ul className="footer-links">
                        {customerServiceLinks.map((link, index) => (
                            <li key={index}>
                                <a href={link.href}>{link.name}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 3. Follow Us Column (Social Icons) */}
                <div className="footer-col footer-col-social">
                    <h3 className="footer-heading">Follow Us</h3>
                    <div className="social-icons">
                        {socialMediaIcons.map((social, index) => (
                            <a href={social.href} key={index} target="_blank" rel="noopener noreferrer" className="social-icon-link">
                                <social.icon size={20} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* 4. Stay in the Loop Column (Newsletter) */}
                <div className="footer-col footer-col-newsletter">
                    <h3 className="footer-heading">Stay in the Loop</h3>
                    <p className="newsletter-text">
                        Subscribe to get special offers, free giveaways, and more
                    </p>
                    <div className="newsletter-form">
                        <input 
                            type="email" 
                            placeholder="Your email address" 
                            className="newsletter-input" 
                            aria-label="Your email address"
                        />
                        <button className="newsletter-button">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            {/* Footer Bottom (Copyright) */}
            <div className="footer-bottom">
                <p className="copyright">
                    &copy; 2025 <span className="copyright-brand">Zenvora</span>. All rights reserved
                </p>
            </div>
        </footer>
    );
};

export default Footer;