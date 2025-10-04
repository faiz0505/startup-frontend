// ShopCard.jsx
import React from "react";

export default function ShopCard({ shop }) {
  return (
    <div className="border rounded-lg shadow-sm p-3 hover:shadow-md transition bg-white">
      {/* Logo */}
      <div className="w-full h-28 flex items-center justify-center bg-gray-50 rounded-md overflow-hidden">
        <img
          src={shop.logo?.url}
          alt={shop.name}
          className="object-contain h-full"
        />
      </div>

      {/* Shop Info */}
      <div className="mt-2">
        <h3 className="font-semibold text-sm truncate">{shop.name}</h3>
        <p className="text-xs text-gray-500 truncate">{shop.address?.city}, {shop.address?.state}</p>

        {/* Ratings */}
        <div className="flex items-center text-xs mt-1">
          <span className="text-yellow-500">⭐</span>
          <span className="ml-1">{shop.ratings}</span>
          <span className="ml-1 text-gray-400">({shop.reviewCount})</span>
        </div>
      </div>
    </div>
  );
}
