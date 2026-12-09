import { useEffect, useRef } from 'react';
import { formatMoney } from '../../utils/money';

// Shown after an order is sent to the kitchen, so the cashier can read it back to the customer.
export default function OrderConfirmation({ confirmation, onClose }) {
  const buttonRef = useRef(null);
  useEffect(() => buttonRef.current?.focus(), []);

  return (
    <div className="dialog-backdrop" role="presentation">
      <div className="dialog dialog--confirm" role="alertdialog" aria-modal="true" aria-labelledby="order-confirm-heading">
        <h2 id="order-confirm-heading">Order placed</h2>
        <p className="confirm__number">{`Order #${confirmation.orderId}`}</p>
        <ul className="confirm__lines">
          {confirmation.lines.map((line) => <li key={line.lineId}>{line.quantity} × {line.name}</li>)}
        </ul>
        <p>Total charged: <strong>{formatMoney(confirmation.total)}</strong></p>
        <p>The order was sent to the kitchen.</p>
        <button type="button" className="dialog__add" ref={buttonRef} onClick={onClose}>Done</button>
      </div>
    </div>
  );
}
