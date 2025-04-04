import React from "react";

const FieldManagement = () => {
  return (
    <section className="text-gray-600 body-font bg-[#008080]/10">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-col text-center w-full">
          <h1 className="sm:text-3xl text-2xl font-medium title-font mb-10 text-gray-900">
            Field Management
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
              <li>1. Area Sales Manager (ASM)</li>
              <li>2. District Sales Manager (DSM)</li>
              <li>3. Sales Supervisors</li>
              <li>4. Team Leaders</li>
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
              <li>1. Territory Management</li>
              <li>2. Introduction to Leadership and People Management</li>
              <li>3. Customer Relationship Management</li>
              <li>4. Introduction to Sales Strategy and Planning</li>
              <li>5. Trade Marketing and Execution</li>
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
            <p className="leading-relaxed text-base mb-4">Emerging</p>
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
                Customer Management, Sales planning and goal setting, Commercial acumen,
                Customer management, In market execution, 
                Promotional strategy execution, Leadership skills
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

export default FieldManagement;
