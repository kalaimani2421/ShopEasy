import { Link } from "react-router-dom";
function Cart({
  cart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h1>Your Cart 🛒</h1>
        <h2>Your cart is empty</h2>
        <p>Add some products to your cart.</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Cart 🛒</h1>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>

          <img src={item.image} alt={item.name} />

          <div className="cart-info">
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>

            <div className="quantity">
              <button onClick={() => decreaseQuantity(item.id)}>
                -
              </button>

              <span>{item.quantity}</span>

              <button onClick={() => increaseQuantity(item.id)}>
                +
              </button>
            </div>

            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>

        </div>
      ))}

      <div className="cart-total">
        <h2>Total: ₹{total}</h2>

        <Link to="/checkout">
  <button>Checkout</button>
</Link>
      </div>
    </div>
  );
}

export default Cart;