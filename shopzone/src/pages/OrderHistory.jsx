function OrderHistory({ orders, onBack }) {
  const statuses = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered"
  ];

  return (
    <section className="history-page">
      <button className="back-btn" onClick={onBack}>
        ← Back to Shopping
      </button>

      <div className="history-heading">
        <h1>My Orders</h1>
        <p>Track and manage your ShopZone orders.</p>
        <span>{orders.length} Orders</span>
      </div>

      {orders.length === 0 ? (
        <div className="empty-history">
          <h2>No Orders Yet 🛍️</h2>
          <p>Your orders will appear here.</p>
        </div>
      ) : (
        <div className="history-list">
          {orders.map((item) => {
            const currentStatus = statuses.includes(item.status)
              ? item.status
              : "Pending";

            const currentIndex = statuses.indexOf(currentStatus);

            const totalItems = item.items
              ? item.items.reduce(
                  (total, product) => total + product.quantity,
                  0
                )
              : 0;

            return (
              <div className="history-card" key={item.id}>

                <div className="history-card-header">
                  <div>
                    <span>ORDER ID</span>
                    <h3>{item.id}</h3>
                  </div>

                  <span className={`order-status ${currentStatus.toLowerCase()}`}>
                    {currentStatus}
                  </span>
                </div>

                <div className="history-overview">
                  <div>
                    <span>Order Date</span>
                    <strong>
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString("en-IN")
                        : "Not available"}
                    </strong>
                  </div>

                  <div>
                    <span>Total Products</span>
                    <strong>{item.items?.length || 0}</strong>
                  </div>

                  <div>
                    <span>Total Items</span>
                    <strong>{totalItems}</strong>
                  </div>
                </div>

                <div className="ordered-products">
                  <h4>🛍️ Purchased Products</h4>

                  {item.items?.length > 0 ? (
                    item.items.map((product) => (
                      <div className="history-product" key={product.id}>
                        <div>
                          <strong>{product.name}</strong>
                          <p>₹{product.price.toLocaleString("en-IN")} × {product.quantity}</p>
                        </div>

                        <strong>
                          ₹{(product.price * product.quantity).toLocaleString("en-IN")}
                        </strong>
                      </div>
                    ))
                  ) : (
                    <p>Product details not available.</p>
                  )}
                </div>

                <div className="history-customer">
                  <h4>📦 Delivery Information</h4>

                  <p><strong>Customer:</strong> {item.name}</p>
                  <p><strong>Mobile:</strong> {item.mobile}</p>
                  <p><strong>Address:</strong> {item.address}</p>
                </div>

                <div className="order-timeline">
                  <h4>🚚 Track Your Order</h4>

                  <div className="timeline-progress">
                    {statuses.map((status, index) => (
                      <div
                        className={`timeline-step ${
                          index <= currentIndex ? "completed" : ""
                        }`}
                        key={status}
                      >
                        <span className="timeline-dot">
                          {index < currentIndex ? "✓" : index + 1}
                        </span>

                        <div className="timeline-info">
                          <strong>{status}</strong>
                          <p>
                            {item.statusHistory?.[status]
                              ? new Date(item.statusHistory[status]).toLocaleDateString("en-IN")
                              : "Waiting..."}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="history-total">
                  <span>Total Order Amount</span>
                  <strong>
                    ₹{Number(item.total).toLocaleString("en-IN")}
                  </strong>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default OrderHistory;