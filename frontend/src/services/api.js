export async function fetchWardrobe() {
  try {
    const response = await fetch("http://localhost:5000/wardrobe");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching wardrobe:", error);
    return [];
  }
}
