import { Link } from "react-router-dom";

export default function Cart({ cart, setCart }) {
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.length === 0 ? <p>No items in cart</p> : null}
      {cart.map((item) => (
        <div key={item.id} style={{ margin: "10px" }}>
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>
      <Link to="/checkout"><button>Go to Checkout</button></Link>
    </div>
  );
}
