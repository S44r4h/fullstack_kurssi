/* huolehtii kurssin nimen renderöimisestä */
const Header = ({ name }) => {
  return <h1>{name}</h1>;
};

/* Huolehtii Content osista ja niiden tehtävämääristä */

/* Sovelluksen täytyy nyt toimia riippumatta kurssissa olevien osien määrästä. Eli varmista, että sovellus toimii jos lisäät tai poistat kurssin osia. */

/* ->> tee mapil tää */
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
/* Tässä vaiheessa siis tehtävien yhteenlaskettua lukumäärää ei vielä tarvita. */
const Total = ({ parts }) => {
  console.log(parts);
  const allNumbers = parts.map((part) => part.exercises);
  const sum = allNumbers.reduce((a, b) => a + b);
  return <p>Total of {sum} excercises</p>;
};

const Course = ({ course }) => {
  return (
    <>
      <Header name={course.name} />
      <Content parts={course.parts} />
      <Total parts={course.parts} />
    </>
  );
};

export default Course;
