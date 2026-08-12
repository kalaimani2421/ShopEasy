import { useState } from "react";

function Checkout({ cart }) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (orderPlaced) {
    return (
      <div className="success-page">
        <h1>✅ Order Placed Successfully!</h1>
        <p>Thank you for shopping with ShopEasy.</p>
        <p>Your order will be delivered soon.</p>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-box">
        <h2>Delivery Details</h2>

        <input type="text" placeholder="Full Name" />
        <input type="text" placeholder="Phone Number" />
        <input type="text" placeholder="Address" />
        <input type="text" placeholder="City" />

        <h2>Total: ₹{total}</h2>

        <button onClick={() => setOrderPlaced(true)}>
          Place Order
        </button>
      </div>
    </div>
  );
}

export default Checkout;