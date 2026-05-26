/* huolehtii kurssin nimen renderöimisestä */
const Header = ({ name }) => {
  return <h1>{name}</h1>;
};

/* Huolehtii Content osista ja niiden tehtävämääristä */

const Content = ({ parts }) => {
  return (
    <div>
      {parts.map((part) => (
        <Part key={part.name} partname={part.name} excer_num={part.exercises} />
      ))}
    </div>
  );
};

const Part = ({ partname, excer_num }) => {
  return (
    <p>
      {partname} {excer_num}
    </p>
  );
};

const Total = ({ parts }) => {
  const allNumbers = parts.map((part) => part.exercises);
  const sum = allNumbers.reduce((a, b) => a + b);
  return <p>Total of {sum} excercises</p>;
};

const Course = ({ course }) => {
  return (
    <>
      {course.map((list) => (
        <div key={list.name}>
          <Header name={list.name} />
          <Content parts={list.parts} />
          <Total parts={list.parts} />
        </div>
      ))}
    </>
  );
};

export default Course;
