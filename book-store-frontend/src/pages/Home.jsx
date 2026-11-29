import Header from "../components/Header" 
import Shop from "../components/Shop"
import CartContextProvider from "../store/shopping-cart-context-provider" 

function Home() {

  return (
    <CartContextProvider>
      <Header />
      <Shop></Shop>
    </CartContextProvider>
  );
}

export default Home;