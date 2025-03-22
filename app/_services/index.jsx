import request, { gql } from "graphql-request";

const MASTER_URL =
  "https://ap-south-1.cdn.hygraph.com/content/" +
  process.env.NEXT_PUBLIC_HYGRAPH_KEY +
  "/master";

export const getCourseList = async () => {
  const query = gql`
    query courseLists {
      courseLists {
        id
        courseName
        banner {
          url
        }
        totalChapters
        tag
      }
    }
  `;

  const result = await request(MASTER_URL, query);
  return result;
};

export const getCourseById = async (id, userEmail) => {
  // console.log("API Response from getCourseById:", getCourseById);
  const query =
    gql`
    query course {
      courseList(where: { id: "` +
    id +
    `" }) {
        chapter (first: 20) {
          ... on Chapter {
            id
            name
            chapterNumber
            iframeUrl
            videoId
          }
        }
        courseName
        id
        courseDescription
        totalChapters
        learningObjectives
        keyTakeaways
        banner {
      url
    }
      }
      userEnrollCourses(where: {courseId: "` +
    id +
    `", userEmail: "` +
    userEmail +
    `"}) {
        courseId
        userEmail
        id
        completedChapter {
          ... on CompletedChapter {
            chapterId
          }
        }
      }
    }
  `;

  const result = await request(MASTER_URL, query);
  return result;
};

export const StartCourse = async (courseId, userEmail) => {
  const mutationQuery =
    gql`
  mutation StartCourse {
createUserEnrollCourse(data: {courseId: "` +
    courseId +
    `", userEmail: "` +
    userEmail +
    `"}) {
  id
}
}
`;
  const result = await request(MASTER_URL, mutationQuery);
  return result;
};

export const PublishCourse = async (id) => {
  const mutationQuery = gql `
    mutation StartCourse {
  publishUserEnrollCourse(where: {id: "`+id+`"}) {
    id
  }
}
  `
  const result = await request(MASTER_URL, mutationQuery);
  return result;
}

export const markCompletedChapter = async (recordId, chapterNumber) => {
  const mutationQuery = gql`
  mutation MarkChapterComplete {
  updateUserEnrollCourse(
    where: {id: "`+recordId+`"}
    data: {completedChapter: {create: {CompletedChapter: {data: {chapterId: "`+chapterNumber+`"}}}}}
  ) {
    id
  }
  publishManyUserEnrollCoursesConnection(to: PUBLISHED) {
    edges {
      node {
        id
      }
    }
  }
}
  `
  const result = await request(MASTER_URL, mutationQuery);
  return result;
}

export const GetUserCourseList = async (userEmail) => {
  const query =  gql `
  query UserCourseList {
  userEnrollCourses(where: {userEmail: "`+userEmail+`"}) {
    courseList {
      courseName
      id
      keyTakeaways
      learningObjectives
      totalChapters
      tag
      banner {
        url
      }
      courseDescription
    }
  }
}
  `;

  const result = await request(MASTER_URL, query);
  return result;
};
