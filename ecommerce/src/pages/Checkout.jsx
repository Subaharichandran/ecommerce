import { useState } from "react";

export default function Checkout() {
  const [form, setForm] = useState({ name: "", address: "", amount: "" });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div>
      <h2>Checkout</h2>
      {success ? (
        <h3>✅ Ordered Successfully!</h3>
      ) : (
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Name" required
            onChange={(e) => setForm({ ...form, name: e.target.value })} /><br />
          <input type="text" placeholder="Address" required
            onChange={(e) => setForm({ ...form, address: e.target.value })} /><br />
          <input type="number" placeholder="Amount" required
            onChange={(e) => setForm({ ...form, amount: e.target.value })} /><br />
          <button type="submit">Submit Order</button>
        </form>
      )}
    </div>
  );
}
