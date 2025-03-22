import CategoryItem from '@/app/(home)/_components/CategoryItem'
import Link from 'next/link'
import React from 'react'

const CourseList = ({courses}) => {
  return (
    <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
        {courses.map((course, index) => (
            <Link key={index}  href={"/course-preview/"+course.id}>
                <CategoryItem course={course} />
            </Link>
        ))}
    </div>
  )
}

export default CourseList