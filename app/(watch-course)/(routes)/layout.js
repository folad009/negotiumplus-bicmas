import React from 'react'
import WatchCourseHeader from './view-course/[courseId]/_components/WatchCourseHeader'

const WatchCourseLayout = ({children}) => {
  return (
    <div>
      <WatchCourseHeader />
      {children}
    </div>
  )
}

export default WatchCourseLayout