import { CompletedChapterContext } from "@/app/_context/CompletedChapterContext";
import { CheckCircle2, PauseCircle, PlayCircle } from "lucide-react";
import { useEffect, useState, useContext } from "react";

const ChapterNav = ({ course, useCourse, setActiveChapter }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { completedChapter, setCompletedChapter } = useContext(
    CompletedChapterContext
  );

  useEffect(() => {
    setActiveChapter(course?.chapter[0]);
  }, []);

  const isChapterCompleted = (chapterId) => {
    return completedChapter.find((item) => item.chapterId == chapterId);
  };

  return (
    <div>
      <div className="border-b p-5">
        <h2 className="font-medium text-[20px]">{course.courseName}</h2>
      </div>
      <div>
        {course.chapter.map((chapter, index) => (
          <div
            key={index}
            onClick={() => {
              setActiveIndex(index);
              setActiveChapter(chapter);
            }}
            className={ `flex gap-2 p-2 text-black px-5 text-[16px] cursor-pointer hover:bg-[#008080] hover:text-white ${
              isChapterCompleted(chapter.chapterNumber) && activeIndex != index
                ? "bg-[#008080] text-[#fff]"
                : null
            } ${activeIndex == index ? "bg-[#e5f2f2] text-[#008080]" : null }` }
          >
            {activeIndex == index ? (
              <PauseCircle />
            ) : isChapterCompleted(chapter.chapterNumber) ? (
              <CheckCircle2 />
            ) : (
              <PlayCircle />
            )}

            <h2>{chapter.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChapterNav;
