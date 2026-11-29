import { useReducer } from "react";
import { CartContext } from "./shopping-cart-context";

function shoppingCartReducer(state, action) {
  if(action.type === 'ADD_ITEM') {
    const updatedItems = [...state.items];

      const existingCartItemIndex = updatedItems.findIndex(
        (cartItem) => cartItem.id === action.payload.id
      );
      const existingCartItem = updatedItems[existingCartItemIndex];

      if (existingCartItem) {
        const updatedItem = {
          ...existingCartItem,
          quantity: existingCartItem.quantity + 1,
        };
        updatedItems[existingCartItemIndex] = updatedItem;
      } else {
        updatedItems.push({
          id: action.payload.id,
          name: action.payload.title,
          price: action.payload.price,
          quantity: 1,
        });
      }

      return {
        items: updatedItems,
      };
  }

  if(action.type === 'UPDATE_ITEM') {
      const updatedItems = [...state.items];
      const updatedItemIndex = updatedItems.findIndex(
        (item) => item.id === action.payload.productId
      );

      const updatedItem = {
        ...updatedItems[updatedItemIndex],
      };

      updatedItem.quantity += action.payload.amount;

      if (updatedItem.quantity <= 0) {
        updatedItems.splice(updatedItemIndex, 1);
      } else {
        updatedItems[updatedItemIndex] = updatedItem;
      }

      return {
        ...state,
        items: updatedItems,
      };

  }

  if (action.type === 'CLEAR_ITEM') {
    return {
      ...state,
      items: [],
    };
  }

  return state;
}

export default function CartContextProvider({children}) {

  const [shoppingCartState, shoppingCartDispatch] = useReducer(shoppingCartReducer, {
    items: [],
  });

  function handleAddItemToCart(id, title, price) {
    shoppingCartDispatch({
      type: 'ADD_ITEM',
      payload: {
        id,
        title,
        price
      }
    });
  }

  function handleUpdateCartItemQuantity(productId, amount) {
    shoppingCartDispatch({
      type: 'UPDATE_ITEM',
      payload: {
        productId,
        amount
      }
    });
  }

  function handleClearCart() {
    shoppingCartDispatch({
      type: 'CLEAR_ITEM',
    });
  }

  const ctxValue = {
    items: shoppingCartState.items,
    addItemToCart: handleAddItemToCart,
    updateItemQuantity: handleUpdateCartItemQuantity,
    clearCart: handleClearCart
  };

  return <CartContext.Provider value={ctxValue}>
    {children}
  </CartContext.Provider>

}