import { CompletedChapterContext } from "@/app/_context/CompletedChapterContext";
import { CheckCircle2, XCircle } from "lucide-react";
import React, { useContext } from "react";
import { markCompletedChapter } from "@/app/_services";

const IframePlayer = ({ userCourse, activeChapter }) => {
  //console.log("Active Chapter:", activeChapter); // Debugging
   const { completedChapter, setCompletedChapter } = useContext(
    CompletedChapterContext
  );

  const isChapterCompleted = (chapterId) => {
    return completedChapter.find((item) => item.chapterId == chapterId);
  };

  /**
   * The function `markChapterCompleted` is used to mark a chapter as completed in a user's course,
   * updating the completedChapter state and making a server call to mark the chapter as completed.
   */
  const  markChapterCompleted = async () => {
    if(!completedChapter?.length) {
      setCompletedChapter([])
    }
    completedChapter ?  setCompletedChapter(
      [...completedChapter, {
        chapterId: activeChapter?.chapterNumber+""
      }]
    ) : setCompletedChapter([
      {
        chapterId: activeChapter?.chapterNumber+""
      }
    ])

    console.log(completedChapter)
    console.log("🚀 Debugging userCourse:", userCourse);
    console.log("🚀 Debugging activeChapter:", activeChapter);
    console.log("🚀 userCourse?.Id:", userCourse[0]?.id);



    await markCompletedChapter(userCourse[0]?.id, activeChapter?.chapterNumber).then(resp => {
      console.log(resp)
    }); // Call to server to mark chapter as completed

  }

  if (!activeChapter?.iframeUrl) {
    return <p>Loading video...</p>; // Fallback UI
  }

  return (
    <div className="p-5 bg-[#e5f2f2]">
      <iframe
        width="950"
        height="500"
        src={activeChapter.iframeUrl}
        allowFullScreen
      ></iframe>
      <div className="p-5 border rounded-lg mt-5 flex justify-between items-center">
        <h2 className="text-[20px] font-medium">{activeChapter.name}</h2>
        {!isChapterCompleted(activeChapter.chapterNumber) ? 
          <button 
            className="bg-[#008080] text-white p-2 px-5 rounded-lg flex gap-2 hover:bg-[#e5f2f2] hover:text-[#008080]"
            onClick={() => markChapterCompleted()}
          >
          <CheckCircle2 /> <h2>Mark Completed</h2>
        </button> : null } 
        {/*<button className="text-[#008080] border border-[#008080] p-2 px-5 rounded-lg flex gap-2 hover:bg-[#e5f2f2] transition-all delay-75">
           <XCircle /> <h2>Mark Incompleted</h2>
        </button>*/}
      </div>
    </div>
  );
};

export default IframePlayer;
