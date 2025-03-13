"use client"
import React, { useState } from "react";

const CategoryFilter = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const filterOptions = [
    {
      id: 1,
      name: "All",
      value: "all",
    },
    {
      id: 2,
      name: "FMCG Sales",
      value: "fcmg",
    },
    {
      id: 2,
      name: "Sales & Retail",
      value: "sales",
    },
    {
      id: 3,
      name: "Retailer",
      value: "retailer",
    },
  ];

  return (
    <div className="flex gap-5">
      {filterOptions.map((item, index) => (
        <button
          key={index}
          onClick={() => setActiveIndex(index)}
          className={`border p-2 px-4 text-[12px] rounded-md hover:border-[#008080] hover:text-[#008080] font-semibold ${activeIndex == index ? "border-[#008080] bg-[#008080] text-white" : null}`}
        >
          <h2>{item.name}</h2>
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
