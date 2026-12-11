import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight
} from "lucide-react";

function Cart({
  items,
  subtotal,
  discount,
  tax,
  total,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout
}) {
  return (
    <div className="cart-overlay">
      <div className="cart-panel">
        <div className="cart-header">
          <div>
            <h2>Your Cart</h2>
            <p>{items.length} different products</p>
          </div>

          <button className="modal-close" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={55} />
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added anything yet.</p>
            <button onClick={onClose}>Continue Shopping</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.title} />

                  <div className="cart-item-info">
                    <h3>{item.title}</h3>
                    <strong>${item.price.toFixed(2)}</strong>

                    <div className="quantity-controls">
                      <button onClick={() => onDecrease(item.id)}>
                        <Minus size={15} />
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => onIncrease(item.id)}>
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>

                  <button
                    className="remove-item"
                    onClick={() => onRemove(item.id)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div>
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <div>
                <span>Discount</span>
                <strong>-${discount.toFixed(2)}</strong>
              </div>

              <div>
                <span>Tax (5%)</span>
                <strong>${tax.toFixed(2)}</strong>
              </div>

              <div className="cart-total">
                <span>Total</span>
                <strong>${total.toFixed(2)}</strong>
              </div>

              <button className="checkout-button" onClick={onCheckout}>
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;