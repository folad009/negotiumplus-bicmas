import { Book } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const CourseList = ({courses}) => {
  return (
    <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
        {courses.map((course, index) => (
            <Link key={index} href={"/course-preview/"+course.id}>
                <div  className='border rounded-lg p-2 cursor-pointer hover:shadow-lg hover:border-[#9dcad2] transition duration-300 ease-in-out'>
                    <Image src={course.banner.url} alt={course.courseName} width={1000} height={500} className='rounded-lg' />
                    <div className='mt-2'>
                        <h2 className='text-[18px] md:text-[16px] font-bold'>{course.courseName}</h2>
                    </div>
                    <div className='flex items-center gap-2 mt-2'>
                        <Book className='h-6 w-6 text-white rounded-full bg-[#008080] p-1' />
                        <h2 className='text-[12px] font-medium text-gray-500'>{course.totalChapters} Chapters</h2>
                    </div>
                    
                </div>
            </Link>
        ))}
    </div>
  )
}

export default CourseList