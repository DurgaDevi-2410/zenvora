import React, { useEffect, useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";
import {
  FaShoppingCart,
  FaMapMarkerAlt,
  FaCaretDown,
  FaArrowUp,
} from "react-icons/fa";
import { CgClose } from "react-icons/cg";
import { useLocation } from "react-router-dom";
import "./Navbar.css";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import { useCart } from "../context/CartContext";

const MyNavbar = ({
  userLocation,
  getLocation,
  openDropdown,
  setOpenDropdown,
}) => {
  const { cartItem } = useCart();
  const [showScrollButton, setShowScrollButton] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;
  const brandName = "Zanvora";

  const toggleDropdown = () => setOpenDropdown(!openDropdown);

  useEffect(() => {
    const handleScroll = () => setShowScrollButton(window.scrollY > 200);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <Navbar expand="lg" fixed="top" className="custom-navbar shadow-sm bg-white">
        <Container fluid className="align-items-center justify-content-between">

          {/* 🍔 Left Corner - Hamburger + Brand */}
          <div className="d-flex align-items-center brand-wrap">
            <Navbar.Toggle
              aria-controls="basic-navbar-nav"
              className="border-0 hamburger"
            />
            <Navbar.Brand href="/" className="brand-text ms-2">
              <span className="brand-red">{brandName[0]}</span>
              {brandName.substring(1)}
            </Navbar.Brand>
          </div>

          {/* 📍 Location */}
          <div className="location-selector d-none d-lg-flex align-items-center position-relative">
            <FaMapMarkerAlt className="location-icon" />
            <div className="ms-2 me-1">
              {userLocation ? (
                <p className="location-text mb-0">
                  {userLocation.county || userLocation.city || "Unknown"} <br />
                  {userLocation.state || "Unknown"}
                </p>
              ) : (
                <span className="add-address">Add Address</span>
              )}
            </div>
            <FaCaretDown
              className="dropdown-toggle-icon"
              onClick={toggleDropdown}
            />
            {openDropdown && (
              <div className="location-dropdown show">
                <div className="dropdown-header">
                  <h6 className="change-location">
                    <b>Change Location</b>
                    <span className="close-icon" onClick={toggleDropdown}>
                      <CgClose />
                    </span>
                  </h6>
                  <button onClick={getLocation} className="my-location">
                    Detect my location
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 🌐 Menu Links */}
          <Navbar.Collapse
            id="basic-navbar-nav"
            className="justify-content-center mt-3 mt-lg-0"
          >
            <Nav className="nav-links-group text-center text-lg-start">
              <LinkContainer to="/">
                <Nav.Link
                  className={currentPath === "/" ? "nav-link-active" : ""}
                >
                  Home
                </Nav.Link>
              </LinkContainer>
              <LinkContainer to="/products">
                <Nav.Link
                  className={currentPath === "/products" ? "nav-link-active" : ""}
                >
                  Products
                </Nav.Link>
              </LinkContainer>
              <LinkContainer to="/about">
                <Nav.Link
                  className={currentPath === "/about" ? "nav-link-active" : ""}
                >
                  About
                </Nav.Link>
              </LinkContainer>
              <LinkContainer to="/contact">
                <Nav.Link
                  className={currentPath === "/contact" ? "nav-link-active" : ""}
                >
                  Contact
                </Nav.Link>
              </LinkContainer>
            </Nav>
          </Navbar.Collapse>

          {/* 🛒 Cart + User */}
          <div className="d-flex align-items-center gap-3">
            <LinkContainer to="/cart">
              <Nav.Link className="cart-icon-link">
                <div className="cart-icon-container position-relative">
                  <FaShoppingCart className="cart-icon" />
                  <span className="cart-count badge rounded-circle bg-danger position-absolute translate-middle">
                    {cartItem?.length || 0}
                  </span>
                </div>
              </Nav.Link>
            </LinkContainer>

            <div>
              <SignedOut>
                <SignInButton className="button-signin bg-danger" />
              </SignedOut>
              <SignedIn>
                <UserButton className="user-button" />
              </SignedIn>
            </div>
          </div>
        </Container>
      </Navbar>

      {/* ⬆ Scroll Button */}
      {showScrollButton && (
        <button className="scroll-to-top-btn" onClick={scrollToTop}>
          <FaArrowUp />
        </button>
      )}
    </>
  );
};

export default MyNavbar;
