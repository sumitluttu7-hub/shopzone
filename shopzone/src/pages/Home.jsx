import { useState, useEffect } from "react";

import ProductCard from "../components/ProductCard";

function Home({ products, onAddToCart, onViewDetails, onAddToWishlist, searchQuery }) {
  const [search, setSearch] = useState( searchQuery ||"");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  useEffect(() => {
  setSearch(searchQuery || "");
  setCurrentPage(1);
}, [searchQuery]);

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category))
  ];

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "low-high") return a.price - b.price;
      if (sort === "high-low") return b.price - a.price;
      if (sort === "a-z") return a.name.localeCompare(b.name);
      if (sort === "z-a") return b.name.localeCompare(a.name);
      if (sort === "rating") return b.rating - a.rating;
      return 0;
    });

  const productsPerPage = 4;
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );
  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  return (
    <main>
      <section className="hero">
        <div>
          <p className="hero-tag">WELCOME TO SHOPZONE</p>
          <h1>
            Discover Your
            <br />
            Favorite Products
          </h1>
          <p className="hero-text">
            Find the best products at amazing prices.
          </p>
          <button
            className="shop-btn"
            onClick={() =>
              document.getElementById("products").scrollIntoView({
                behavior: "smooth"
              })
            }
          >
            Shop Now
          </button>
        </div>
        <div className="hero-icon">🛍️</div>
      </section>
      <div className="offer-banner">
        <div className="offer-content">
          <span className="offer-label">SHOPZONE SPECIAL</span>
          <h2>Shopping Made Better!</h2>
          <p>Discover amazing products at great prices.</p>

          <button
            onClick={() =>
              document.getElementById("products").scrollIntoView({
                behavior: "smooth"
              })
            }
          >
            Explore Products →
          </button>
        </div>

        <div className="offer-visual">
          🛍️
        </div>
      </div>
      <section className="category-showcase">
        <div className="category-showcase-heading">
          <h2>Shop By Category</h2>
          <p>Explore our popular collections</p>
        </div>

        <div className="category-showcase-grid">
          {categories.map((item) => {
            const icons = {
              All: "🛍️",
              Electronics: "🎧",
              Fashion: "👕",
              "Home & Living": "🏠"
            };

            return (
              <button
                className={
                  category === item
                    ? "showcase-category active"
                    : "showcase-category"
                }
                key={item}
                onClick={() => {
                  setCategory(item);
                  setCurrentPage(1);
                  document.getElementById("products").scrollIntoView({
                    behavior: "smooth"
                  });
                }}
              >
                <span className="category-icon">
                  {icons[item] || "🛒"}
                </span>
                <strong>{item}</strong>
                <small>Explore Now →</small>
              </button>
            );
          })}
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <p className="hero-tag">OUR COLLECTION</p>
            <h2>Featured Products</h2>
          </div>
          <span>Explore our products</span>
        </div>

        <div className="filter-container">
          <input
            type="text"
            className="product-search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />

          <div className="category-buttons">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item
                    ? "category-btn active"
                    : "category-btn"
                }
                onClick={() => {
                  setCategory(item);
                  setCurrentPage(1);
                }}
              >
                {item}
              </button>
            ))}
          </div>

          <select
            className="sort-select"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="default">Default Sorting</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="a-z">Name: A to Z</option>
            <option value="z-a">Name: Z to A</option>
            <option value="rating">⭐ Rating: High to Low</option>
          </select>
        </div>

        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            currentProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
                onAddToWishlist={onAddToWishlist}
              />
            ))
          ) : (
            <p className="no-products">
              No products found. Try another search!
            </p>
          )}
        </div>

        {filteredProducts.length > 0 && (
          <div className="pagination">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Previous
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;