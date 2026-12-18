import { useState } from "react";
import { Link } from "react-router-dom";
import "../css/pages.css";
import candle from "../images/candle.jpg";
import crochet from "../images/crochet.jpg";
import candleholder from "../images/candleholder.jpg";
import flowers from "../images/flowers.jpg";
import mug from "../images/mug.jpg";
import vase from "../images/vase.jpg";

const initialProducts = [
  {
    id: 1,
    name: "Handmade Ceramic Vase",
    maker: "Crafted by Sofia",
    detail: "Natural Terracotta • Medium",
    price: 78,
    quantity: 1,
    color: "#c58e70",
    tag: "HANDMADE",
    image: vase,
  },
  {
    id: 2,
    name: "Crochet Flower Bouquet",
    maker: "Crafted by Emma",
    detail: "Soft Cotton • Handmade",
    price: 46,
    quantity: 2,
    color: "#dfb8a8",
    tag: "BESTSELLER",
    image: crochet,
  },
];

const suggestedProducts = [
  {
    id: 3,
    name: "Handmade Pottery",
    maker: "Crafted by Maya",
    detail: "Stoneware • Daily Mug",
    price: 58,
    color: "#b68c6e",
    tag: "NEW",
    image: mug,
  },
  {
    id: 4,
    name: "Soft Crochet Flowers",
    maker: "Crafted by Noor",
    detail: "Cotton Yarn • Arrangement",
    price: 35,
    color: "#dfb8a8",
    tag: "HANDMADE",
    image: flowers,
  },
  {
    id: 5,
    name: "Natural Candle",
    maker: "Crafted by Lina",
    detail: "Botanical Wax • Warm Amber",
    price: 28,
    color: "#c9a679",
    tag: "SLOW",
    image: candle,
  },
  {
    id: 6,
    name: "Crochet Candle Holder",
    maker: "Crafted by Emma",
    detail: "Hand-Knit Sleeve • Glass",
    price: 32,
    color: "#d4b29c",
    tag: "LIMITED",
    image: candleholder,
  },
];

