"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { UserButton, useUser } from "@clerk/nextjs";
import SearchBar from "./SearchBar";

const Header = () => {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !user) {
      router.push("/sign-in"); // Redirect to sign-in if not authenticated
    }
  }, [user, isLoaded, router]);

  if (!isLoaded) return null; // Prevent rendering until Clerk loads

  return (
    <div className="ml-64 p-6 border-b flex items-center justify-between bg-[#0d4e6a]">
      <SearchBar />
      <div className="flex items-center font-oswald gap-4">
        {user && <span className="text-[14px] font-medium text-white">Hello, {user.firstName}!</span>}
        <UserButton />
      </div>
    </div>
  );
};

export default Header;

