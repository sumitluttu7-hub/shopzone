import { useState, useEffect } from "react";
import AdminDashboard from "./pages/AdminDashboard";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./components/Cart";
import Login from "./pages/Login";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import OrderHistory from "./pages/OrderHistory";
import products from "./data/Products";

import "./App.css";

function App() {
  const [productList, setProductList] = useState(() => {
    const savedProducts = localStorage.getItem("shopzone-products");
    return savedProducts ? JSON.parse(savedProducts) : products;
  });

  useEffect(() => {
    localStorage.setItem("shopzone-products", JSON.stringify(productList));
  }, [productList]);

  function handleDeleteProduct(id) {
    setProductList((previousProducts) =>
      previousProducts.filter((product) => product.id !== id)
    );
  }

  function handleEditProduct(updatedProduct) {
    setProductList((previousProducts) =>
      previousProducts.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product
      )
    );
  }

  function handleAddProduct(newProduct) {
    const newId =
      Math.max(0, ...productList.map((product) => product.id)) + 1;

    setProductList((previousProducts) => [
      ...previousProducts,
      { ...newProduct, id: newId }
    ]);

    alert("New Product Added Successfully!");
  }

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("shopzone-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("shopzone-cart", JSON.stringify(cart));
  }, [cart]);

  const [buyNowItems, setBuyNowItems] = useState(null);

  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("shopzone-orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  useEffect(() => {
    localStorage.setItem("shopzone-orders", JSON.stringify(orders));
  }, [orders]);

 function handleUpdateOrderStatus(orderId, newStatus) {
    const updateTime = new Date().toISOString();

    setOrders((previousOrders) =>
        previousOrders.map((order) =>
            order.id === orderId
                ? {
                    ...order,
                    status: newStatus,
                    statusUpdatedAt: updateTime,
                    statusHistory: {
                        ...(order.statusHistory || {}),
                        [newStatus]: updateTime
                    }
                }
                : order
        )
    );
}

  const [reviewUpdate, setReviewUpdate] = useState(0);

  function handleReviewsChange() {
    setReviewUpdate((previous) => previous + 1);
  }

  const updatedProducts = productList.map((product) => {
    const savedReviews = JSON.parse(
      localStorage.getItem(`shopzone-reviews-${product.id}`) || "[]"
    );

    const average =
      savedReviews.length > 0
        ? savedReviews.reduce((total, item) => total + item.rating, 0) /
          savedReviews.length
        : product.rating;

    return {
      ...product,
      rating: Number(average.toFixed(1)),
      reviewCount:
        savedReviews.length > 0
          ? savedReviews.length
          : product.reviewCount
    };
  });

  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("shopzone-wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  useEffect(() => {
    localStorage.setItem("shopzone-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const [showCart, setShowCart] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [order, setOrder] = useState(null);

  function handleSearch(query) {
    setSearchQuery(query);
    openHome();
  }

  function addToCart(product, quantity = 1) {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...previousCart, { ...product, quantity }];
    });

    alert(`${product.name} added to Cart!`);
  }

  function buyNow(product, quantity = 1) {
    setBuyNowItems([{ ...product, quantity }]);

    setShowAdmin(false);
    setShowCart(false);
    setShowLogin(false);
    setShowHistory(false);
    setShowWishlist(false);
    setSelectedProduct(null);
    setOrder(null);
    setShowCheckout(true);
  }

  function addToWishlist(product) {
    setWishlist((previousWishlist) => {
      const alreadyExists = previousWishlist.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        alert("Product already in Wishlist ❤️");
        return previousWishlist;
      }

      alert("Added to Wishlist ❤️");
      return [...previousWishlist, product];
    });
  }

  function removeFromWishlist(id) {
    setWishlist((previousWishlist) =>
      previousWishlist.filter((item) => item.id !== id)
    );
  }

  function removeFromCart(id) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  }

  function updateQuantity(id, change) {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const checkoutCart = buyNowItems || cart;

  function openHome() {
    setShowAdmin(false);
    setSelectedProduct(null);
    setShowCart(false);
    setShowLogin(false);
    setShowCheckout(false);
    setShowHistory(false);
    setShowWishlist(false);
    setOrder(null);
  }

  function openProduct(product) {
    setSelectedProduct(product);
    setShowCart(false);
    setShowLogin(false);
    setShowCheckout(false);
    setShowHistory(false);
    setShowWishlist(false);
    setShowAdmin(false);
    setOrder(null);
  }

  function placeOrder(details) {
    const orderTime = new Date().toISOString();

    const newOrder = {
      ...details,
      id: "SZ" + Date.now(),
      status: "Pending",
      createdAt: orderTime,
      statusHistory: {
        Pending: orderTime
      },
      items: checkoutCart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      }))
    };

    setOrders((previousOrders) => [newOrder, ...previousOrders]);
    setOrder(newOrder);

    if (buyNowItems === null) {
      setCart([]);
    }

    setBuyNowItems(null);
    setShowCheckout(false);
  }

  function openOrders() {
    setShowHistory(true);
    setShowCart(false);
    setShowLogin(false);
    setShowCheckout(false);
    setShowWishlist(false);
    setSelectedProduct(null);
    setShowAdmin(false);
    setOrder(null);
  }

  function openWishlist() {
    setShowWishlist(true);
    setShowCart(false);
    setShowLogin(false);
    setShowCheckout(false);
    setShowHistory(false);
    setSelectedProduct(null);
    setShowAdmin(false);
    setOrder(null);
  }

  return (
    <>
      <Navbar
        cartCount={cartCount}
        onCartClick={() => {
          setShowAdmin(false);
          setShowCart(true);
          setShowLogin(false);
          setSelectedProduct(null);
          setShowCheckout(false);
          setShowHistory(false);
          setShowWishlist(false);
          setOrder(null);
        }}
        onLoginClick={() => {
          setShowLogin(true);
          setShowCart(false);
          setSelectedProduct(null);
          setShowCheckout(false);
          setShowHistory(false);
          setShowWishlist(false);
          setShowAdmin(false);
          setOrder(null);
        }}
        onOrdersClick={openOrders}
        onWishlistClick={openWishlist}
        wishlistCount={wishlist.length}
        onAdminClick={() => {
          setShowAdmin(true);
          setShowLogin(false);
          setShowCart(false);
          setShowCheckout(false);
          setShowHistory(false);
          setShowWishlist(false);
          setSelectedProduct(null);
          setOrder(null);
        }}
        onSearch={handleSearch}
      />

      {showAdmin ? (
        <AdminDashboard
          products={updatedProducts}
          orders={orders}
          onDeleteProduct={handleDeleteProduct}
          onEditProduct={handleEditProduct}
          onAddProduct={handleAddProduct}
          onUpdateOrderStatus={handleUpdateOrderStatus}
        />
      ) : showLogin ? (
        <Login onClose={openHome} />
      ) : order ? (
        <OrderSuccess order={order} onContinue={openHome} />
      ) : showHistory ? (
        <OrderHistory orders={orders} onBack={openHome} />
      ) : showWishlist ? (
        <section className="wishlist-page">

          <div className="wishlist-heading">
            <div>
              <h1>❤️ My Wishlist</h1>
              <p>Your favorite products, all in one place.</p>
            </div>

            <button
              className="wishlist-continue"
              onClick={openHome}
            >
              ← Continue Shopping
            </button>
          </div>

          {wishlist.length === 0 ? (
            <div className="wishlist-empty">
              <div>💝</div>
              <h2>Your Wishlist is Empty</h2>
              <p>Save your favorite products here.</p>

              <button onClick={openHome}>
                Explore Products
              </button>
            </div>
          ) : (
            <>
              <p className="wishlist-count">
                {wishlist.length} Saved Products
              </p>

              <div className="wishlist-grid">
                {wishlist.map((item) => (
                  <div className="wishlist-card" key={item.id}>

                    <div className="wishlist-image">
                      <img src={item.image} alt={item.name} />
                      <span className="wishlist-heart">❤️</span>
                    </div>

                    <div className="wishlist-info">
                      <h3>{item.name}</h3>

                      <strong>
                        ₹{item.price.toLocaleString("en-IN")}
                      </strong>

                      <div className="wishlist-actions">
                        <button
                          className="wishlist-cart-btn"
                          onClick={() => addToCart(item)}
                        >
                          🛒 Add to Cart
                        </button>

                        <button
                          className="wishlist-remove-btn"
                          onClick={() => removeFromWishlist(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </>
          )}

        </section>
      ) : showCheckout ? (
        <Checkout
          cart={checkoutCart}
          onPlaceOrder={placeOrder}
          onBack={() => {
            setShowCheckout(false);
            setBuyNowItems(null);
          }}
        />
      ) : showCart ? (
        <Cart
          cart={cart}
          onRemove={removeFromCart}
          onUpdateQuantity={updateQuantity}
          onClose={openHome}
          onCheckout={() => {
            setBuyNowItems(null);
            setShowCheckout(true);
          }}
        />
      ) : selectedProduct ? (
        <ProductDetails
          product={updatedProducts.find(
            (item) => item.id === selectedProduct.id
          )}
          onAddToCart={addToCart}
          onBuyNow={buyNow}
          onBack={openHome}
          onReviewsChange={handleReviewsChange}
        />
      ) : (
        <Home
          products={updatedProducts}
          onAddToCart={addToCart}
          onViewDetails={openProduct}
          onAddToWishlist={addToWishlist}
          searchQuery={searchQuery}
        />
      )}

      <Footer />
    </>
  );
}

export default App;