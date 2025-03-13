import React from 'react'
import { Book } from 'lucide-react'


const CourseDetails = ({courseDetail}) => {
  return (
    <div className='mt-5 p-5 rounded-lg border'>
        <h2 className='text-[20px] font-medium'>{courseDetail.courseName}</h2>
        <div className='flex items-center gap-2 mt-2'>
                        <Book className='h-6 w-6 text-white rounded-full bg-[#008080] p-1' />
                        <h2 className='text-[12px] font-medium text-gray-500'>{courseDetail?.totalChapters} Chapters</h2>
                    </div>
                    <p className='line-clamp-4 mt-3 text-gray-500'>{courseDetail.courseDescription}</p>
    </div>
  )
}

export default CourseDetails