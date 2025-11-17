export type CourseData = {
  course: string;
  count: number;
};

export const courseData = [
  { course: "Military Science 1", count: 587 },
  { course: "Military Science 31", count: 9 },
  { course: "Military Science 41", count: 11 },
] satisfies CourseData[];
