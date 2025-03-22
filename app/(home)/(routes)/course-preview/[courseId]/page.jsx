"use client";
import { getCourseById } from "@/app/_services";
import { useEffect, useState, use } from "react";
import DisplayBanner from "../_components/DisplayBanner";
import CourseDetails from "../_components/CourseDetails";
import StartCourseSection from "../_components/StartCourseSection";
import { useUser } from "@clerk/nextjs";

const CoursePreview = ({ params }) => {
  
  const resolvedParams = use(params);
  const courseId = resolvedParams.courseId;

  const [courseDetail, setCourseDetails] = useState([]);
  const [userCourse, setUserCourse] = useState([]);

  const {user, isLoaded} = useUser()

  useEffect(() => {
    if (courseId && isLoaded && user?.primaryEmailAddress?.emailAddress) {
      getCourse(courseId);
    }
  }, [courseId, isLoaded, user]);

  const getCourse = (id) => {
    if (!user?.primaryEmailAddress.emailAddress) return;
    getCourseById(id, user?.primaryEmailAddress?.emailAddress).then((resp) => {
      // console.log(resp);
      setCourseDetails(resp.courseList);
      setUserCourse(resp?.userEnrollCourses[0]);
    });
  };

  return (
    courseDetail?.courseName && (
      <div>
        <div className="grid grid-cols-1 md:grid-cols-3">
          <div className="col-span-2">
            <DisplayBanner
              courseBannerUrl={courseDetail?.banner?.url}
              courseBannerAlt={courseDetail.courseName}
            />
            <CourseDetails courseDetail={courseDetail} />
          </div>
          <div className="p-5">
            <StartCourseSection courseDetail={courseDetail} userCourse={userCourse} />
          </div>
        </div>
      </div>
    )
  );
};

export default CoursePreview;
