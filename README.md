import React, { useState } from "react";

const Pagination = ({ data, itemsPerPage }) => {
  const [currentPage, setCurrentPage] = useState(1);

  // calculate indexes
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = data.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  return (
    <div className="p-4">
      {/* Render Data */}
      <ul className="space-y-2">
        {currentItems.map((item, index) => (
          <li key={index} className="p-2 border rounded">
            {item}
          </li>
        ))}
      </ul>

      {/* Pagination Buttons */}
      <div className="flex gap-2 mt-4 justify-center">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>

        {[...Array(totalPages).keys()].map((num) => (
          <button
            key={num + 1}
            onClick={() => setCurrentPage(num + 1)}
            className={`px-3 py-1 rounded ${
              currentPage === num + 1 ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            {num + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

// Example usage
export default function App() {
  const data = Array.from({ length: 42 }, (_, i) => `Item ${i + 1}`);

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Pagination Example</h1>
      <Pagination data={data} itemsPerPage={5} />
    </div>
  );
}
