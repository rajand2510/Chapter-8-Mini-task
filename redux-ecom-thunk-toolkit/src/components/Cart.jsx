// src/components/Cart.jsx
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, incrementQty, decrementQty, clearCart } from "../slices/cartSlice";

export default function Cart() {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="p-6 bg-gray-50 shadow rounded-lg">
      <h2 className="text-xl font-bold mb-4">Cart</h2>
      {items.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        <>
          {items.map((i) => (
            <div key={i.id} className="flex items-center justify-between border-b py-2">
              <div>
                <p className="font-semibold">{i.title}</p>
                <p className="text-sm text-gray-600">${i.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => dispatch(decrementQty(i.id))} className="px-2">-</button>
                <span>{i.qty}</span>
                <button onClick={() => dispatch(incrementQty(i.id))} className="px-2">+</button>
              </div>
              <button
                onClick={() => dispatch(removeFromCart(i.id))}
                className="text-red-500 text-sm"
              >
                Remove
              </button>
            </div>
          ))}
          <div className="mt-4 flex justify-between items-center">
            <h3 className="font-bold text-lg">Total: ${total.toFixed(2)}</h3>
            <button
              onClick={() => dispatch(clearCart())}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}
