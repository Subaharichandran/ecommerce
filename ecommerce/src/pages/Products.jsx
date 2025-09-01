const products = [
  { id: 1, name: "Laptop", price: 50000, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Phone", price: 20000, image: "https://via.placeholder.com/150" }
];

export default function Products({ cart, setCart }) {
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <h2>Products</h2>
      {products.map((p) => (
        <div key={p.id} style={{ margin: "10px", border: "1px solid black", padding: "10px" }}>
          <img src={p.image} alt={p.name} />
          <h3>{p.name}</h3>
          <p>₹{p.price}</p>
          <button onClick={() => addToCart(p)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
