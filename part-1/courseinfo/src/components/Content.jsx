export const Content = ({ parts }) => {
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