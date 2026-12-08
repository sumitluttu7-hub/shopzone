function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>
            Shop<span>Zone</span>
          </h2>

          <p>
            Your one-stop destination for quality products
            at amazing prices.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>Products</p>
          <p>My Orders</p>
        </div>

        <div className="footer-support">
          <h3>Customer Support</h3>
          <p>Help Center</p>
          <p>Returns</p>
          <p>Privacy Policy</p>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@shopzone.com</p>
          <p>Phone: +91 9876543210</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 ShopZone. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;