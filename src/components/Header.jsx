import React, { useState } from "react";
import Body from "./Body";
import Footer from "./Footer";
import Bodyicon from "../assets/bodyicon.svg";

const Header = () => {
  const [isMaximized, setIsMaximized] = useState(false);

  const handleIconClick = () => {
    setIsMaximized((prev) => !prev);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 relative">
      <header className="sticky top-0 bg-gray-50 relative px-4 py-4 z-10">
        <img
          src={Bodyicon}
          alt="Body Icon"
          onClick={handleIconClick}
          className={`absolute top-4 right-4 cursor-pointer transition-all duration-300 
            ${isMaximized ? "w-32 h-32" : "w-10 h-10"}`}
        />
        <h1 className="text-3xl font-bold text-center">
          Candidate Eligibility Criteria
        </h1>
        <p className="mt-2 text-center text-gray-600">
          Specify the minimum education relevant specialization, certifications,
          and experience required for this role.
        </p>
      </header>

      {isMaximized && (
        <div className="fixed w-full inset-0 z-40 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white w-full h-full overflow-y-auto rounded-xl p-6 shadow-lg relative">
            <button
              onClick={handleIconClick}
              className="absolute top-2 right-4 text-xl font-bold text-gray-500 hover:text-gray-700"
            >
              <img src={Bodyicon} alt="" />
            </button>
            <Body />
          </div>
        </div>
      )}

      {!isMaximized && (
        <main className="overflow-y-auto flex-grow px-4">
          <Body />
        </main>
      )}

      <footer className="shrink-0 sticky bottom-0 bg-gray-50 z-10 py-2 border-t px-4">
        <Footer />
      </footer>
    </div>
  );
};

export default Header;