function Cart() {
  const [products, setProducts] = useState(initialProducts);
  const [promo, setPromo] = useState("");
  const [promoPercent, setPromoPercent] = useState(0);
  const [message, setMessage] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");

  const count = products.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = products.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = subtotal >= 80 || subtotal === 0 ? 0 : 8;
  const tax = subtotal * 0.065;
  const activeDiscount = subtotal * promoPercent;
  const total = Math.max(0, subtotal + shipping + tax - activeDiscount);

  const money = (value) => "$" + value.toFixed(2);

  function changeQuantity(id, amount) {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextQty = Math.max(1, item.quantity + amount);
        return { ...item, quantity: nextQty };
      })
    );
  }

  function removeProduct(id) {
    setProducts((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      if (updated.length === 0) {
        setPromoPercent(0);
        setMessage("");
      }
      return updated;
    });
  }

  function addSuggestedToCart(product) {
    setProducts((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function applyPromo() {
    const code = promo.trim().toUpperCase();
    if (subtotal === 0) {
      setPromoPercent(0);
      setMessage("Add an item to your cart before applying a code.");
      return;
    }

    if (code === "SLOW10") {
      setPromoPercent(0.1);
      setMessage("Promo code applied successfully!");
    } else {
      setPromoPercent(0);
      setMessage("Invalid promo code.");
    }
  }

  function handleNewsletterSubmit(e) {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      setNewsletterMessage("Please enter your email address.");
      return;
    }
    setNewsletterMessage("You're subscribed to Little Wonders updates.");
    setNewsletterEmail("");
  }

  return (
    <div className="cq">
      <div className="top-message">
        Free artisan gift packaging on orders over $80
      </div>

      <nav className="navbar">
        <h2>Little Wonders</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/cart">Cart ({count})</Link>
          <Link to="/login">Account</Link>
        </div>
      </nav>

      <main className="cart-page">
        <div className="cart-title">
          <div>
            <p className="eyebrow">YOUR COLLECTION</p>
            <h1>Shopping Cart</h1>
            <p>Thoughtfully made pieces, chosen just for you.</p>
          </div>
          <Link to="/shop" className="back-link">
            ← Continue Shopping
          </Link>
        </div>

        <div className="gift-bar">
          <div className="gift-icon">🎁</div>
          <div className="gift-text">
            <strong>A little something extra</strong>
            <p>Enjoy complimentary shipping on orders over $80.</p>
          </div>
          <span className="badge">FREE SHIPPING</span>
          <div className="progress">
            <div className="bar">
              <div
                className="bar-fill"
                style={{ width: `${Math.min((subtotal / 80) * 100, 100)}%` }}
              ></div>
            </div>
            <div className="progress-labels">
              <span>
                {subtotal >= 80
                  ? "You've unlocked free shipping!"
                  : `${money(80 - subtotal)} away from free shipping`}
              </span>
              <span>$80</span>
            </div>
          </div>
        </div>

        <div className="cart-layout">
          <div>
            <div className="cart-head">
              <span>PRODUCT</span>
              <span>PRICE</span>
              <span>QUANTITY</span>
              <span>TOTAL</span>
            </div>

            {products.length === 0 ? (
              <div className="empty">
                <h2>Your cart is empty</h2>
                <p>Discover something beautiful and handmade.</p>
                <Link to="/shop">Continue Shopping</Link>
              </div>
            ) : (
              products.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="item-main">
                    <div
                      className="thumb"
                      style={{
                        backgroundImage: `url(${item.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    >
                      <span className="thumb-tag">{item.tag}</span>
                    </div>

                    <div className="item-details">
                      <p className="eyebrow">{item.maker}</p>
                      <h3>{item.name}</h3>
                      <p>{item.detail}</p>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => removeProduct(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="unit">{money(item.price)}</div>

                  <div className="qty">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      disabled={item.quantity <= 1}
                      onClick={() => changeQuantity(item.id, -1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => changeQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>

                  <div className="line-total">
                    {money(item.price * item.quantity)}
                  </div>
                </div>
              ))
            )}

            <div className="gift-note">
              <div className="gift-note-head">
                <span className="gn-icon">✉</span>
                <div>
                  <h3>A Personal Touch</h3>
                  <p>Add a gift message to your order.</p>
                </div>
              </div>

              <div className="gift-form">
                <label>Recipient Name</label>
                <input type="text" placeholder="Enter recipient name" />

                <label>Gift Message</label>
                <textarea
                  placeholder="Write your personal message..."
                  rows="3"
                ></textarea>
              </div>

              <div className="gift-foot">Beautifully wrapped with love.</div>
            </div>
          </div>

          <aside>
            <div className="card summary">
              <h3>Order Summary</h3>
              <p className="muted">Handcrafted pieces, delivered with care.</p>

              <dl>
                <div>
                  <dt>Subtotal ({count} items)</dt>
                  <dd>{money(subtotal)}</dd>
                </div>

                <div>
                  <dt>Estimated Shipping</dt>
                  <dd>{shipping === 0 ? "Free" : money(shipping)}</dd>
                </div>

                <div>
                  <dt>Estimated Sales Tax</dt>
                  <dd>{money(tax)}</dd>
                </div>

                {activeDiscount > 0 && (
                  <div>
                    <dt>Discount (SLOW10)</dt>
                    <dd>-{money(activeDiscount)}</dd>
                  </div>
                )}
              </dl>

              <span className="mini-label">STUDIO GUILD / PROMO CODE</span>

              <div className="promo">
                <input
                  type="text"
                  placeholder="E.G. SLOW10"
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      applyPromo();
                    }
                  }}
                />
                <button type="button" onClick={applyPromo}>
                  Apply
                </button>
              </div>

              {message && <p className="promo-message">{message}</p>}

              <div className="total">
                <div>
                  <strong>Total</strong>
                  <small>Including estimated taxes</small>
                </div>
                <span>{money(total)}</span>
              </div>

              {products.length === 0 ? (
                <button
                  type="button"
                  className="primary checkout"
                  disabled
                >
                  🔒 Cart is Empty
                </button>
              ) : (
                <Link to="/checkout" className="primary checkout">
                  🔒 Proceed to Checkout
                </Link>
              )}

              <p className="pay-note">Secure checkout • Safe payments</p>

              <ul className="guarantees">
                <li>✓ Secure payment protection</li>
                <li>✓ Carefully packaged by artisans</li>
                <li>✓ Handmade authenticity guaranteed</li>
              </ul>
            </div>
          </aside>
        </div>

        <div className="quote">
          <p>"Every handmade piece carries a story."</p>
          <span>— The Little Wonders Team</span>
        </div>

        <section className="suggest">
          <div className="suggest-head">
            <div>
              <p className="eyebrow">YOU MAY ALSO LOVE</p>
              <h2>Complete Your Collection</h2>
            </div>
          </div>

          <div className="suggest-grid">
            {suggestedProducts.map((item) => (
              <div className="s-card" key={item.id}>
                <div
                  className="s-img"
                  style={{
                    backgroundImage: `url(${item.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                ></div>
                <h3>{item.name}</h3>
                <p>{money(item.price)}</p>
                <button
                  type="button"
                  className="secondary add-btn"
                  onClick={() => addSuggestedToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="main-footer">
        <div className="footer-top">
          <div className="footer-newsletter">
            <h2>Little Wonders</h2>
            <h3>Join our Slow Living Circle</h3>
            <p>
              Get early access, previews, and conversations with independent
              ceramicists and weavers.
            </p>

            <form className="footer-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
              />
              <button type="submit">Subscribe</button>
            </form>
            {newsletterMessage && (
              <p className="footer-note">{newsletterMessage}</p>
            )}

            <p className="footer-note">
              © Mindful, sustainable packaging &amp; carbon-neutral transport
            </p>
          </div>

          <div className="footer-links">
            <div>
              <h4>ATELIER SHOP</h4>
              <p>Ceramics &amp; Stoneware</p>
              <p>Raw Linen Textiles</p>
              <p>Botanical Wax Candles</p>
              <p>Turned Woodwork</p>
              <p>Limited Studio Batches</p>
            </div>

            <div>
              <h4>OUR WORLD</h4>
              <p>Our Story</p>
              <p>The Artisans</p>
              <p>Ethical Sourcing</p>
              <p>Sustainability Charter</p>
              <p>Studio Visits</p>
            </div>

            <div>
              <h4>CUSTOMER CARE</h4>
              <p>Shopping Cart</p>
              <p>Checkout &amp; Delivery</p>
              <p>Account Sign In</p>
              <p>Shipping &amp; Deliveries</p>
              <p>Slow Returns Policy</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Little Wonders Handmade Goods.</p>
          <p>© 1% For The Planet Member • B Corp Certified Studio Network</p>
        </div>
      </footer>
    </div>
  );
}

export default Cart;