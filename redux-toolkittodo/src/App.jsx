import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset, incrementByAmount } from "./counterSlice";

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      {/* Glass Card */}
      <div
        className="
          w-full max-w-sm
          rounded-2xl
          border border-white/20
          bg-white/30
          shadow-xl
          text-center
          p-8
        "
        style={{
          WebkitBackdropFilter: "blur(16px) saturate(150%)",
          backdropFilter: "blur(16px) saturate(150%)",
        }}
      >
        {/* Title */}
        <h1 className="text-xl font-semibold text-gray-800 mb-6">
          Redux Toolkit Counter
        </h1>

        {/* Counter Value */}
        <div className="text-5xl font-bold text-gray-900 mb-8">
          {count}
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => dispatch(increment())}
            className="px-4 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition"
          >
            + Increment
          </button>

          <button
            onClick={() => dispatch(decrement())}
            className="px-4 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition"
          >
            − Decrement
          </button>

          <button
            onClick={() => dispatch(reset())}
            className="px-4 py-2 col-span-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
          >
            Reset
          </button>

          <button
            onClick={() => dispatch(incrementByAmount(5))}
            className="px-4 py-2 col-span-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
          >
            + Add 5
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
