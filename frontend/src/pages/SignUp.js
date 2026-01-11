import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

function SignUp() {
  const { darkTheme } = useContext(ThemeContext);

  const bg = darkTheme ? "#121212" : "#f1f1f1";
  const color = darkTheme ? "#f1f1f1" : "#121212";
  const inputBg = darkTheme ? "#1f1f1f" : "#fff";
  const inputColor = darkTheme ? "#f1f1f1" : "#121212";

  return (
    <div style={{ padding: "40px", minHeight: "80vh", backgroundColor: bg, color, transition: "all 0.3s" }}>
      <h1>Sign Up</h1>
      <form style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "20px" }}>
        <input placeholder="Name" style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", backgroundColor: inputBg, color: inputColor, transition: "all 0.3s" }} />
        <input placeholder="Email" style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", backgroundColor: inputBg, color: inputColor, transition: "all 0.3s" }} />
        <input type="password" placeholder="Password" style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", backgroundColor: inputBg, color: inputColor, transition: "all 0.3s" }} />
        <button type="submit" style={{ padding: "10px", borderRadius: "6px", backgroundColor: darkTheme ? "#1f1f1f" : "#ddd", color: darkTheme ? "#f1f1f1" : "#121212", border: "none", cursor: "pointer", transition: "all 0.3s" }}>Sign Up</button>
      </form>
    </div>
  );
}

export default SignUp;
