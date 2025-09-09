import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { incrementQty, decrementQty, removeFromCart, clearCart } from "../actions/cartActions";

const CartDrawer = ({ open, onClose }) => {
    const dispatch = useDispatch();
    const items = useSelector((s) => s.cart.items);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

    return (
        <div className={`fixed inset-0 z-30 ${open ? "pointer-events-auto" : "pointer-events-none"}`}>
            {/* Backdrop */}
            <div
                className={`absolute inset-0 bg-black/30 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
                onClick={onClose}
            />
            {/* Panel */}
            <div
                className={`absolute right-0 top-0 h-full w-full sm:w-[420px] bg-white shadow-2xl transform transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}
            >
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-lg font-semibold">Your Cart</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-900">✕</button>
                </div>

                {items.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">Your cart is empty</div>
                ) : (
                    <div className="flex flex-col h-full">
                        <div className="flex-1 overflow-auto p-4 space-y-4">
                            {items.map((item) => (
                                <div key={item.id} className="flex gap-3">
                                    <img src={item.image} alt={item.title} className="w-16 h-16 object-contain bg-gray-50 rounded" />
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium truncate" title={item.title}>{item.title}</p>
                                        <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                                        <div className="mt-2 flex items-center gap-2">
                                            <button
                                                className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
                                                onClick={() => dispatch(decrementQty(item.id))}
                                            >
                                                -
                                            </button>
                                            <span className="w-8 text-center">{item.qty}</span>
                                            <button
                                                className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
                                                onClick={() => dispatch(incrementQty(item.id))}
                                            >
                                                +
                                            </button>
                                            <button
                                                className="ml-auto text-rose-600 hover:underline"
                                                onClick={() => dispatch(removeFromCart(item.id))}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-4 border-t">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold">Subtotal:</span>
                                <span className="font-bold">${subtotal.toFixed(2)}</span>
                            </div>
                            <button
                                className="mt-4 w-full py-2 bg-rose-600 text-white rounded hover:bg-rose-700"
                                onClick={() => dispatch(clearCart())}
                            >
                                Clear Cart
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartDrawer