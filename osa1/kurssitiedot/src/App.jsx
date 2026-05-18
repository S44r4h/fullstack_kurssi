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
      <p>
        {props.contname} {props.excer_num}
      </p>
    );
  };

  const Total = (props) => {
    return <p>Number of exercises {props.total_count}</p>;
  };

  return (
    <div>
      <Header cousername={course} />
      <Content contname={part1} excer_num={exercises1} />
      <Content contname={part2} excer_num={exercises2} />
      <Content contname={part3} excer_num={exercises3} />
      {/* i was thin like this: <Content contname_1={part1} excer_num_1={exercises1} /> etc.. but exercise instruction show only one  content  */}
      <Total total_count={exercises1 + exercises2 + exercises3} />
    </div>
  );
};

export default App;
