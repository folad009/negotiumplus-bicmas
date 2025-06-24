import { PublishCourse, StartCourse } from "@/app/_services";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import React, { useCallback } from "react";

const StartCourseSection = ({
  courseDetail,
  userCourse,
  fetchUserEnrolledCourses,
}) => {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  const now = new Date();
  const expiration = userCourse?.expirationDate ? new Date(userCourse.expirationDate) : null;

  const formattedExpiration = expiration ? expiration.toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }) : null;


  const isExpired = expiration && now > expiration;

  const handleStartOrRedirect = () => {
    if (userCourse?.courseId) {
      router.push(`/view-course/${courseDetail.id}`);
    } else {
      startCourse();
    }
  };



  const startCourse = useCallback(async () => {
    if (!isLoaded || !user?.primaryEmailAddress?.emailAddress) {
      console.error("🚨 User is not authenticated!");
      return;
    }

    if (!courseDetail?.id) {
      console.error("🚨 Course ID is missing!");
      return;
    }

    try {
      console.log(
        "📢 Starting course for:",
        user.primaryEmailAddress.emailAddress
      );

      const enrollResponse = await StartCourse(
        courseDetail.id,
        user.primaryEmailAddress.emailAddress
      );
      const enrollId = enrollResponse?.createUserEnrollCourse?.id;

      if (!enrollId) {
        console.error("❌ Failed to retrieve course enrollment ID.");
        return;
      }

      console.log(
        "✅ Successfully enrolled! Publishing course with ID:",
        enrollId
      );

      const publishResp = await PublishCourse(enrollId);

      if (!publishResp?.publishUserEnrollCourse?.id) {
        console.error("❌ Course publishing failed.");
        return;
      }

      console.log("✅ Course Published! Redirecting...");

      await fetchUserEnrolledCourses?.();

      router.push(`/view-course/${courseDetail.id}`);
    } catch (error) {
      console.error("⚠️ Error in startCourse function:", error);
    }
  }, [isLoaded, user, courseDetail, fetchUserEnrolledCourses, router]);

  if (!courseDetail) return null;

  return (
    <div>
      <div className="border rounded-lg p-4">
        <h3 className="text-md font-semibold mb-3">Key Takeaways:</h3>
        <ul className="list-disc pl-5 text-[13px] leading-normal text-gray-900">
          {courseDetail.keyTakeaways?.split("\n\n").map((item, index) => (
            <li key={index}>{item.replace("- ", "")}</li>
          ))}
        </ul>
      </div>

      <div className="mt-5 border rounded-lg p-2 text-center">
        <h2 className="font-bold">{courseDetail.courseName}</h2>
        <button
          className="p-2 w-full bg-[#008080] text-white rounded-lg text-[14px] mt-2"
          onClick={handleStartOrRedirect}
          disabled={isExpired}
        >
          {isExpired
            ? "Course Expired"
            : userCourse?.courseId
            ? "Continue Course"
            : "Start Course"}
        </button>

        {/* Coundown Info */}
        {expiration && !isExpired && (
          <p className="text-sm text-gray-500 mt-2 font-bold">
            This course will expire on {formattedExpiration}.
          </p>
        )}

        {isExpired && (
          <p className="text-sm text-red-500 mt-2">
            Your access to this course has expired.
          </p>
        )}
      </div>
    </div>
  );
};

export default StartCourseSection;
