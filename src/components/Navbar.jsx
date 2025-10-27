import React, { useEffect, useState } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { FaShoppingCart, FaMapMarkerAlt, FaCaretDown, FaArrowUp } from 'react-icons/fa';
import { CgClose } from 'react-icons/cg';
import { useLocation } from 'react-router-dom';
import './Navbar.css';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';
import { useCart } from '../context/CartContext';

const MyNavbar = ({ userLocation, getLocation, openDropdown, setOpenDropdown }) => {
  const { cartItem } = useCart();
  const [showScrollButton, setShowScrollButton] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;
  const brandName = "Zenvora";

  const toggleDropdown = () => setOpenDropdown(!openDropdown);

  // ✅ Show scroll-to-top button on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowScrollButton(true);
      } else {
        setShowScrollButton(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <Navbar expand="lg" className="custom-navbar shadow-sm">
        <Container fluid>
          {/* Brand & Location */}
          <div className="d-flex align-items-center">
            <Navbar.Brand href="/" className="brand-text me-4">
              <span className="brand-red">{brandName[0]}</span>
              {brandName.substring(1)}
            </Navbar.Brand>

            <div className="location-selector d-flex align-items-center me-4 position-relative">
              <FaMapMarkerAlt className="location-icon" />
              <div className="d-flex flex-column ms-1 me-1">
                {userLocation ? (
                  <div className="userlocation">
                    <p>
                      {userLocation.county || userLocation.city || "Unknown County"}<br />
                      {userLocation.state || "Unknown State"}
                    </p>
                  </div>
                ) : (
                  <span>Add Address</span>
                )}
              </div>
              <FaCaretDown className="dropdown-toggle-icon" onClick={toggleDropdown} />

              {/* Dropdown Content */}
              {openDropdown && (
                <div className="location-dropdown show">
                  <div className="dropdown-header">
                    <h6 className='change-location'>
                      <b>Change Location</b>
                      <span className="close-icon" onClick={toggleDropdown}><CgClose /></span>
                    </h6>
                    <button onClick={getLocation} className='my-location'>Detect my location</button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navbar Links & Icons */}
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mx-auto nav-links-group">
              <LinkContainer to="/">
                <Nav.Link className={currentPath === '/' ? 'nav-link-active' : ''}>Home</Nav.Link>
              </LinkContainer>
              <LinkContainer to="/products">
                <Nav.Link className={currentPath === '/products' ? 'nav-link-active' : ''}>Products</Nav.Link>
              </LinkContainer>
              <LinkContainer to="/about">
                <Nav.Link className={currentPath === '/about' ? 'nav-link-active' : ''}>About</Nav.Link>
              </LinkContainer>
              <LinkContainer to="/contact">
                <Nav.Link className={currentPath === '/contact' ? 'nav-link-active' : ''}>Contact</Nav.Link>
              </LinkContainer>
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
                  <SignInButton className="button-signin" />
                </SignedOut>
                <SignedIn>
                  <UserButton />
                </SignedIn>
              </div>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ✅ Scroll-to-top button */}
      {showScrollButton && (
        <button className="scroll-to-top-btn" onClick={scrollToTop}>
          <FaArrowUp />
        </button>
      )}
    </>
  );
};

export default MyNavbar;
