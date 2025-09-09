import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../actions/cartActions";


const ProductCard = ({ product }) => {
    const dispatch = useDispatch();
    const add = () => dispatch(addToCart(product));


    return (
        <div className="bg-white rounded-2xl shadow-soft p-4 flex flex-col">
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-50 flex items-center justify-center">
                <img src={product.image} alt={product.title} className="h-full object-contain" />
            </div>
            <h3 className="mt-3 font-semibold text-gray-900 line-clamp-2" title={product.title}>
                {product.title}
            </h3>
            <p className="mt-1 text-sm text-gray-500 line-clamp-2">{product.category}</p>
            <div className="mt-3 flex items-center justify-between">
                <span className="text-lg font-bold">${product.price}</span>
                <button
                    onClick={add}
                    className="px-3 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition"
                >
                    Add to cart
                </button>
            </div>
        </div>
    );
};


export default ProductCard;