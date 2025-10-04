// ShopSection.jsx
import React from "react";
import ShopCard from "./common/ShopCard";
import { dummyShops } from "@/lib/helpers/dummyShops";

export default function ShopSection() {
  // Group shops by categories
  const categoryMap = {};
  dummyShops.forEach((shop) => {
    shop.categories.forEach((cat) => {
      if (!categoryMap[cat]) categoryMap[cat] = [];
      categoryMap[cat].push(shop);
    });
  });

  const categories = Object.keys(categoryMap);

  return (
    <section className="max-w-7xl mx-auto p-4 mt-8 space-y-6">
      {/* Section Heading */}
      <h2 className="text-lg font-semibold">Discover Shops</h2>

      {/* No shops available */}
      {categories.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 px-4 bg-gray-50 rounded-lg border border-dashed border-gray-300">
          <div className="text-4xl mb-3">🛍️</div>
          <p className="text-gray-600 font-medium">
            No shops available right now
          </p>
          <p className="text-gray-400 text-sm mt-1">
            Please check back later for new shops.
          </p>
        </div>
      ) : categories.length === 1 ? (
        // ✅ If only one category → show shops directly
        <div className="flex space-x-3 overflow-x-auto scrollbar-hide">
          {categoryMap[categories[0]].map((shop) => (
            <div key={shop._id} className="flex-shrink-0 w-48">
              <ShopCard shop={shop} />
            </div>
          ))}
        </div>
      ) : (
        // ✅ Multiple categories → show sectioned layout
        categories.map((category) => (
          <div key={category}>
            {/* Section Header */}
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-md font-semibold">{category}</h3>
              <button className="text-sm text-primary hover:underline">
                See all
              </button>
            </div>

            {/* Horizontal Scroll Row */}
            <div className="flex space-x-3 overflow-x-auto scrollbar-hide">
              {categoryMap[category].map((shop) => (
                <div key={shop._id} className="flex-shrink-0 w-48">
                  <ShopCard shop={shop} />
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </section>
  );
}
