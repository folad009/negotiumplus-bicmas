"use client"
// import { useMotionValue, useTransform } from "framer-motion";
import React from "react";
import styled from "styled-components";

const StatsSection = () => {
  // const count = useMotionValue(0)
  //const rounded = useTransform(() => Math.round(count.get()))
  return (
    <section className="text-[#9dcad2] body-font bg-[#008080]">
      <div className="px-3 py-24 mx-auto">
        <div className="flex flex-col text-center w-full mb-4">
          <h1 className="text-4xl font-bold font-oswald mb-4 text-white">
            Course Categories
          </h1>
        </div>
        <div className="flex flex-wrap text-center">
          <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
            <StyledWrapper>
              <div className="outer">
                <div className="dot" />
                <div className="card">
                  <div className="ray" />
                  <div className="text font-oswald mb-3">General Courses</div>
                  <button className="cursor-pointer rounded-md px-8 py-2 text-sm font-semibold text-white hover:bg-gray-100 hover:text-[#008080] focus:outline-none focus:ring-gray-400 focus-visible:ring-2 dark:text-white dark:hover:bg-gray-900 dark:focus:ring-gray-700 transition duration-300">View more</button>
                  <div className="line topl" />
                  <div className="line leftl" />
                  <div className="line bottoml" />
                  <div className="line rightl" />
                </div>
              </div>
            </StyledWrapper>
          </div>
          <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
          <StyledWrapper>
              <div className="outer">
                <div className="dot" />
                <div className="card">
                  <div className="ray" />
                  <div className="text font-oswald mb-3">Frontline Sales Team</div>
                  <button className="cursor-pointer rounded-md px-8 py-2 text-sm font-semibold text-white transition duration-500 hover:bg-gray-100 hover:text-[#008080] focus:outline-none focus:ring-gray-400 focus-visible:ring-2 dark:text-white dark:hover:bg-gray-900 dark:focus:ring-gray-700">
                    <a href="/frontline-sales-team">
                      View more
                    </a>
                    
                  </button>
                  <div className="line topl" />
                  <div className="line leftl" />
                  <div className="line bottoml" />
                  <div className="line rightl" />
                </div>
              </div>
            </StyledWrapper>
          </div>
          <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
          <StyledWrapper>
              <div className="outer">
                <div className="dot" />
                <div className="card">
                  <div className="ray" />
                  <div className="text mb-3 font-oswald">Middle Management</div>
                  <button className="cursor-pointer rounded-md px-8 py-2 text-sm font-semibold text-white transition duration-500 hover:bg-gray-100 hover:text-[#008080] focus:outline-none focus:ring-gray-400 focus-visible:ring-2 dark:text-white dark:hover:bg-gray-900 dark:focus:ring-gray-700">
                    <a href="/field-management">
                      View more
                    </a>
                  </button>
                  <div className="line topl" />
                  <div className="line leftl" />
                  <div className="line bottoml" />
                  <div className="line rightl" />
                </div>
              </div>
            </StyledWrapper>
          </div>
          <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
          <StyledWrapper>
              <div className="outer">
                <div className="dot" />
                <div className="card">
                  <div className="ray" />
                  <div className="text mb-2 font-oswald">Senior Management</div>
                  <button className="cursor-pointer rounded-md px-8 py-2 text-sm font-semibold text-white transition duration-500 hover:bg-gray-100 hover:text-[#008080] focus:outline-none focus:ring-gray-400 focus-visible:ring-2 dark:text-white dark:hover:bg-gray-900 dark:focus:ring-gray-700">
                    <a href="/senior-management">
                      View more
                    </a>
                    
                  </button>
                  <div className="line topl" />
                  <div className="line leftl" />
                  <div className="line bottoml" />
                  <div className="line rightl" />
                </div>
              </div>
            </StyledWrapper>
          </div>
        </div>
      </div>
    </section>
  );
};


const StyledWrapper = styled.div`
  .outer {
    width: 300px;
    height: 250px;
    border-radius: 10px;
    padding: 1px;
    background: radial-gradient(circle 230px at 0% 0%, #ffffff, #008080);
    position: relative;
  }

  .dot {
    width: 5px;
    aspect-ratio: 1;
    position: absolute;
    background-color: #fff;
    box-shadow: 0 0 10px #ffffff;
    border-radius: 100px;
    z-index: 2;
    right: 10%;
    top: 10%;
    animation: moveDot 6s linear infinite;
  }

  @keyframes moveDot {
    0%,
    100% {
      top: 10%;
      right: 10%;
    }
    25% {
      top: 10%;
      right: calc(100% - 35px);
    }
    50% {
      top: calc(100% - 30px);
      right: calc(100% - 35px);
    }
    75% {
      top: calc(100% - 30px);
      right: 10%;
    }
  }

  .card {
    z-index: 1;
    width: 100%;
    height: 100%;
    border-radius: 9px;
    border: solid 1px #202222;
    background-size: 20px 20px;
    background: radial-gradient(circle 280px at 0% 0%, #008080, #094f4f);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    flex-direction: column;
    color: #fff;
  }
  .ray {
    width: 220px;
    height: 45px;
    border-radius: 100px;
    position: absolute;
    background-color: #e5f2f2;
    opacity: 0.4;
    box-shadow: 0 0 50px #fff;
    filter: blur(10px);
    transform-origin: 10%;
    top: 0%;
    left: 0;
    transform: rotate(40deg);
  }

  .card .text {
    font-weight: bolder;
    font-size: 1.6rem;
    line-heights: 0.5rem;
    background: linear-gradient(45deg, #e5f2f2 4%, #fff, #008080);
    background-clip: text;
    color: transparent;
  }

  .line {
    width: 100%;
    height: 1px;
    position: absolute;
    background-color: #2c2c2c;
  }
  .topl {
    top: 10%;
    background: linear-gradient(90deg, #008080 30%, #e5f2f2 70%);
  }
  .bottoml {
    bottom: 10%;
    background: linear-gradient(180deg, #e5f2f2 30%, #008080 70%);
  }
  .leftl {
    left: 10%;
    width: 1px;
    height: 100%;
    background: linear-gradient(180deg, #e5f2f2 30%, #008080 70%);
  }
  .rightl {
    right: 10%;
    width: 1px;
    height: 100%;
    background: linear-gradient(180deg, #e5f2f2 30%, #008080 70%);
  }
`;

export default StatsSection;
