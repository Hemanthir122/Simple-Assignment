import React from "react";
import jobIcon from "../assets/jobicon.svg";
import Backicon from "../assets/Backicon.svg";
import primaryImage from "../assets/primary.svg";
import Appicon from "../assets/Appicon.svg";
import JobDescription from "../assets/JobDescription.svg";
import Candidateicon from "../assets/Candidateicon.svg";
import componsatationicon from "../assets/componsatation.svg";
import Assignicon from "../assets/Assignicon.svg";
import screenquestion from "../assets/screenquestion.svg";
import bottom from "../assets/bottom.svg";

const Form1 = () => {
  return (
    <div className="flex  h-screen p-1 bg-gray-100 w-1/4  border-r-2 border-orange-500 ">
      <div className="flex-1">
        <div className="flex flex-row pb-4">
          <img src={Backicon} alt="" className="pr-4 pl-1 " />
          <h1 className="text-lg font-semibold pr-24">Back</h1>
          <img src={jobIcon} alt="job icon" className="ml-20" />
          <h1 className="text-2xl font-semibold ml-2 ">Add Job</h1>
        </div>

        <div>
          <div className="flex flex-row items-center p-4 bg-white rounded-2xl border border-gray-100 mb-3">
            <img src={primaryImage} alt="" className="w-8 h-8" />
            <div className="pl-3 flex-1">
              <span className="font-semibold text-gray-800 text-sm block">
                Primary Job Details
              </span>
              <span className="block text-xs text-gray-500 mt-1">
                select account, give a unique job title, and mention the job
                type and no. of vacancies
              </span>
            </div>
            <input type="radio" className="ml-4 accent-orange-500 w-5 h-5" />
          </div>
          <div className="flex flex-row items-center p-4 bg-white rounded-2xl border border-gray-100 mb-3">
            <img src={Appicon} alt="" className="w-8 h-8" />
            <div className="pl-3 flex-1">
              <span className="font-semibold text-gray-800 text-sm block">
                Application Mode
              </span>
              <span className="block text-xs text-gray-500 mt-1">
                Choose the Application Mode
              </span>
            </div>
            <input type="radio" className="ml-4 accent-[#FF9100] w-5 h-5" />
          </div>
          <div className="flex flex-row items-center p-4 bg-white rounded-2xl border border-gray-100 mb-3">
            <img src={JobDescription} alt="" className="w-8 h-8" />
            <div className="pl-3 flex-1">
              <span className="font-semibold text-gray-800 text-sm block">
                Job Description
              </span>
              <span className="block text-xs text-gray-500 mt-1">
                Give a complete Job Description. you can also select a
                predefined template
              </span>
            </div>
            <input type="radio" className="ml-4 accent-[#FF9100] w-5 h-5" />
          </div>
          <div className="flex flex-row items-center p-4 bg-orange-100 rounded-2xl border-2 border-[#FF9100] mb-3">
            <img src={Candidateicon} alt="" className="w-8 h-8" />
            <div className="pl-3 flex-1">
              <span className="font-semibold text-orange-500 text-sm block">
                Candidate Eligibility Criteria
              </span>
              <span className="block text-xs text-gray-500 mt-1">
                Enter the Experience range, notice period, and required skills.
                Specify if the role is open to freshers to attract the right
                candidate
              </span>
            </div>
            <input
              type="radio"
              checked
              className="ml-4 accent-orange-500 w-5 h-5 "
            />
          </div>
          <div className="flex flex-row items-center p-4 bg-white rounded-2xl border border-gray-100 mb-3">
            <img src={componsatationicon} alt="" className="w-8 h-8" />
            <div className="pl-3 flex-1">
              <span className="font-semibold text-gray-800 text-sm block">
                Compensation & Work Details
              </span>
              <span className="block text-xs text-gray-500 mt-1">
                Mention salary or stipend details, pay frequency, and working
                days to set clear compensation expectations for candidates
              </span>
            </div>
            <input type="radio" className="ml-4 accent-orange-500 w-5 h-5" />
          </div>
          <div className="flex flex-row items-center p-4 bg-white rounded-2xl border border-gray-100 mb-3">
            <img src={Assignicon} alt="" className="w-8 h-8" />
            <div className="pl-3 flex-1">
              <span className="font-semibold text-gray-800 text-sm block">
                Assignee
              </span>
              <span className="block text-xs text-gray-500 mt-1">
                Assign the job to the recruiters
              </span>
            </div>
            <input type="radio" className="ml-4 accent-orange-500 w-5 h-5" />
          </div>
          <div className="flex flex-row items-center p-4 bg-white rounded-2xl border border-gray-100 mb-3">
            <img src={screenquestion} alt="" className="w-8 h-4" />
            <div className="pl-3 flex-1">
              <div className="flex items-center">
                <span className="font-semibold text-gray-800 text-sm">
                  Screening Questions
                </span>
                <span className="ml-2 px-2 py-0.5 text-xs rounded bg-orange-100 text-orange-500 font-semibold">
                  Optional
                </span>
              </div>
              <span className="block text-xs text-gray-500 mt-1">
                Add screening questions
              </span>
            </div>
            <input type="radio" className="ml-4 accent-orange-500 w-5 h-5" />
          </div>
          <div className="flex flex-row items-center p-4 bg-white rounded-2xl border border-gray-100">
            <img src={bottom} alt="" className="w-8 h-4" />
            <div className="pl-3 flex-1">
              <span className="font-semibold text-gray-800 text-sm block">
                Interview Rounds & pannel Section
              </span>
              <span className="block text-xs text-gray-500 mt-1">
                Add Interview rounds to the job with specifications related to
                duration , assignments , pannel
              </span>
            </div>
            <input type="radio" className="ml-4 accent-orange-500 w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Form1;
