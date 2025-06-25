import { CompletedChapterContext } from "@/app/_context/CompletedChapterContext";
import { CheckCircle2, PauseCircle, PlayCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useContext } from "react";

const ChapterNav = ({ course, useCourse, setActiveChapter }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { completedChapter, setCompletedChapter } = useContext(
    CompletedChapterContext
  );
  const router = useRouter();

  useEffect(() => {
    setActiveChapter(course?.chapter[0]);
  }, []);

  const isChapterCompleted = (chapterId) => {
    if (!completedChapter || !Array.isArray(completedChapter)) {
      console.warn("⚠️ completedChapter is undefined or not an array.");
      return false;
    }
    return completedChapter.find(
      (item) => item.chapterId === chapterId.toString()
    );
  };

  return (
    <div className="min-h-screen">
      <div className="border-b p-5 flex justify-between items-center">
        <button
          onClick={() => router.back()}
          className="text-[16px] text-[#008080] hover:underline"
        >
          Back
        </button>
        <h2 className="font-medium text-[20px] text-center">
          {course.courseName}
        </h2>
      </div>
      <div>
        {course.chapter.map((chapter, index) => (
          <div
            key={index}
            onClick={() => {
              setActiveIndex(index);
              setActiveChapter(chapter);
            }}
            className={`
  flex gap-2 p-2 text-black px-5 text-[16px] cursor-pointer 
  hover:bg-[#008080] hover:text-white
  ${activeIndex === index ? "bg-[#e5f2f2] text-[#008080]" : ""}
  ${
    isChapterCompleted(chapter.chapterNumber) && activeIndex !== index
      ? "bg-[#008080] text-white"
      : ""
  }
`}
          >
            {activeIndex === index ? (
              <PauseCircle className="text-[#008080]" />
            ) : isChapterCompleted(chapter.chapterNumber) ? (
              <CheckCircle2 className="text-white" />
            ) : (
              <PlayCircle className="text-white" />
            )}

            <h2>{chapter.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChapterNav;
