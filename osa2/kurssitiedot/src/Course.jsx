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
const Total = (props) => {
  return (
    <p>
      Number of exercises{" "}
      {props.total_count[0].exercises +
        props.total_count[1].exercises +
        props.total_count[2].exercises}
    </p>
  );
};

const Course = ({ course }) => {
  return (
    <>
      <Header name={course.name} />
      <Content parts={course.parts} />
      <h1>Jihaa kurssi tiedot</h1>
    </>
  );
};

export default Course;
