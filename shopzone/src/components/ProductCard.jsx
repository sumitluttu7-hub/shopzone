function ProductCard({
  product,
  onAddToCart,
  onViewDetails,
  onAddToWishlist
}) {
  return (
    <div className="product-card">
      {product.id === 1 || product.id === 5 ? (
        <span className="product-badge new-badge">NEW</span>
      ) : product.id === 3 || product.id === 9 ? (
        <span className="product-badge trending-badge">
          🔥 TRENDING
        </span>
      ) : null}
      <img
        src={product.image}
        alt={product.name}
        onClick={() => onViewDetails(product)}
      />

      <div className="product-info">
        <p className="category">{product.category}</p>

        <h3>{product.name}</h3>

        <div className="product-rating">
          <span>⭐ {product.rating || 4.5}</span>
          <span>
            ({product.reviewCount || 0} Reviews)
          </span>
        </div>

        <h4>
          ₹{product.price.toLocaleString("en-IN")}
        </h4>

        <button
          className="add-btn"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>

        <button
          className="details-btn"
          onClick={() => onViewDetails(product)}
        >
          View Details
        </button>

        <button
          className="wishlist-btn"
          onClick={() => onAddToWishlist(product)}
        >
          ❤️ Add to Wishlist
        </button>
      </div>
    </div>
  );
}

export default ProductCard;