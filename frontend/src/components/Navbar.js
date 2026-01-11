import { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiSun, FiMoon } from "react-icons/fi";
import { ThemeContext } from "../ThemeContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { darkTheme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [menuOpen]);

  const navBg = darkTheme ? "#1f1f1f" : "#ddd";
  const navColor = darkTheme ? "#f1f1f1" : "#121212";

  return (
    <>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 24px",
          backgroundColor: navBg,
          color: navColor,
          boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
          position: "sticky",
          top: 0,
          left: 0,
          width: "100vw",
          zIndex: 1000,
          transition: "all 0.3s",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <FiMenu
            size={28}
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ cursor: "pointer", marginRight: "16px" }}
          />
          <h2
            style={{
              margin: 0,
              fontSize: "22px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Wardrobe AI
          </h2>
        </div>

        <div onClick={toggleTheme} style={{ cursor: "pointer" }}>
          {darkTheme ? <FiMoon size={24} /> : <FiSun size={24} />}
        </div>
      </nav>

      <div
        style={{
          position: "fixed",
          top: 0,
          left: menuOpen ? "0" : "-250px",
          width: "250px",
          height: "100vh",
          backgroundColor: navBg,
          padding: "60px 20px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          transition: "left 0.3s, background-color 0.3s",
          zIndex: 1001,
        }}
      >
        <Link to="/" style={{ color: navColor, fontSize: "18px" }} onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/wardrobe" style={{ color: navColor, fontSize: "18px" }} onClick={() => setMenuOpen(false)}>Wardrobe</Link>
        <Link to="/signup" style={{ color: navColor, fontSize: "18px" }} onClick={() => setMenuOpen(false)}>Sign Up</Link>
        <Link to="/login" style={{ color: navColor, fontSize: "18px" }} onClick={() => setMenuOpen(false)}>Login</Link>
      </div>

      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.4)",
            zIndex: 1000,
          }}
        />
      )}
    </>
  );
}

export default Navbar;
