import { useState } from "react";
import ProductReviews from "../components/ProductReviews";

function ProductDetails({
  product,
  onAddToCart,
  onBuyNow,
  onBack,
  onReviewsChange
}) {
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return null;
  }

  return (
    <section className="details-page">
      <button className="back-btn" onClick={onBack}>
        ← Back to Shopping
      </button>

      <div className="details-container">
        <div className="details-image">
          <span className="details-image-label">SHOPZONE PRODUCT</span>
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-info">
          <p className="category">{product.category}</p>

          <h1>{product.name}</h1>

          <div className="details-rating">
            <span>⭐ {product.rating || 4.5}</span>
            <span>
              ({product.reviewCount || 0} Customer Reviews)
            </span>
          </div>

          <div className="details-price">
            <h2>₹{product.price.toLocaleString("en-IN")}</h2>
            <span>Inclusive of all taxes</span>
          </div>

          <p className="details-description">
            {product.description ||
              `Explore our ${product.name}. A great choice from our ${product.category} collection at ShopZone.`}
          </p>

          <p className="stock-status">✓ Available</p>

          <div className="quantity-selector">
            <span>Quantity:</span>

            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              onClick={() => setQuantity((q) => q + 1)}
            >
              +
            </button>
          </div>

          <button
            className="details-add-btn"
            onClick={() => onAddToCart(product, quantity)}
          >
            🛒 Add to Cart
          </button>
          <button
            className="buy-now-btn"
            onClick={() => onBuyNow(product, quantity)}
          >
            ⚡ Buy Now
          </button>

          <div className="delivery-info">
            <p>🚚 Delivery available</p>
            <p>↩️ Easy returns</p>
            <p>🔒 Secure shopping</p>
          </div>
        </div>
      </div>

      <ProductReviews
        productId={product.id}
        onReviewsChange={onReviewsChange}
      />
    </section>
  );
}

export default ProductDetails;