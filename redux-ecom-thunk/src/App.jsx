import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./actions/productActions";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";

const App = () => {
  const dispatch = useDispatch();
  const { loading, items, error } = useSelector((s) => s.products);
  const [openCart, setOpenCart] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");


  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);


  const categories = React.useMemo(() => {
    const set = new Set(items.map((p) => p.category));
    return ["all", ...Array.from(set)];
  }, [items]);


  const filtered = items.filter((p) => {
    const matchCat = category === "all" || p.category === category;
    const matchQuery = p.title.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });
  return (
    <div className="min-h-screen bg-gray-50">
      <Header onOpenCart={() => setOpenCart(true)} />


      <main className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between py-6">
          <div className="flex gap-2 items-center">
            <label className="text-sm text-gray-600">Category</label>
            <select
              className="px-3 py-2 rounded-xl border bg-white"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>


          <input
            className="w-full sm:w-80 px-4 py-2 rounded-2xl border bg-white"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>


        {/* Content */}
        {loading && (
          <div className="py-24 text-center text-gray-500">Loading products…</div>
        )}
        {error && (
          <div className="py-24 text-center text-rose-600">{error}</div>
        )}


        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-20">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </main>


      <CartDrawer open={openCart} onClose={() => setOpenCart(false)} />
    </div>
  );
};

export default App;