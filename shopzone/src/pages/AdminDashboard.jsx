import { useState } from "react";

function AdminDashboard({
    products,
    orders,
    onDeleteProduct,
    onEditProduct,
    onAddProduct,
    onUpdateOrderStatus
}) {
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [editingProduct, setEditingProduct] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [showAddForm, setShowAddForm] = useState(false);

    const [orderSearch, setOrderSearch] = useState("");
    const [orderStatusFilter, setOrderStatusFilter] = useState("All");
    const [customerSearch, setCustomerSearch] = useState("");

    const [newName, setNewName] = useState("");
    const [newPrice, setNewPrice] = useState("");
    const [newCategory, setNewCategory] = useState("");
    const [newImage, setNewImage] = useState("");

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [image, setImage] = useState("");

    // MONTHLY SALES
    const monthlySales = Array.from({ length: 12 }, (_, index) => {
        const total = orders
            .filter(order => {
                if (order.status !== "Delivered" || !order.createdAt) {
                    return false;
                }

                const date = new Date(order.createdAt);

                return (
                    date.getFullYear() === new Date().getFullYear() &&
                    date.getMonth() === index
                );
            })
            .reduce((sum, order) => sum + Number(order.total || 0), 0);

        return {
            name: new Date(new Date().getFullYear(), index, 1).toLocaleString("en-IN", {
                month: "short"
            }),
            total
        };
    });

    // ADD PRODUCT
    function handleAddNewProduct() {
        if (!newName.trim() || !newPrice || !newCategory.trim()) {
            alert("Please fill all required fields!");
            return;
        }

        onAddProduct({
            name: newName,
            price: Number(newPrice),
            category: newCategory,
            image: newImage || "https://via.placeholder.com/300",
            rating: 0,
            reviewCount: 0,
            description: "New ShopZone product"
        });

        setNewName("");
        setNewPrice("");
        setNewCategory("");
        setNewImage("");
        setShowAddForm(false);
    }

    // EDIT PRODUCT
    function openEdit(product) {
        setEditingProduct(product);
        setName(product.name);
        setPrice(product.price);
        setCategory(product.category);
        setImage(product.image);
    }

    function saveEdit() {
        if (!name.trim() || !price || !category.trim()) {
            alert("Please fill all required fields!");
            return;
        }

        onEditProduct({
            ...editingProduct,
            name,
            price: Number(price),
            category,
            image
        });

        setEditingProduct(null);
    }

    // UPDATE ORDER STATUS
    function handleStatusChange(orderId, newStatus) {
        onUpdateOrderStatus(orderId, newStatus);
    }
    // ORDER TRACKING STEPS
    const trackingSteps = [
        "Pending",
        "Processing",
        "Shipped",
        "Delivered"
    ];

    function getStatusIndex(status) {
        const index = trackingSteps.indexOf(status || "Pending");
        return index === -1 ? 0 : index;
    }

    // EXPORT CSV
    function handleExportOrders() {
        if (orders.length === 0) {
            alert("No orders available to export!");
            return;
        }

        const headers = [
            "Order ID",
            "Customer Name",
            "Mobile",
            "Address",
            "Total",
            "Status",
            "Order Date"
        ];

        const rows = orders.map(order => [
            order.id,
            order.name,
            order.mobile,
            order.address,
            order.total,
            order.status || "Pending",
            order.createdAt
                ? new Date(order.createdAt).toLocaleString("en-IN")
                : ""
        ]);

        const csvContent = [headers, ...rows]
            .map(row =>
                row.map(value =>
                    `"${String(value ?? "").replace(/"/g, '""')}"`
                ).join(",")
            )
            .join("\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "ShopZone-Orders.csv";
        link.click();

        URL.revokeObjectURL(url);
    }

    // CUSTOMER LIST
    const customers = {};

    orders.forEach(order => {
        const customerId = order.mobile || order.name || "Unknown";

        if (!customers[customerId]) {
            customers[customerId] = {
                name: order.name || "Unknown",
                mobile: order.mobile || "",
                totalOrders: 0,
                totalSpent: 0
            };
        }

        customers[customerId].totalOrders += 1;
        customers[customerId].totalSpent += Number(order.total || 0);
    });

    const customerList = Object.values(customers);

    const filteredCustomers = customerList.filter(customer =>
        customer.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
        String(customer.mobile).includes(customerSearch)
    );

    // FILTER ORDERS
    const filteredOrders = orders.filter(order => {
        const search = orderSearch.toLowerCase();

        const matchesSearch =
            String(order.id || "").toLowerCase().includes(search) ||
            String(order.name || "").toLowerCase().includes(search);

        const matchesStatus =
            orderStatusFilter === "All" ||
            (order.status || "Pending") === orderStatusFilter;

        return matchesSearch && matchesStatus;
    });

    const maxMonthlySales = Math.max(
        ...monthlySales.map(month => month.total),
        1
    );

    return (
        <div className="admin-dashboard">
            <h1>Admin Dashboard</h1>
            <p className="admin-subtitle">
                Manage your ShopZone store from here.
            </p>

            {/* SUMMARY CARDS */}
            <div className="admin-summary">
                <div className="summary-card">
                    <h3>Total Products</h3>
                    <h2>{products.length}</h2>
                </div>

                <div className="summary-card">
                    <h3>Total Orders</h3>
                    <h2>{orders.length}</h2>
                </div>

                <div className="summary-card">
                    <h3>Pending Orders</h3>
                    <h2>
                        {orders.filter(order => (order.status || "Pending") === "Pending").length}
                    </h2>
                </div>

                <div className="summary-card">
                    <h3>Delivered Orders</h3>
                    <h2>
                        {orders.filter(order => order.status === "Delivered").length}
                    </h2>
                </div>
            </div>

            {/* PRODUCT MANAGEMENT */}
            <section className="admin-products">
                <h2>Product Management</h2>

                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />

                <select
                    value={categoryFilter}
                    onChange={e => setCategoryFilter(e.target.value)}
                >
                    <option value="All">All Categories</option>
                    {[...new Set(products.map(p => p.category))].map(item => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>

                <button onClick={() => setShowAddForm(!showAddForm)}>
                    {showAddForm ? "Close Form" : "Add New Product"}
                </button>

                {showAddForm && (
                    <div className="product-form">
                        <h3>Add Product</h3>

                        <input
                            placeholder="Product Name"
                            value={newName}
                            onChange={e => setNewName(e.target.value)}
                        />

                        <input
                            type="number"
                            placeholder="Price"
                            value={newPrice}
                            onChange={e => setNewPrice(e.target.value)}
                        />

                        <input
                            placeholder="Category"
                            value={newCategory}
                            onChange={e => setNewCategory(e.target.value)}
                        />

                        <input
                            placeholder="Image URL"
                            value={newImage}
                            onChange={e => setNewImage(e.target.value)}
                        />

                        <button onClick={handleAddNewProduct}>
                            Save Product
                        </button>
                    </div>
                )}

                <div className="admin-product-list">
                    {products
                        .filter(product => {
                            const matchesSearch = product.name
                                .toLowerCase()
                                .includes(searchTerm.toLowerCase());

                            const matchesCategory =
                                categoryFilter === "All" ||
                                product.category === categoryFilter;

                            return matchesSearch && matchesCategory;
                        })
                        .map(product => (
                            <div className="admin-product-card" key={product.id}>
                                <h3>{product.name}</h3>
                                <p>Price: ₹{product.price}</p>
                                <p>Category: {product.category}</p>

                                <button onClick={() => openEdit(product)}>
                                    Edit
                                </button>

                                <button
                                    onClick={() => {
                                        if (window.confirm("Delete this product?")) {
                                            onDeleteProduct(product.id);
                                        }
                                    }}
                                >
                                    Delete
                                </button>
                            </div>
                        ))}
                </div>

                {editingProduct && (
                    <div className="product-form">
                        <h3>Edit Product</h3>

                        <input
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="Product Name"
                        />

                        <input
                            type="number"
                            value={price}
                            onChange={e => setPrice(e.target.value)}
                            placeholder="Price"
                        />

                        <input
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            placeholder="Category"
                        />

                        <input
                            value={image}
                            onChange={e => setImage(e.target.value)}
                            placeholder="Image URL"
                        />

                        <button onClick={saveEdit}>Save Changes</button>

                        <button onClick={() => setEditingProduct(null)}>
                            Cancel
                        </button>
                    </div>
                )}
            </section>

            {/* ORDER MANAGEMENT */}
            <section className="admin-orders">
                <h2>Order Management</h2>

                <input
                    type="text"
                    placeholder="Search by customer name or order ID..."
                    value={orderSearch}
                    onChange={e => setOrderSearch(e.target.value)}
                />

                <select
                    value={orderStatusFilter}
                    onChange={e => setOrderStatusFilter(e.target.value)}
                >
                    <option value="All">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                </select>

                <button onClick={handleExportOrders}>
                    Export Orders to CSV
                </button>

                {filteredOrders.length === 0 ? (
                    <p>No orders found.</p>
                ) : (
                    filteredOrders.map(order => (
                        <div className="admin-order-item" key={order.id}>
                            <h3>Order ID: {order.id}</h3>
                            <p>Customer: {order.name}</p>
                            <p>Mobile: {order.mobile}</p>
                            <p>Total: ₹{order.total}</p>
                            <p>Status: {order.status || "Pending"}</p>
                            <button
                                className="view-order-btn"
                                onClick={() => setSelectedOrder(order)}
                            >
                                View Order Details
                            </button>

                            <select
                                value={order.status || "Pending"}
                                onChange={e =>
                                    handleStatusChange(order.id, e.target.value)
                                }
                            >
                                <option value="Pending">Pending</option>
                                <option value="Processing">Processing</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Delivered">Delivered</option>
                            </select>
                        </div>
                    ))
                )}
            </section>
            {/* ORDER DETAILS POPUP */}

            {selectedOrder && (
                <div className="order-details-overlay">
                    <div className="order-details-modal">

                        <div className="order-details-header">
                            <h2>Order Details</h2>

                            <button
                                className="close-order-btn"
                                onClick={() => setSelectedOrder(null)}
                            >
                                ✕
                            </button>
                        </div>

                        <h3>Order Information</h3>

                        <p>
                            <strong>Order ID:</strong> {selectedOrder.id}
                        </p>

                        <p>
                            <strong>Order Date:</strong>{" "}
                            {selectedOrder.createdAt
                                ? new Date(selectedOrder.createdAt).toLocaleString("en-IN")
                                : "Not available"}
                        </p>

                        <p>
                            <strong>Status:</strong> {selectedOrder.status || "Pending"}
                        </p>
                        <div className="tracking-timeline">
                            {trackingSteps.map((step, index) => {
                                const isCompleted =
                                    index <= getStatusIndex(selectedOrder.status);

                                const updateTime = selectedOrder.statusHistory?.[step];

                                return (
                                    <div
                                        className={
                                            isCompleted
                                                ? "tracking-step active"
                                                : "tracking-step"
                                        }
                                        key={step}
                                    >
                                        <div className="tracking-circle">
                                            {isCompleted ? "✓" : index + 1}
                                        </div>

                                        <span>{step}</span>

                                        <small className="tracking-time">
                                            {updateTime
                                                ? new Date(updateTime).toLocaleString("en-IN")
                                                : "Not updated"}
                                        </small>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="order-details-divider"></div>

                        <h3>Customer Information</h3>

                        <p>
                            <strong>Name:</strong> {selectedOrder.name || "Not available"}
                        </p>

                        <p>
                            <strong>Mobile:</strong> {selectedOrder.mobile || "Not available"}
                        </p>

                        <p>
                            <strong>Address:</strong> {selectedOrder.address || "Not available"}
                        </p>

                        <div className="order-details-divider"></div>

                        <h3>Purchased Products</h3>

                        {selectedOrder.items?.length > 0 ? (
                            selectedOrder.items.map((item, index) => (
                                <div className="order-detail-product" key={item.id || index}>
                                    <div>
                                        <strong>{item.name || item.title || "Product"}</strong>
                                        <p>Quantity: {item.quantity || 1}</p>
                                    </div>

                                    <strong>
                                        ₹{Number(item.price || 0).toLocaleString("en-IN")}
                                    </strong>
                                </div>
                            ))
                        ) : (
                            <p>Product details are not available for this order.</p>
                        )}

                        <div className="order-details-total">
                            Total Order Amount: ₹
                            {Number(selectedOrder.total || 0).toLocaleString("en-IN")}
                        </div>

                        <button
                            className="close-details-bottom"
                            onClick={() => setSelectedOrder(null)}
                        >
                            Close Details
                        </button>

                    </div>
                </div>
            )}

            {/* SALES ANALYTICS */}
            <section className="sales-analytics">
                <h2>Sales Analytics</h2>

                <div className="admin-summary">
                    <div className="summary-card">
                        <h3>Total Revenue</h3>
                        <h2>
                            ₹{orders
                                .filter(order => order.status === "Delivered")
                                .reduce((sum, order) => sum + Number(order.total || 0), 0)
                                .toLocaleString("en-IN")}
                        </h2>
                    </div>

                    <div className="summary-card">
                        <h3>Today's Orders</h3>
                        <h2>
                            {orders.filter(order =>
                                order.createdAt &&
                                new Date(order.createdAt).toDateString() ===
                                new Date().toDateString()
                            ).length}
                        </h2>
                    </div>
                </div>

                <h3>Monthly Sales</h3>

                <div className="monthly-sales">
                    {monthlySales.map(month => (
                        <div className="monthly-sales-item" key={month.name}>
                            <span>{month.name}</span>

                            <div className="sales-bar">
                                <div
                                    className="sales-bar-fill"
                                    style={{
                                        width: `${(month.total / maxMonthlySales) * 100}%`
                                    }}
                                />
                            </div>

                            <strong>
                                ₹{month.total.toLocaleString("en-IN")}
                            </strong>
                        </div>
                    ))}
                </div>
            </section>

            {/* CUSTOMER MANAGEMENT */}
            <section className="customer-management">
                <h2>Customer Management</h2>
                <p>View and manage your customers.</p>

                <input
                    className="customer-search"
                    type="text"
                    placeholder="Search customer by name or mobile..."
                    value={customerSearch}
                    onChange={e => {
                        setCustomerSearch(e.target.value);
                        setSelectedCustomer(null);
                    }}
                />

                <div className="customer-summary-cards">
                    <div className="customer-summary-card">
                        <h3>Total Customers</h3>
                        <h2>{customerList.length}</h2>
                    </div>

                    <div className="customer-summary-card">
                        <h3>Total Customer Orders</h3>
                        <h2>{orders.length}</h2>
                    </div>
                </div>

                {selectedCustomer ? (
                    <div className="customer-details">
                        <h2>Customer Details</h2>
                        <p>Name: {selectedCustomer.name}</p>
                        <p>Mobile: {selectedCustomer.mobile || "Not available"}</p>
                        <p>Total Orders: {selectedCustomer.totalOrders}</p>
                        <p>
                            Total Purchase: ₹
                            {selectedCustomer.totalSpent.toLocaleString("en-IN")}
                        </p>

                        <button onClick={() => setSelectedCustomer(null)}>
                            Close Details
                        </button>
                    </div>
                ) : filteredCustomers.length > 0 ? (
                    filteredCustomers.map((customer, index) => (
                        <div className="customer-card" key={customer.mobile || index}>
                            <h3>{customer.name}</h3>
                            <p>Mobile: {customer.mobile || "Not available"}</p>
                            <p>Total Orders: {customer.totalOrders}</p>
                            <p>
                                Total Purchase: ₹
                                {customer.totalSpent.toLocaleString("en-IN")}
                            </p>

                            <button
                                className="customer-details-btn"
                                onClick={() => setSelectedCustomer(customer)}
                            >
                                View Customer Details
                            </button>
                        </div>
                    ))
                ) : (
                    <p>No customers found.</p>
                )}
            </section>
        </div>
    );
}

export default AdminDashboard;