"use client";
import { Layout, Mail, Search, ShipWheel } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

const SideBarNav = () => {
  const menuList = [
    {
      id: 1,
      name: "Browse",
      icon: Search,
      path: "/browse",
    },
    {
      id: 2,
      name: "Dashboard",
      icon: Layout,
      path: "/dashboard",
    },
    {
      id: 3,
      name: "Manage Account",
      icon: ShipWheel,
      path: "/settings",
    },
    {
      id: 4,
      name: "Newsletter",
      icon: Mail,
      path: "/newsletter",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="h-full bg-white border-r flex flex-col overflow-y-auto shadow-md">
      <div className="p-5 border-b">
        <Image
          src="/assets/img/bicmas-logo.png"
          alt="BICMAS Logo"
          width={100}
          height={100}
        />
      </div>
      <div className="flex flex-col">
        {menuList.map((item, index) => (
          <div
            className={`flex gap-2 items-center p-4 px-6 text-gray-500 hover:bg-[#008080] hover:text-white cursor-pointer ${
              activeIndex === index ? "bg-[#008080] text-white" : null
            }`}
            onClick={() => setActiveIndex(index)}
            key={item.id}
          >
            <item.icon />
            <h2>{item.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SideBarNav;
