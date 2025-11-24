import React from "react";

const DefaultFooter = () => {
  return (
    <footer className="text-gray-600 body-font">
      <div className="bg-gray-100">
        <div className="container px-5 py-6 mx-auto flex items-center sm:flex-row flex-col">
          <p className="text-sm text-[#1d1d1b] sm:ml-6 sm:mt-0 mt-4 font-oswald">
            © 2025 NegotiumPlus Learning Academy — All Right Reserved
          </p>

          <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start text-sm text-[#1d1d1b] font-oswald">
            Powered by BICMAS Institute
          </span>
        </div>
      </div>
    </footer>
  );
};

export default DefaultFooter;
