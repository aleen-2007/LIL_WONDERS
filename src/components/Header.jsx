import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "../css/header-responsive.css";

function Header() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const displayName =
    user?.displayName?.trim() ||
    user?.name?.trim() ||
    user?.email?.split("@")[0] ||
    "Member";

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">

        <Link to="/" className="brand" onClick={closeMenu}>
          ✿ Little Wonders
        </Link>

        <nav className="main-nav">
          <Link className="active" to="/" onClick={closeMenu}>Home</Link>
          <Link to="/shop" onClick={closeMenu}>Shop</Link>
          <Link to="/cart" onClick={closeMenu}>Cart</Link>
          <Link to="/checkout">Checkout</Link>
          <Link to="/overview" onClick={closeMenu}>Seller Dashboard</Link>
          <Link to="/admin-dashboard" onClick={closeMenu}>Admin Dashboard</Link>
          <Link to="/add-product" onClick={closeMenu}>Add new creation</Link>
        </nav>

        <div className="header-actions">
          <Link to="/shop">⌕</Link>
          {user ? (
            <>
              <span className="header-user">
                Hello, {displayName}
              </span>

              <button
                type="button"
                className="header-auth-button"
                onClick={logout}
              >
                Log Out
              </button>
            </>
          ) : (
            <Link to="/login" className="header-auth-button">
              Sign In
            </Link>
          )}
        </div>

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {menuOpen && (
          <nav className="mobile-nav">
          <Link className="active" to="/" onClick={closeMenu}>Home</Link>
          <Link to="/shop" onClick={closeMenu}>Shop</Link>
          <Link to="/cart" onClick={closeMenu}>Cart</Link>
          <Link to="/checkout">Checkout</Link>
          <Link to="/overview" onClick={closeMenu}>Seller Dashboard</Link>
          <Link to="/admin-dashboard" onClick={closeMenu}>Admin Dashboard</Link>
          <Link to="/add-product" onClick={closeMenu}>Add new creation</Link>

            {user ? (
              <>
                <span className="header-user">Hello, {displayName}</span>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                >
                  Log Out
                </button>
              </>
            ) : (
              <Link to="/login" className="text-sm whitespace-nowrap" onClick={closeMenu}>
                Sign In
              </Link>
            )}
          </nav>
        )}

      </div>
    </header>
  );
}

export default Header;