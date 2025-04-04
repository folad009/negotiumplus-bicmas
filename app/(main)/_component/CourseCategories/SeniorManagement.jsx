import React from "react";

const SeniorManagement = () => {
  return (
    <section className="text-gray-600 body-font bg-[#008080]/10">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-col text-center w-full">
          <h1 className="sm:text-4xl text-3xl font-bold mb-10 text-[#008080] font-oswald">
            Senior Management
          </h1>
          {/*<p className="lg:w-2/3 mx-auto leading-relaxed text-base">
            Whatever cardigan tote bag tumblr hexagon brooklyn asymmetrical
            gentrify, subway tile poke farm-to-table. Franzen you probably
            haven't heard of them man bun deep jianbing selfies heirloom prism
            food truck ugh squid celiac humblebrag.
          </p>*/}
        </div>
        <div className="flex flex-wrap">
          <div className="xl:w-1/4 lg:w-1/2 md:w-full px-8 py-6 border-l-2 border-gray-200 border-opacity-60">
            <h2 className="text-lg sm:text-xl text-gray-900 font-medium font-oswald mb-2">
              Role
            </h2>
            <ul className="leading-relaxed mb-4 list-disc list-inside space-y-1">
              <li className="text-[15px]">National Sales Manager (NSM)</li>
              <li className="text-[15px]">Head of Sales</li>
              <li className="text-[15px]">Regional Sales Manager (RSM)</li>
            </ul>
            {/*<a className="text-green-500 inline-flex items-center">
              Learn More
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-4 h-4 ml-2"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M12 5l7 7-7 7"></path>
              </svg>
            </a>*/}
          </div>
          <div className="xl:w-1/4 lg:w-1/2 md:w-full px-8 py-6 border-l-2 border-gray-200 border-opacity-60">
            <h2 className="text-lg sm:text-xl text-gray-900 font-medium font-oswald mb-2">
              Courses
            </h2>
            <ul className="leading-relaxed mb-4 list-disc list-inside space-y-1">
              <li className="text-[15px]">Distribution Management</li>
              <li className="text-[15px]">Sales Strategy and Planning</li>
              <li className="text-[15px]">Leadership and People Management</li>
              <li className="text-[15px]">Sales Performance Management and Analytics</li>
              <li className="text-[15px]">Sales Forecasting and Budget Management</li>
            </ul>
            {/*<a className="text-green-500 inline-flex items-center">
              Learn More
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-4 h-4 ml-2"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M12 5l7 7-7 7"></path>
              </svg>
            </a>*/}
          </div>
          <div className="xl:w-1/4 lg:w-1/2 md:w-full px-8 py-6 border-l-2 border-gray-200 border-opacity-60">
            <h2 className="text-lg sm:text-xl text-gray-900 font-medium font-oswald mb-2">
              Capability Level
            </h2>
            <p className="leading-relaxed text-[20px] mb-4 font-semibold">Developed</p>
            {/*<a className="text-green-500 inline-flex items-center">
              Learn More
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-4 h-4 ml-2"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M12 5l7 7-7 7"></path>
              </svg>
            </a>*/}
          </div>
          <div className="xl:w-1/4 lg:w-1/2 md:w-full px-8 py-6 border-l-2 border-gray-200 border-opacity-60">
            <h2 className="text-lg sm:text-xl text-gray-900 font-medium font-oswald mb-2">
              Core Skills
            </h2>
            <p className="leading-relaxed text-[15px] mb-4">
              Route to Market Management, Customer Management, Sales planning
              and goal setting, Commercial acumen, In-market execution,
              Promotional strategy execution leadership skills, Financial
              literacy.
            </p>
            {/*<a className="text-green-500 inline-flex items-center">
              Learn More
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-4 h-4 ml-2"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M12 5l7 7-7 7"></path>
              </svg>
            </a>*/}
          </div>
        </div>
        <button className="flex mx-auto mt-16 text-white font-oswald bg-[#008080] border-0 py-2 px-8 focus:outline-none hover:bg-[#008080]/90 rounded text-lg">
          View Courses
        </button>
      </div>
    </section>
  );
};

export default SeniorManagement;
