import React from "react";

const Body = () => {
  return (
    <div className="bg-gray-50 p-4 m-0 ">
      <h4 className="text-xl font-semibold  mt-4">Highest Qualification</h4>
      <input
        type="text"
        className="border border-gray-300 rounded-lg p-2 mt-2 w-full"
        placeholder="Select Highest Qualification"
      />
      <div className="flex flex-row ">
        <h4 className="text-xl font-semibold  mt-4">
          Educational Qualification
        </h4>
        <span className="text-sm text-gray-600 mt-5 ml-80">
          Choose 'Any Qualification' if the job doesn't require a specific
          qualification
        </span>
      </div>
      <input
        type="text"
        className="border border-gray-300 rounded-lg p-2 mt-2 w-full"
        placeholder="Select Highest Qualification"
      />
      <h4 className="text-xl font-semibold  mt-4">
        Is the Above Education qualification mandatory for job aspirants?
      </h4>
      <p className="text-sm text-gray-600 mt-2 ">
        Choosing 'yes' restricts this job to candidates with the qualifications
      </p>
      <input type="radio" className="ml-4  w-5 h-5 mt-2" />
      <span className="ml-2">Yes</span>
      <input type="radio" className="ml-4 accent-[#FF9100] w-5 h-5" />
      <span className="ml-2 ">No</span>
      <h4 className="text-xl font-semibold  mt-4">Specialization</h4>
      <p className="text-sm text-gray-600 mt-2">
        select any Specialization if the job doesn't require a specific one
      </p>
      <input
        type="text"
        className="border border-gray-300 rounded-lg p-2 mt-2 w-full"
        placeholder="Select Specialization"
      />
      <h4 className="text-xl font-semibold  mt-4">
        Is the above specialization is mandatory for job aspirants?
      </h4>
      <input
        type="text"
        className="border border-gray-300 rounded-lg p-2 mt-2 w-full"
        placeholder="Select Highest Qualification"
      />
      <p className="text-sm text-gray-600 mt-2 ">
        Choosing 'yes' restricts this job to candidates with the qualifications
      </p>
      <input type="radio" className="ml-4 accent-[#FF9100] w-5 h-5" />
      <span className="ml-2">Yes</span>
      <input type="radio" className="ml-4 accent-[#FF9100] w-5 h-5 mt-4" />
      <span className="ml-2 ">No</span>
      <div className="flex flex-row mt-4">
        <h4 className="text-xl font-semibold  mt-4">
          Preferred Academic Completion Year
        </h4>
        <span className="text-sm text-gray-600 mt-5 ml-80">
          Choose 'Any Qualification' if the job doesn't require a specific
          qualification
        </span>
      </div>
      <input
        type="date"
        className="border border-gray-300 rounded-lg p-2 mt-2 mb-4 w-full"
      />
      <div className="">
        <h1 className="mt-4 font-semibold">Experience</h1>
        <input
          type="text"
          className="border border-gray-300 rounded-lg p-2 mt-2 mb-4 w-half mr-18"
          placeholder="Minimum Experience"
        />
        <input
          type="text"
          className=" ml-80 border border-gray-300 rounded-lg p-2 mt-2 mb-4 w-half"
          placeholder="Minimum Experience"
        />
      </div>
      <div className="flex">
        <div>
          <h1 className="mt-4 font-semibold">Industry</h1>
          <input
            type="text"
            className="border border-gray-300 rounded-lg p-2 mt-2 mb-4 w-half mr-18"
            placeholder="MSelect Industry"
          />
        </div>
        <div>
          <h1 className="mt-4 ml-80 font-semibold">Spoken Languages</h1>
          <input
            type="text"
            className=" ml-80 border border-gray-300 rounded-lg p-2 mt-2 mb-4 w-half"
            placeholder="Select Language"
          />
        </div>
      </div>
      <div>
        <h1 className="mt-4 font-semibold ">Written Languages</h1>
        <input
          type="text"
          className=" border border-gray-300 rounded-lg p-2 mt-2 mb-4 w-half"
          placeholder="Select Language"
        />
      </div>
      <div>
        <h1 className="mt-4 font-semibold">When u can Start ?</h1>
        <div className="flex flex-row mt-4">
          <input
            type="text"
            className=" border border-gray-300 rounded-lg p-2 mt-2 mb-4 w-half"
            placeholder="Immediate"
          />
          <input
            type="text"
            className="ml-4 border border-gray-300 rounded-lg p-2 mt-2 mb-4 w-half"
            placeholder="within 1 week"
          />
          <input
            type="text"
            className="ml-4 border border-gray-300 rounded-lg p-2 mt-2 mb-4 w-half"
            placeholder="within 15 days"
          />
          <input
            type="text"
            className="ml-4 border border-gray-300 rounded-lg p-2 mt-2 mb-4 w-half"
            placeholder="within 1 month"
          />
        </div>
        <div className="flex flex-row mt-4">
          <input
            type="text"
            className=" border border-gray-300 rounded-lg p-2 mt-2 mb-4 w-half"
            placeholder="within 2 month"
          />
          <input
            type="text"
            className="ml-4 border border-gray-300 rounded-lg p-2 mt-2 mb-4 w-half"
            placeholder="within 3 month"
          />
        </div>
      </div>
    </div>
  );
};

export default Body;
