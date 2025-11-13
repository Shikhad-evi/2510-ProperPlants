export function CartItem({ item, onUpdateQuantity, onRemoveFromCart }) {
  const handleIncrement = () => {
    onUpdateQuantity(item.id, 1);
  };

  const handleDecrement = () => {
    onUpdateQuantity(item.id, -1);
  };

  const handleRemove = () => {
    onRemoveFromCart(item.id);
  };

  return (
    <div className="cart-item">
      <div className="cart-item-info">
        <span className="cart-item-emoji">{item.emoji}</span>
        <div className="cart-item-details">
          <h4 className="cart-item-name">{item.name}</h4>
          <p className="cart-item-price">${item.price} each</p>
        </div>
      </div>
      
      <div className="cart-item-controls">
        <div className="quantity-controls">
          <button 
            className="quantity-btn"
            onClick={handleDecrement}
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="quantity-display">{item.quantity}</span>
          <button 
            className="quantity-btn"
            onClick={handleIncrement}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <button 
          className="remove-btn"
          onClick={handleRemove}
        >
          Remove
        </button>
      </div>
    </div>
  );
}