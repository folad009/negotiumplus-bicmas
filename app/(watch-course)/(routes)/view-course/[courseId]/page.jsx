"use client";
import React, { use, useEffect, useState } from "react";
import ChapterNav from "./_components/ChapterNav";
import ViewIframe from "./_components/IframePlayer";
import { useUser } from "@clerk/nextjs";
import { getCourseById } from "@/app/_services";
import { CompletedChapterContext } from "@/app/_context/CompletedChapterContext";

const ViewCourse = ({ params }) => {
  const resolvedParams = use(params);
  const courseId = resolvedParams.courseId;

  const { user, isLoaded } = useUser();
  const [course, setCourse] = useState([]);
  const [userCourse, setUserCourse] = useState();
  const [activeChapter, setActiveChapter] = useState();
  const [completedChapter, setCompletedChapter] = useState();

  useEffect(() => {
    if (courseId && isLoaded && user?.primaryEmailAddress?.emailAddress) {
      getCourse(courseId);
    }
  }, [courseId, isLoaded, user]);

  const getCourse = (id) => {
    if (!user?.primaryEmailAddress.emailAddress) return;
    getCourseById(id, user?.primaryEmailAddress?.emailAddress).then((resp) => {
      
      console.log("User enrolled courses:", resp?.userEnrollCourses);
      console.log("Completed chapter from response:", resp?.userEnrollCourses?.[0]?.completedChapter);

      setCourse(resp.courseList);
      setUserCourse(resp.userEnrollCourses);
      setCompletedChapter(resp?.userEnrollCourses[0]?.completedChapter)
    });
  };

  return (
    <div className="flex">
      <CompletedChapterContext.Provider value={{completedChapter, setCompletedChapter}}>
        <div className="w-72 border shadow-sm h-screen z-50">
          {course?.chapter ? (
            <ChapterNav
              course={course}
              userCourse={userCourse}
              setActiveChapter={(chapter) => setActiveChapter(chapter)}
            />
          ) : (
            <p>Loading chapters...</p>
          )}
        </div>
        <div>
          <ViewIframe userCourse={userCourse} activeChapter={activeChapter} />
        </div>
      </CompletedChapterContext.Provider>
    </div>
  );
};

export default ViewCourse;
