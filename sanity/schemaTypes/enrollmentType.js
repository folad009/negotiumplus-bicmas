import Image from "next/image";
import { defineField, defineType } from "sanity";

export const enrollmentType = defineType({
  name: "enrollment",
  title: "Enrollment",
  type: "document",
  fields: [
    defineField({
      name: "trainee",
      title: "Trainee",
      type: "reference",
      to: [{ type: "trainee" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "course",
      title: "Course",
      type: "reference",
      to: [{ type: "course" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "enrolledAt",
      title: "Enrolled At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      courseTitle: "course.title",
      traineeFirstName: "trainee.firstName",
      traineeLastName: "trainee.lastName",
      traineeImage: "trainee.imageUrl",
    },
    prepare({ courseTitle, traineeFirstName, traineeLastName, traineeImage, }) {
      return {
        title: `${traineeFirstName} ${traineeLastName}`,
        subtitle: courseTitle,
        media: traineeImage,
      };
    },
  },
});