const App = () => {
  const course = "Half Stack application development";
  const parts = [
    {
      name: "Fundamentals of React",
      exercises: 10,
    },
    {
      name: "Using props to pass data",
      exercises: 7,
    },
    {
      name: "State of a component",
      exercises: 14,
    },
  ];

  /* huolehtii kurssin nimen renderöimisestä */
  const Header = (props) => {
    return <h1>{props.cousername}</h1>;
  };

  /* Huolehtii Content osista ja niiden tehtävämääristä */
  const Content = (props) => {
    return (
      <div>
        <Part
          partname={props.content[0].name}
          excer_num={props.content[0].exercises}
        />
        <Part
          partname={props.content[1].name}
          excer_num={props.content[1].exercises}
        />
        <Part
          partname={props.content[2].name}
          excer_num={props.content[2].exercises}
        />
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
    return (
      <p>
        Number of exercises{" "}
        {props.total_count[0].exercises +
          props.total_count[1].exercises +
          props.total_count[2].exercises}
      </p>
    );
  };

  return (
    <div>
      <Header cousername={course} />
      <Content content={parts} />
      <Total total_count={parts} />
    </div>
  );
};

export default App;
