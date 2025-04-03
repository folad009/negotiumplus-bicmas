"use client";

import { GetUserCourseList } from "@/app/_services";
import { useUser } from "@clerk/nextjs";
import React, { useEffect, useState } from "react";
import CategoryItem from "../../_components/CategoryItem";

const Dashboard = () => {
  const { user } = useUser();
  const [userCourseList, setUserCourseList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchEnrolledCourses();
    }
  }, [user]);

  // Fetch enrolled courses and their details
  const fetchEnrolledCourses = async () => {
    try {
      setLoading(true);
      const email = user?.primaryEmailAddress?.emailAddress;

      // Fetch the list of courses the user is enrolled in
      const response = await GetUserCourseList(email);
      console.log("API Response:", response);

      const enrolledCourses = response?.userEnrollCourses || [];
      console.log("Enrolled Courses:", enrolledCourses);

      // Flatten the courseList arrays from all userEnrollCourses
      const courses = enrolledCourses.flatMap((enrollment) => enrollment.courseList || []);
      console.log("Flattened Courses:", courses);

      setUserCourseList(courses);
    } catch (error) {
      console.error("❌ Error fetching enrolled courses:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-[20px] font-medium">My Active Courses:</h2>

      {loading ? (
        <div className="flex justify-center items-center h-[50vh]">
          <h2>Loading your courses...</h2>
        </div>
      ) : userCourseList.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {userCourseList.map((course, index) => (
            <div key={index}>
              <CategoryItem course={course} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center h-[50vh]">
          <h2>You don't have any ACTIVE COURSE.</h2>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
