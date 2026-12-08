function OrderSuccess({ order, onContinue }) {
  if (!order) return null;

  return (
    <section className="success-page">
      <div className="success-card">

        <div className="success-icon">✓</div>

        <h1>Order Placed Successfully!</h1>

        <p className="success-message">
          Thank you for shopping with ShopZone.
          Your order has been received successfully.
        </p>

        <div className="success-order-id">
          <span>ORDER ID</span>
          <strong>{order.id}</strong>
        </div>

        <div className="success-details">
          <h2>Delivery Details</h2>

          <p>
            <strong>Customer:</strong> {order.name}
          </p>

          <p>
            <strong>Mobile:</strong> {order.mobile}
          </p>

          <p>
            <strong>Address:</strong> {order.address}
          </p>
        </div>

        <div className="success-products">
          <h2>Ordered Products</h2>

          {order.items.map((item) => (
            <div className="success-product" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>

              <strong>
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </strong>
            </div>
          ))}
        </div>

        <div className="success-total">
          <span>Total Amount Paid</span>
          <strong>
            ₹{order.total.toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="success-status">
          Order Status: <strong>Pending</strong>
        </div>

        <button
          className="continue-btn"
          onClick={onContinue}
        >
          Continue Shopping →
        </button>

      </div>
    </section>
  );
}

export default OrderSuccess;