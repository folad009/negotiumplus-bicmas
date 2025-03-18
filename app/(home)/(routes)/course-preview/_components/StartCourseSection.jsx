import { PublishCourse, StartCourse } from '@/app/_services';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import React from 'react';

const StartCourseSection = ({ courseDetail, userCourse }) => {
    const { user, isLoaded } = useUser(); // Ensure user is loaded

    const router = useRouter();

    const startCourse = async () => {
        if (!isLoaded || !user?.primaryEmailAddress?.emailAddress) {
            console.error("User is not authenticated or still loading!");
            return;
        }

        if (!courseDetail?.id) {
            console.error("Course ID is missing!");
            return;
        }

        try {
            // console.log("Starting course for:", user.primaryEmailAddress.emailAddress);

            const resp = await StartCourse(courseDetail.id, user?.primaryEmailAddress?.emailAddress);
            console.log("Start Course Response =>", resp);

            if (resp?.createUserEnrollCourse?.id) {
                console.log("Publishing course with ID:", resp.createUserEnrollCourse.id);
                const publishResp = await PublishCourse(resp?.createUserEnrollCourse?.id);
                console.log(publishResp);
                if(publishResp) {
                    router.push('/view-course/'+courseDetail.id)
                }
            } else {
                console.error("Failed to retrieve course enrollment ID from response.");
            }
        } catch (error) {
            console.error("Error in startCourse function:", error);
        }
    };

    if (!courseDetail) return null; // Prevent rendering if course data is missing

    return (
        <div>
            <div className='mt-5 border rounded-lg p-4'>
                <div className='mt-3'>
                    <h3 className='text-md font-semibold mb-3'>Key Takeaways:</h3>
                    <ul className='list-disc pl-5 text-[16px] leading-normal text-gray-900'>
                        {courseDetail.keyTakeaways?.split('\n\n').map((item, index) => (
                            <li key={index}>{item.replace('- ', '')}</li>
                        ))}
                    </ul>
                </div>
            </div>

            {userCourse?.courseId ? 
                <div className='mt-5 border rounded-lg p-2 text-center'>
                <h2 className='font-bold'>{courseDetail.courseName}</h2>
                <button 
                    className='p-2 w-full bg-[#008080] text-white rounded-lg text-[14px] mt-2' 
                    onClick={() => router.push('/view-course/'+courseDetail.id)}
                >
                    Continue
                </button>
            </div> : null
            }
            {!userCourse?.courseId ?
                <div className='mt-5 border rounded-lg p-2 text-center'>
                <h2 className='font-bold'>{courseDetail.courseName}</h2>
                <button 
                    className='p-2 w-full bg-[#008080] text-white rounded-lg text-[14px] mt-2' 
                    onClick={startCourse}
                >
                    Start Course
                </button>
            </div> : null}

            
        </div>
    );
};

export default StartCourseSection;
