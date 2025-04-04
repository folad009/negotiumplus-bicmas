import React from "react";

const FrontLineSaleTeam = () => {
  return (
    <section className="text-gray-600 body-font bg-[#008080]/10">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-col text-center w-full">
          <h1 className="sm:text-3xl text-2xl font-medium title-font mb-10 text-gray-900">
            Front Line Sales Team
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
            <h2 className="text-lg sm:text-xl text-gray-900 font-medium title-font mb-2">
              Role
            </h2>
              <ul className="leading-relaxed text-base mb-4">
                <li>1. Field Sales Representatives</li>
                <li>2. Sales Executives</li>
                <li>3. Key Account Manager (KAM)</li>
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
            <h2 className="text-lg sm:text-xl text-gray-900 font-medium title-font mb-2">
              Courses
            </h2>
              <ul className="leading-relaxed text-base mb-4">
                <li>1. FMCG Sales Fundamentals</li>
                <li>2. Product Knowledge and Brand Awareness</li>
                <li>3. Sales Reporting and Analytics</li>
                <li>4. Trade Marketing and Merchandising</li>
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
            <h2 className="text-lg sm:text-xl text-gray-900 font-medium title-font mb-2">
              Capability Level
            </h2>
            <p className="leading-relaxed text-base mb-4">
              Baseline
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
          <div className="xl:w-1/4 lg:w-1/2 md:w-full px-8 py-6 border-l-2 border-gray-200 border-opacity-60">
            <h2 className="text-lg sm:text-xl text-gray-900 font-medium title-font mb-2">
              Core Skills
            </h2>
              <p className="leading-relaxed text-base mb-4">
              Baseline commercial acumen, Customer management, In market execution, 
              Objection handling skills, Selling skills, Product knowledge, 
              Effective product placement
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
        <button className="flex mx-auto mt-16 text-white bg-[#008080] border-0 py-2 px-8 focus:outline-none hover:bg-[#008080]/90 rounded text-lg">
          View Courses
        </button>
      </div>
    </section>
  );
};

export default FrontLineSaleTeam;
