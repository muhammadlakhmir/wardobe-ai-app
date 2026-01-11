function WardrobeItem({ item }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      margin: "10px 0",
      padding: "10px",
      borderRadius: "5px"
    }}>
      <h3>{item.name}</h3>
      <p>Type: {item.type}</p>
      <p>Color: {item.color}</p>
    </div>
  );
}

export default WardrobeItem;
