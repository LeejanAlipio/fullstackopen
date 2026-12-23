const Header = ({ name }) => {
  return <h1>{name}</h1>;
};

const Content = ({ parts }) => {
  return (
    <div>
      {parts.map(({ id, name, exercises }) => {
        return <Part key={id} name={name} exercises={exercises} />;
      })}
    </div>
  );
};

const Part = ({ name, exercises }) => {
  return (
    <p>
      {name} {exercises}
    </p>
  );
};

const Total = ({ total }) => {
  return <p>Number of exercises {total}</p>;
};

const Course = ({ course }) => {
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

const App = () => {
  const course = {
    id: 1,
    name: "Half Stack application development",
    parts: [
      {
        name: "Fundamentals of React",
        exercises: 10,
        id: 1,
      },
      {
        name: "Using props to pass data",
        exercises: 7,
        id: 2,
      },
      {
        name: "State of a component",
        exercises: 14,
        id: 3,
      },
    ],
  };

  return <Course course={course} />;
};

export default App;
