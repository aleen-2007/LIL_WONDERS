import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/pages.css";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext.jsx";

function Login() {
    const navigate = useNavigate();
    const { user, logout, loading } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (!loading && user) {
            navigate("/cart");
        }
    }, [user, loading, navigate]);

    async function handleLogin(e) {
        e.preventDefault();

        try {
            const userCredential = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            setMessage("Welcome back, " + userCredential.user.email + "!");
            navigate("/cart");
        } catch {
            setMessage("Invalid email or password.");
        }
    }

    return (
        <div className="Login-page">

            <div className="top-message">
                Free artisan gift packaging on orders over $80
            </div>

            <nav className="navbar">
                <h2>Little Wonders</h2>

                <div>
                    <Link to="/">Home</Link>
                    <Link to="/shop">Shop</Link>
                    <a href="#curated">Curated Pieces</a>
                    <Link to="/checkout">Checkout</Link>
                    <Link to="/login">Account</Link>
                </div>
            </nav>

            <div className="login-content">

                <div className="welcome-section">

                    <div className="hero-image">
                        <h1>Welcome to Little Wonders</h1>
                        <h2>Timeless Handmade Beauty</h2>

                        <p>
                            Discover unique, handcrafted pieces
                            that bring warmth to your home.
                        </p>
                    </div>

                    <div className="craftique-circle">
                        <p>THE LITTLE WONDERS CIRCLE</p>

                        <h2>The Little Wonders Circle</h2>

                        <p>
                            As a Little Wonders Circle member, cherish early batch access,
                            direct correspondence with our master artisans, and
                            carbon-neutral packaging on every delivery.
                        </p>

                        <div className="circle-benefits">
                            <div>
                                <h3>Priority Batches</h3>
                                <p>Early access to new handmade collections.</p>
                            </div>

                            <div>
                                <h3>Carbon Neutral</h3>
                                <p>Eco-friendly packaging on every delivery.</p>
                            </div>

                            <div>
                                <h3>Makers Notes</h3>
                                <p>Personal stories and notes from our artisans.</p>
                            </div>

                            <div>
                                <h3>Guaranteed Authenticity</h3>
                                <p>Every piece is genuinely handmade.</p>
                            </div>
                        </div>
                    </div>

                    <div className="benefits">
                        <h2>Why Shop with Little Wonders</h2>
                        <p>Free Shipping</p>
                        <p>Easy Returns</p>
                    </div>

                </div>

                <div className="login-container">

                    <p>ATELIER ACCESS GATE</p>

                    <h1 className="font-bold">Sign In to Little Wonders</h1>

                    <p>Welcome back to your collection</p>

                    <form onSubmit={handleLogin}>

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <label className="remember-label">
                            <input
                                type="checkbox"
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                            />
                            Remember this device
                        </label>

                        <button type="submit">
                            Sign In
                        </button>

                    </form>

                    {!loading && user && (
                        <div>
                            <p>Welcome back, {user.email}!</p>
                            <button type="button" onClick={logout}>
                                Sign Out
                            </button>
                        </div>
                    )}

                    {message !== "" && (
                        <p className="login-message">{message}</p>
                    )}

                    <p className="register-link">
                        Don&apos;t have an account?
                        <Link to="/register"> Create Account</Link>
                    </p>

                </div>

            </div>

            <div className="curated-section" id="curated">

                <div className="curated-text">
                    <p className="curated-label">OUR PHILOSOPHY</p>

                    <h2>Curated by Hand, Cherished for Generations</h2>

                    <p>
                        From unglazed terracotta to hand-spun raw linen,
                        explore how our makers shape slow luxury from raw
                        earth and natural pigments.
                    </p>

                    <button type="button">Learn More</button>
                </div>

            </div>

            <div className="guarantee">
                <h2>Crafted by Hand. Cherished for Generations</h2>
                <p>Earth First | Fair Atelier Wages | Slow Transit</p>
            </div>

            <footer className="main-footer">

                <div className="newsletter">
                    <h2>Little Wonders</h2>

                    <h3>Join our Slow Living Circle</h3>

                    <p>
                        Receive intimate seasonal dispatches, private studio previews,
                        and conversations with independent ceramicists and weavers.
                    </p>

                    <input
                        type="email"
                        placeholder="Enter your email address"
                    />

                    <button type="button">Subscribe</button>

                    <p>
                        Minor impact packaging &amp; carbon-neutral transport
                    </p>

                    <p>
                        © 1% For The Planet Member • B Corp Certified Studio Network
                    </p>
                </div>

                <div className="footer-column">
                    <h3>ATELIER SHOP</h3>
                    <p><Link to="/shop">Ceramics &amp; Stoneware</Link></p>
                    <p><Link to="/shop">Botanical Wax Candles</Link></p>
                    <p><Link to="/shop">Turned Woodwork</Link></p>
                    <p><Link to="/shop">Limited Studio Batches</Link></p>
                </div>

                <div className="footer-column">
                    <h3>OUR WORLD</h3>
                    <p>Our Story</p>
                    <p>The Artisans</p>
                    <p>Ethical Sourcing</p>
                    <p>Sustainability Charter</p>
                    <p>Studio Visits</p>
                </div>

                <div className="footer-column">
                    <h3>CUSTOMER CARE</h3>
                    <p><Link to="/cart">Shopping Cart</Link></p>
                    <p><Link to="/checkout">Checkout &amp; Delivery</Link></p>
                    <p><Link to="/login">Accounts</Link></p>
                    <p>Shipping &amp; Deliveries</p>
                    <p>Slow Returns Policy</p>
                </div>

                <div className="footer-bottom">
                    © 2024 Little Wonders Handmade Goods.
                </div>

            </footer>

        </div>
    );
}

export default Login;