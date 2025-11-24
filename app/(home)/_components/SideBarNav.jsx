"use client";
import { Layout, Search, ShipWheel } from "lucide-react";
import { usePathname, useRouter } from "next/navigation"; 
import React, { useEffect, useState } from "react";
import Image from "next/image";

const SideBarNav = () => {
  const router = useRouter(); 
  const pathname = usePathname();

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
      path: "/manage-account",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const currentIndex = menuList.findIndex((item) => item.path === pathname)
    if (currentIndex !== -1) {
      setActiveIndex(currentIndex);
    }
  }, [pathname]);

  const handleNavigation = (path, index) => {
    setActiveIndex(index);
    router.push(path); 
  };

  return (
    <div className="h-full bg-white border-r flex flex-col overflow-y-auto shadow-md">
      <div className="p-5 border-b cursor-pointer">
        <a href="/">
          <Image src="/assets/img/negotiumplus-logo.png" alt="CareerXpress Logo" width={200} height={200} />
        </a>
        
      </div>
      <div className="flex flex-col">
        {menuList.map((item, index) => (
          <div
            key={item.id}
            className={`flex gap-2 items-center p-4 px-6 text-gray-500 hover:bg-[#0d4e6a] font-oswald hover:text-white cursor-pointer ${
              activeIndex === index ? "bg-[#117da4] text-white" : ""
            }`}
            onClick={() => handleNavigation(item.path, index)}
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
