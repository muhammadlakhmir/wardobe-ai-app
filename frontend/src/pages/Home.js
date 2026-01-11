import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

function Home() {
  const { darkTheme } = useContext(ThemeContext);

  const bg = darkTheme ? "#121212" : "#f1f1f1";
  const color = darkTheme ? "#f1f1f1" : "#121212";
  const buttonBg = darkTheme ? "#1f1f1f" : "#ddd";
  const buttonColor = darkTheme ? "#f1f1f1" : "#121212";

  return (
    <div
      style={{
        padding: "40px",
        minHeight: "80vh",
        backgroundColor: bg,
        color: color,
        textAlign: "center",
        transition: "all 0.3s",
      }}
    >
      <h1 style={{ fontSize: "36px", marginBottom: "20px" }}>Wardrobe AI</h1>
      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Manage your clothes smartly.
      </p>
      <a
        href="/wardrobe"
        style={{
          display: "inline-block",
          padding: "12px 24px",
          backgroundColor: buttonBg,
          color: buttonColor,
          borderRadius: "6px",
          textDecoration: "none",
          transition: "all 0.3s",
        }}
      >
        Go to Wardrobe
      </a>
    </div>
  );
}

export default Home;
