import { useState } from "react";

function Navbar({
  cartCount,
  onCartClick,
  onLoginClick,
  onOrdersClick,
  onWishlistClick,
  wishlistCount,
  onAdminClick,
  onSearch
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  function closeMenu(action) {
    if (action) {
      action();
    }
    setMenuOpen(false);
  }

  function handleSearch() {
    onSearch(searchText);
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="logo" onClick={() => closeMenu(onSearch.bind(null, ""))}>
        Shop<span>Zone</span>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search for products..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={menuOpen ? "nav-actions show-menu" : "nav-actions"}>
        <button className="nav-btn" onClick={() => closeMenu(onLoginClick)}>
          👤 Login
        </button>

        <button className="nav-btn" onClick={() => closeMenu(onAdminClick)}>
          ⚙️ Admin
        </button>

        <button className="nav-btn" onClick={() => closeMenu(onOrdersClick)}>
          📦 My Orders
        </button>

        <button className="nav-btn" onClick={() => closeMenu(onWishlistClick)}>
          ❤️ Wishlist <span>{wishlistCount}</span>
        </button>

        <button className="cart-btn" onClick={() => closeMenu(onCartClick)}>
          🛒 Cart <span>{cartCount}</span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;