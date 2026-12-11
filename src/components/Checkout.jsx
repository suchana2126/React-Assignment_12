import { useState } from "react";
import {
  ArrowLeft,
  CreditCard,
  MapPin,
  ShoppingBag,
  ShieldCheck
} from "lucide-react";

function Checkout({ items, subtotal, discount, tax, total, onBack, onPlaceOrder }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    payment: "Cash on Delivery"
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.postalCode.trim()
    ) {
      setError("Please complete all delivery details.");
      return;
    }

    onPlaceOrder(form);
  };

  return (
    <section className="checkout-page">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={18} />
        Back to Cart
      </button>

      <div className="checkout-heading">
        <span className="section-eyebrow">ALMOST THERE</span>
        <h1>Checkout</h1>
        <p>Complete your details to place your order.</p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="checkout-section">
            <h2><MapPin size={20} /> Delivery Information</h2>

            <div className="checkout-fields">
              <input
                name="fullName"
                placeholder="Full Name"
                value={form.fullName}
                onChange={handleChange}
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
              />

              <input
                name="phone"
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
              />

              <input
                name="address"
                placeholder="Street Address"
                value={form.address}
                onChange={handleChange}
              />

              <input
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
              />

              <input
                name="postalCode"
                placeholder="Postal Code"
                value={form.postalCode}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="checkout-section">
            <h2><CreditCard size={20} /> Payment Method</h2>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="Cash on Delivery"
                checked={form.payment === "Cash on Delivery"}
                onChange={handleChange}
              />
              Cash on Delivery
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="Online Payment (Demo)"
                checked={form.payment === "Online Payment (Demo)"}
                onChange={handleChange}
              />
              Online Payment (Demo)
            </label>
          </div>

          {error && <p className="checkout-error">{error}</p>}

          <button type="submit" className="place-order-button">
            Place Order
            <ShieldCheck size={19} />
          </button>
        </form>

        <aside className="checkout-summary">
          <h2><ShoppingBag size={20} /> Order Summary</h2>

          {items.map((item) => (
            <div className="checkout-item" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div>
                <h4>{item.title}</h4>
                <p>Qty: {item.quantity}</p>
              </div>
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
          ))}

          <div className="checkout-total-row">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>

          <div className="checkout-total-row">
            <span>Discount</span>
            <strong>-${discount.toFixed(2)}</strong>
          </div>

          <div className="checkout-total-row">
            <span>Tax</span>
            <strong>${tax.toFixed(2)}</strong>
          </div>

          <div className="checkout-grand-total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Checkout;