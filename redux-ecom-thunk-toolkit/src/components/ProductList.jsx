// src/components/ProductList.jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../slices/productSlice";
import { addToCart } from "../slices/cartSlice";

export default function ProductList() {
  const dispatch = useDispatch();
  const { loading, data: products, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p className="text-center mt-6">Loading...</p>;
  if (error) return <p className="text-red-500 text-center">{error}</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">
      {products.map((p) => (
        <div key={p.id} className="border rounded-xl shadow p-4 bg-white flex flex-col">
          <img src={p.image} alt={p.title} className="h-40 object-contain mb-3" />
          <h2 className="font-semibold text-sm line-clamp-2">{p.title}</h2>
          <p className="text-lg font-bold mt-2">${p.price}</p>
          <button
            onClick={() => dispatch(addToCart(p))}
            className="mt-auto bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
