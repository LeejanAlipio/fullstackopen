import { Content } from "./Content";
import { Total } from "./Total";
import { Header } from "./Header";

export const Course = ({ course }) => {
  const totalExercises = course.parts.reduce(
    (sum, { exercises }) => sum + exercises,
    0,
  );

  return (
    <>
      <Header name={course.name} />
      <Content parts={course.parts} />
      <Total total={totalExercises} />
    </>
  );
};