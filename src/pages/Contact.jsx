import React from 'react';
import './Contact.css'; // Import the CSS file

const Contact = () => {
    return (
        <div className="contact-page-container">
            <div className="contact-card">
                {/* Main Heading with the company name Zenvora in the design style */}
                <h1 className="contact-heading">
                    Get in Touch with <span className="highlight-text">Zenvora</span>
                </h1>

                <div className="contact-content">
                    {/* Left Column: Contact Information */}
                    <div className="contact-info-section">
                        <h2 className="info-title">Contact Info</h2>
                        <p className="info-support-text">
                            Have a question or need support? We're here to help you with your electronics journey.
                        </p>

                        <div className="info-details">
                            {/* Address Detail */}
                            <div className="detail-item">
                                <span className="icon">📍</span>
                                <p className="detail-text">
                                    <span className="detail-label">Address:</span> 123 Tech Lane, Kolkata, India
                                </p>
                            </div>

                            {/* Email Detail */}
                            <div className="detail-item">
                                <span className="icon">✉️</span>
                                <p className="detail-text">
                                    <span className="detail-label">Email:</span> support@zenvora.com
                                </p>
                            </div>

                            {/* Phone Detail */}
                            <div className="detail-item">
                                <span className="icon">📞</span>
                                <p className="detail-text">
                                    <span className="detail-label">Phone:</span> +91 98/65 43210
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <form className="contact-form">
                        {/* Name Input */}
                        <label htmlFor="name" className="form-label">Your Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="John Doe"
                            className="form-input"
                            required
                        />

                        {/* Email Input */}
                        <label htmlFor="email" className="form-label">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="john@example.com"
                            className="form-input"
                            required
                        />

                        {/* Message Input (Textarea) */}
                        <label htmlFor="message" className="form-label">Your Message</label>
                        <textarea
                            id="message"
                            name="message"
                            placeholder="Type your message...."
                            className="form-textarea"
                            required
                        ></textarea>

                        {/* Send Message Button */}
                        <button type="submit" className="send-message-button">
                            Send Message ✨
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Contact;