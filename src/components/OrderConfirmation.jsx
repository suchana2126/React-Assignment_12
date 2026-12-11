import { CheckCircle2, Package, ShoppingBag, ArrowRight } from "lucide-react";

function OrderConfirmation({ order, onContinueShopping, onViewOrders }) {
  if (!order) return null;

  return (
    <section className="confirmation-page">
      <div className="confirmation-card">
        <div className="confirmation-icon">
          <CheckCircle2 size={65} />
        </div>

        <span className="section-eyebrow">ORDER SUCCESSFUL</span>

        <h1>Thank You for Your Order!</h1>

        <p className="confirmation-message">
          Your order has been placed successfully. We appreciate your purchase!
        </p>

        <div className="confirmation-order-info">
          <div>
            <span>Order ID</span>
            <strong>#{order.id.slice(0, 8).toUpperCase()}</strong>
          </div>

          <div>
            <span>Order Date</span>
            <strong>{order.date}</strong>
          </div>

          <div>
            <span>Payment Method</span>
            <strong>{order.payment || "Cash on Delivery"}</strong>
          </div>

          <div>
            <span>Order Status</span>
            <strong className="confirmation-status">{order.status}</strong>
          </div>

          <div className="confirmation-total">
            <span>Total Paid</span>
            <strong>${order.total.toFixed(2)}</strong>
          </div>
        </div>

        <div className="confirmation-buttons">
          <button onClick={onViewOrders}>
            <Package size={18} />
            View My Orders
          </button>

          <button onClick={onContinueShopping}>
            <ShoppingBag size={18} />
            Continue Shopping
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default OrderConfirmation;