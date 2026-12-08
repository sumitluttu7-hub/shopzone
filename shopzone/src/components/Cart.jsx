function Cart({ cart, onRemove, onUpdateQuantity, onClose, onCheckout }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <section className="cart-page">

      <div className="cart-heading">
        <div>
          <h1>My Shopping Cart</h1>
          <p>You have {totalItems} items in your cart.</p>
        </div>

        <button className="continue-shopping" onClick={onClose}>
          ← Continue Shopping
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added anything yet.</p>

          <button onClick={onClose}>
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="cart-layout">

          <div className="cart-items">

            {cart.map((item) => (
              <div className="cart-item" key={item.id}>

                <div className="cart-product-image">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="cart-item-info">
                  <h3>{item.name}</h3>

                  <p className="cart-price">
                    ₹{item.price.toLocaleString("en-IN")}
                  </p>

                  <div className="quantity-controls">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-right">
                  <strong>
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </strong>

                  <button
                    className="remove-btn"
                    onClick={() => onRemove(item.id)}
                  >
                    🗑 Remove
                  </button>
                </div>

              </div>
            ))}

          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <strong>{totalItems}</strong>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>

            <div className="summary-row">
              <span>Delivery Charges</span>
              <strong className="free-delivery">FREE</strong>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total Amount</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>

            <button
              className="checkout-btn"
              onClick={onCheckout}
            >
              Proceed to Checkout →
            </button>

            <p className="cart-secure">
              🔒 Safe and Secure Shopping
            </p>
          </div>

        </div>
      )}

    </section>
  );
}

export default Cart;