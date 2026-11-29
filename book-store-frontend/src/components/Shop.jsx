import { useState, useEffect } from "react";
import Product from "./Product"
import { getApi } from "../service/book-service";

export default function Shop() {

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const controller = new AbortController();
    setLoading(true);
    try {
      const data = await getApi(controller.signal);
      setBooks(data);
    } catch (error) {
      const fieldErrors = error.response?.data?.errors;
        if (fieldErrors) {
          Object.entries(fieldErrors).forEach(([field, message]) => {
            setError(field, {
              type: "server",
              message: String(message),
            });
          });
        } else {
          setApiError(error.response?.data?.message);
        }
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section id="shop">
      <ul id="products">
        {books.map((product) => (
          <li key={product.id}>
            <Product {...product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
