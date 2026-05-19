const App = () => {
  const course = "Half Stack application development";
  const part1 = "Fundamentals of React";
  const exercises1 = 10;
  const part2 = "Using props to pass data";
  const exercises2 = 7;
  const part3 = "State of a component";
  const exercises3 = 14;

  /* huolehtii kurssin nimen renderöimisestä */
  const Header = (props) => {
    return <h1>{props.cousername}</h1>;
  };

  /* Huolehtii Content osista ja niiden tehtävämääristä */
  const Content = (props) => {
    return (
      <div>
        <Part partname={props.contnames[0]} excer_num={props.excer_nums[0]} />
        <Part partname={props.contnames[1]} excer_num={props.excer_nums[1]} />
        <Part partname={props.contnames[2]} excer_num={props.excer_nums[2]} />
      </div>
    );
  };

  const Part = (props) => {
    return (
      <p>
        {props.partname} {props.excer_num}
      </p>
    );
  };

  const Total = (props) => {
    return <p>Number of exercises {props.total_count}</p>;
  };

  return (
    <div>
      <Header cousername={course} />
      <Content
        contnames={[part1, part2, part3]}
        excer_nums={[exercises1, exercises2, exercises3]}
      />
      <Total total_count={exercises1 + exercises2 + exercises3} />
    </div>
  );
};

export default App;
