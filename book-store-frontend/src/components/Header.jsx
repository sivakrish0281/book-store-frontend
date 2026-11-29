import { useRef, useContext } from 'react';
import CartModal from './CartModal.jsx';
import { CartContext } from '../store/shopping-cart-context.jsx';
import { saveApi } from '../service/cart-service.js';

export default function Header() {

  const { items, clearCart } = useContext(CartContext);

  async function handleCheckout() {
    try {
      const payload = items.map((item) => ({
          bookId: item.id,
          quantity: item.quantity,
        }));
        if (payload.length > 0) {
          const response = await saveApi(payload);
          alert(response)
        }
      clearCart();
      modal.current.close();

    } catch (error) {
      console.error('Checkout failed:', error);
    }
  }

  const modal = useRef();

  const cartQuantity = items.length;

  function handleOpenCartClick() {
    modal.current.open();
  }

  let modalActions = <button>Close</button>;

  if (cartQuantity > 0) {
    modalActions = (
      <>
        <button>Close</button>
        <button onClick={handleCheckout}>Checkout</button>
      </>
    );
  }

  return (
    <>
      <CartModal
        ref={modal}
        title="Your Cart"
        actions={modalActions}
      />
      <header id="main-header">
        <div id="main-title">
          <h1>Available Books</h1>
        </div>
        <p>
          <button onClick={handleOpenCartClick}>Cart ({cartQuantity})</button>
        </p>
      </header>
    </>
  );
}
