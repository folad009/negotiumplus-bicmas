"use client";
import React, { useState } from "react";
import { useUser, UserButton } from "@clerk/nextjs";
import Image from "next/image";

const DefaultHeader = () => {
  const { isSignedIn, user } = useUser();
  const [isToggleOpen, setIsToggleOpen] = useState(false);

  return (
    <>
      <header className="relative z-20 w-full border-b shadow-lg border-slate-200 bg-white/90 shadow-slate-700/5 lg:border-slate-200 lg:backdrop-blur-sm">
        <div className="relative mx-auto max-w-full px-6 lg:max-w-5xl xl:max-w-7xl 2xl:max-w-[96rem]">
          <nav
            aria-label="main navigation"
            className="flex h-[5.5rem] items-center justify-between font-medium text-slate-700"
            role="navigation"
          >
            {/* Logo */}
            <a
              id="BICMAS"
              aria-label="BiCMAS Institute"
              aria-current="page"
              className="flex items-center font-oswald text-[#008080] gap-2 py-3 text-lg whitespace-nowrap focus:outline-none"
              href="/"
            >
              <Image src="/assets/img/negotiumplus-logo.png" alt="CareerXpress Logo" width={200} height={200} />
            </a>

            {/* Mobile Toggle Button */}
            <button
              className={`relative order-10 block h-10 w-10 self-center lg:hidden ${
                isToggleOpen
                  ? "visible opacity-100 [&_span:nth-child(1)]:w-6 [&_span:nth-child(1)]:translate-y-0 [&_span:nth-child(1)]:rotate-45 [&_span:nth-child(2)]:-rotate-45 [&_span:nth-child(3)]:w-0"
                  : ""
              }`}
              onClick={() => setIsToggleOpen(!isToggleOpen)}
              aria-expanded={isToggleOpen ? "true" : "false"}
              aria-label="Toggle navigation"
            >
              <div className="absolute w-6 transform -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2">
                <span className="absolute block h-0.5 w-9/12 -translate-y-2 transform rounded-full bg-slate-900 transition-all duration-300"></span>
                <span className="absolute block h-0.5 w-6 transform rounded-full bg-slate-900 transition duration-300"></span>
                <span className="absolute block h-0.5 w-1/2 origin-top-left translate-y-2 transform rounded-full bg-slate-900 transition-all duration-300"></span>
              </div>
            </button>

            {/* Navigation Menu (Centered) */}
            <ul
              role="menubar"
              aria-label="Select page"
              className={`flex-1 flex justify-center font-oswald items-center gap-8 absolute left-0 top-0 z-[-1] h-[28.5rem] w-full bg-white/90 px-8 pb-12 pt-24 font-medium duration-300 lg:relative lg:z-0 lg:flex lg:h-full lg:w-auto lg:items-center lg:bg-transparent lg:px-0 lg:py-0 lg:opacity-100 lg:visible ${
                isToggleOpen
                  ? "visible opacity-100 backdrop-blur-sm"
                  : "invisible opacity-0"
              }`}
            >
              <li>
                <a
                  className="py-4 transition-colors duration-300 hover:text-[#008080] focus:text-[#008080] lg:px-4"
                  href="/browse"
                >
                  Assigned Courses
                </a>
              </li>
              <li>
                <a
                  className="py-4 transition-colors duration-300 hover:text-[#008080] focus:text-[#008080] lg:px-4"
                  href="#"
                >
                  FAQs
                </a>
              </li>
              <li>
                <a
                  className="py-4 transition-colors duration-300 hover:text-[#008080] focus:text-[#008080] lg:px-4"
                  href="#"
                >
                  Contact
                </a>
              </li>
            </ul>

            {/* Login/Logout Button (Right Side) */}
            <div className="ml-auto">
              {isSignedIn ? (
                <div className="inline-flex">
                  <span className="text-[14px] font-medium font-oswald mr-4">
                    Hello, {user.firstName}!
                  </span>
                  <UserButton />
                </div>
              ) : (
                <a href="/sign-in">
                  <button className="inline-flex h-10 animate-shimmer font-oswald items-center justify-center rounded-md border border-[#9dcad2] dark:border-slate-800 bg-[linear-gradient(110deg,#256ca6,45%,#9dcad2,55%,#256ca6)] dark:bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-6 font-medium text-white dark:text-slate-400 transition-colors focus:outline-none focus-visible:ring-2 focus:ring-slate-700 focus:ring-offset-2 focus:ring-offset-slate-400 dark:focus:ring-slate-300">
                    Login
                  </button>
                </a>
              )}
            </div>
          </nav>
        </div>
      </header>
    </>
  );
};

export default DefaultHeader;
