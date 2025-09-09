import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset, setPage } from "./redux/actions";
import { selectCount, selectPaginatedHistory, selectTotalPages } from "./redux/selectors";

export default function App() {
  const count = useSelector(selectCount);
  const history = useSelector(selectPaginatedHistory);
  const totalPages = useSelector(selectTotalPages);
  const page = useSelector((state) => state.history.page);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 ">
      <div className="bg-white shadow-xl rounded-2xl p-8 text-center w-full max-w-lg ">
        <h1 className="text-2xl font-bold mb-4">Redux Counter with History</h1>

        <p className="text-5xl font-extrabold mb-6">{count}</p>

        {/* Counter Controls */}
        <div className="flex gap-4 justify-center mb-6">
          <button
            onClick={() => dispatch(decrement())}
            className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
          >
            −
          </button>
          <button
            onClick={() => dispatch(reset())}
            className="px-4 py-2 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600 transition"
          >
            Reset
          </button>
          <button
            onClick={() => dispatch(increment())}
            className="px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition"
          >
            +
          </button>
        </div>

        {/* History */}
        <div className="text-left">
          <h2 className="text-lg font-semibold mb-2">History</h2>
          <ul className="bg-slate-50 rounded-lg p-3 h-40 overflow-y-auto ">
            {history.map((val, i) => (
              <li key={i} className="text-sm py-1 border-b border-slate-200 last:border-none">
                Value: {val}
              </li>
            ))}
          </ul>

          {/* Pagination */}
          <div className="flex justify-center gap-2 mt-3 w-[400px]  overflow-x-scroll">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => dispatch(setPage(num))}
                className={`px-3 py-1 rounded-lg text-sm ${
                  num === page
                    ? "bg-blue-600 text-white"
                    : "bg-slate-200 hover:bg-slate-300"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
