import React from "react";

export default function Card({ title, value, children }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-5 border border-gray-100">
      <p className="text-gray-500 text-sm mb-2">{title}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
      <div className="mt-3">{children}</div>
    </div>
  );
}
