import React from "react";
import { Book } from "lucide-react";

const CourseDetails = ({ courseDetail }) => {
  return (
    <div className="mt-5 p-5 rounded-lg border">
      <h2 className="text-[20px] font-bold">Course Overview</h2>
      <div className="flex items-center gap-2 mt-2">
        <Book className="h-6 w-6 text-white rounded-full bg-[#008080] p-1" />
        <h2 className="text-[13px] font-bold text-[#008080]">
          {courseDetail?.totalChapters} Modules
        </h2>
      </div>
      <p className="mt-3 text-gray-900 leading-7">
        {courseDetail.courseDescription}
      </p>
      <div className="mt-3">
        <h3 className="text-md font-bold mb-3">Learning Objectives:</h3>
        <ul className="list-disc pl-5 text-[16px] leading-normal text-gray-900">
          {courseDetail.learningObjectives?.split("\n\n").map((item, index) => (
            <li key={index}>{item.replace("- ", "")}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CourseDetails;
