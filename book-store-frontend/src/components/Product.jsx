import { useContext } from "react";
import { CartContext } from "../store/shopping-cart-context";

export default function Product({
  id,
  title,
  price,
  author,
}) {
const { addItemToCart } = useContext(CartContext);

  return (
    <article className="product">
      <div className="product-content">
        <div>
          <h3>{title}</h3>
          <p>{author}</p>
          <p className='product-price'>${price}</p>
        </div>
        <p className='product-actions'>
          <button onClick={() => addItemToCart(id, title, price)}>Add to Cart</button>
        </p>
      </div>
    </article>
  );
}
