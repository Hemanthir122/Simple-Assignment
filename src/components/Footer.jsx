import React from "react";

const Footer = () => {
  return (
    <div className="position-sticky bottom-0 bg-gray-100 p-4">
      <hr className="border-2  border-orange-300" />
      <div className="flex flex-row justify-between mt-4 mb-2">
        <button className="border border-gray-300 rounded-lg p-2 mt-2">
          Previous
        </button>
        <button className="border border-gray-300 rounded-lg p-2 mt-2 bg-orange-500 text-white">
          Save & Continue
        </button>
      </div>
    </div>
  );
};

export default Footer;
