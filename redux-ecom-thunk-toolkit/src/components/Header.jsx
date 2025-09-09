import React from "react";
import { useSelector } from "react-redux";


const Header = ({ onOpenCart }) => {
    const count = useSelector((s) => s.cart.items.reduce((sum, i) => sum + i.qty, 0));


    return (
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-gray-100">
            <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
                <div className="flex items-center gap-2">
                    <span className="text-2xl">🛒</span>
                    <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Fake Store</h1>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={onOpenCart}
                        className="relative px-4 py-2 rounded-2xl bg-black text-white hover:opacity-90 transition shadow-soft"
                    >
                        Cart
                        <span className="absolute -top-2 -right-2 text-xs bg-rose-500 text-white px-2 py-0.5 rounded-full">
                            {count}
                        </span>
                    </button>
                </div>
            </div>
        </header>
    );
};


export default Header;