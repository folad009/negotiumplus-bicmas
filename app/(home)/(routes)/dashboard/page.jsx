"use client"

import { GetUserCourseList } from '@/app/_services'
import { useUser } from '@clerk/nextjs'
import React, { useEffect, useState } from 'react'
import CategoryItem from '../../_components/CategoryItem'

const Dashboard = () => {
    const {user} = useUser();
    const [userCourseList, setUserCourseList] = useState([]);

    useEffect(() => {
        if (user) {
            getUserCourse()
        }
    }, [user])

    const getUserCourse = async () => {
        try {
            const resp = await GetUserCourseList(user?.primaryEmailAddress?.emailAddress)
            console.log(resp?.userEnrollCourses)
            if (resp) {
                setUserCourseList(resp?.userEnrollCourses)
            }
            
        } catch (error) {
            console.log(" Error fetching user courses", error)
        }
    }
  return (
    <div>
        { !userCourseList ? 
        <>  
            <h2 className='text-[20px] font-medium'>My Active Courses: </h2>
            <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
                {userCourseList && userCourseList.map((course, index) => (
                    <div key={index}>
                        <CategoryItem course={course?.courseList} />
                    </div>
                ))}
            </div>
        </>
        : <div className='flex justify-center items-center h-[50vh]'>
            <h2>You don't have any ACTIVE COURSE.</h2>
        </div>}
        
    </div>
  )
}

export default Dashboard