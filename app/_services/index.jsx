import { gql, GraphQLClient, request } from 'graphql-request';

const MASTER_URL =`https://api-ap-south-1.hygraph.com/v2/${process.env.NEXT_PUBLIC_HYGRAPH_KEY}/master`;

// Unauthenticated client (for safe public queries)
// const queryClient = new GraphQLClient(MASTER_URL);

// Authenticated client (for mutations or sensitive data)
const mutationClient = new GraphQLClient(MASTER_URL, {
  headers: {
    Authorization: `Bearer ${process.env.HYGRAPH_MUTATION_TOKEN}`,
  },
});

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
  const query = gql`
    query course {
      courseList(where: { id: "${id}" }) {
        chapter(first: 20) {
          ... on Chapter {
            id
            name
            chapterNumber
            iframeUrl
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
      userEnrollCourses(where: { courseId: "${id}", userEmail: "${userEmail}" }) {
        courseId
        userEmail
        expirationDate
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

  const expirationDate = new Date();
  expirationDate.setDate(expirationDate.getDate() + 10); // Set expiration date to 10 days from now
  const expirationISO = expirationDate.toISOString();

  const mutationQuery =
    gql`
  mutation StartCourse ($courseId: String!, $userEmail: String!, $expirationDate: DateTime!) {
  createUserEnrollCourse( data: {
    courseId: $courseId,
    userEmail: $userEmail,
    expirationDate: $expirationDate,
  }) {
   id
  }
}
`;

  const variables = {
    courseId,
    userEmail,
    expirationDate: expirationISO,
  }

  const result = await request(MASTER_URL, mutationQuery, variables);
  return result;
};

export const PublishCourse = async (id) => {
  const mutationQuery = gql`
    mutation StartCourse($id: ID!) {
      publishUserEnrollCourse(where: {id: $id}) {
        id
      }
    }
  `;

  try {
    const variables = { id };
    const result = await request(MASTER_URL, mutationQuery, variables);

    if (!result?.publishUserEnrollCourse?.id) {
      throw new Error("Failed to publish course");
    }

    console.log("Course Published:", result.publishUserEnrollCourse.id);
    return result;
  } catch (error) {
    console.error("Error in PublishCourse:", error);
    return null;
  }
};

export const markCompletedChapter = async (recordId, chapterNumber) => {
  const createMutation = gql`
    mutation MarkChapterComplete($id: ID!, $chapterNumber: String!) {
      updateUserEnrollCourse(
        where: { id: $id }
        data: {
          completedChapter: {
            create: {
              CompletedChapter: { data: { chapterId: $chapterNumber } }
            }
          }
        }
      ) {
        completedChapter {
          id
        }
      }
    }
  `;

  const publishMutation = gql`
    mutation PublishCompletedChapter($id: ID!) {
      publishCompletedChapter(where: { id: $id }, to: PUBLISHED) {
        id
        stage
      }
    }
  `;

  const variables = {
    id: recordId,
    chapterNumber: chapterNumber.toString(),
  };

  try {
    const createResult = await mutationClient.request(createMutation, variables);
    const completedChapterId = createResult.updateUserEnrollCourse.completedChapter[0]?.id;

    if (!completedChapterId) throw new Error("CompletedChapter ID not found");

    const publishResult = await mutationClient.request(publishMutation, {
      id: completedChapterId,
    });

    console.log("Chapter marked complete and published:", publishResult);
    return publishResult;
  } catch (error) {
    console.error("Error marking chapter complete:", error.response?.errors || error);
    throw error;
  }
};


export const GetUserCourseList = async (userEmail) => {
  const query = gql`
    query UserCourseList($email: String!) {
      userEnrollCourses(where: { userEmail: $email }) {
        courseList {
          courseName
          id
          keyTakeaways
          learningObjectives
          totalChapters
          tag
          banner { url }
          courseDescription
        }
      }
    }
  `;

  try {
    const variables = { email: userEmail };
    const result = await request(MASTER_URL, query, variables);
    
    console.log("Fetched User Courses:", result); // Debugging log

    return result;
  } catch (error) {
    console.error("Error fetching user courses:", error);
    return null;
  }
};

export const GetUserEnrollCourseId = async (userEmail) => {
  const query = gql`
    query GetUserEnrollCourseId($email: String!) {
      userEnrollCourses(where: { userEmail: $email }) {
        id
      }
    }
  `;

  try {
    const variables = { email: userEmail };
    const result = await request(MASTER_URL, query, variables);
    
    console.log("User Enrollment ID:", result);
    return result?.userEnrollCourses?.[0]?.id || null;
  } catch (error) {
    console.error("Error fetching user enrollment ID:", error);
    return null;
  }
};


