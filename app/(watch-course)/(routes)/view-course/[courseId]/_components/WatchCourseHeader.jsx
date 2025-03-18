"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { UserButton, useUser } from "@clerk/nextjs";
import SearchBar from "@/app/(home)/_components/SearchBar";


const WatchCourseHeader = () => {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !user) {
      router.push("/sign-in");
    }
  }, [user, isLoaded, router]);

  if (!isLoaded) return null; 

  return (
    <div className=" p-6 border-b flex items-center justify-between bg-[#094f4f]">
        <h2 className="font-bold text-center text-[20px] text-white">BICMAS Sales Academy</h2>
        <SearchBar />
      <div className="flex items-center gap-4">
        {user && <span className="text-[14px] font-medium text-white">Hello, {user.firstName}!</span>}
        <UserButton />
      </div>
    </div>
  );
};

export default WatchCourseHeader;