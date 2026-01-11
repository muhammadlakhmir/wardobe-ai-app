import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

function Wardrobe() {
  const { darkTheme } = useContext(ThemeContext);

  const items = [
    { name: "Red T-Shirt", type: "Top", color: "red" },
    { name: "Blue Jeans", type: "Bottom", color: "blue" },
    { name: "Green Jacket", type: "Top", color: "green" },
    { name: "Black Shoes", type: "Footwear", color: "black" },
  ];

  const colorMap = {
    red: "#b71c1c",
    blue: "#0d47a1",
    green: "#1b5e20",
    black: "#212121"
  };

  return (
    <div style={{ 
      padding: "40px", 
      minHeight: "80vh", 
      backgroundColor: darkTheme ? "#121212" : "#f1f1f1", 
      color: darkTheme ? "#f1f1f1" : "#121212", 
      transition: "all 0.3s"
    }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>My Wardrobe</h1>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {items.map((item, index) => (
          <div key={index} style={{
            backgroundColor: colorMap[item.color] || item.color,
            color: "#fff",
            padding: "20px",
            borderRadius: "8px",
            minWidth: "150px",
            textAlign: "center",
            boxShadow: "0 2px 6px rgba(0,0,0,0.4)",
            transition: "all 0.3s"
          }}>
            <h3>{item.name}</h3>
            <p>{item.type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wardrobe;
