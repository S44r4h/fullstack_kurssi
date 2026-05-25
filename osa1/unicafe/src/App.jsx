import { useState } from "react";

const Button = ({ onClick, text }) => {
  return <button onClick={onClick}>{text}</button>;
};

const Statistics = ({ good, neutral, bad, all_ratings, avarge, positive }) => {
  if (all_ratings === 0) {
    return <div>No feedback given</div>;
  }
  return (
    <>
      <div>
        <StatisticLine text="good" value={good} />
        <StatisticLine text="neutral" value={neutral} />
        <StatisticLine text="bad" value={bad} />
        <StatisticLine text="all" value={all_ratings} />
        <StatisticLine text="avarge" value={avarge} />
        <StatisticLine text="positive" value={positive} />
      </div>
    </>
  );
};

const StatisticLine = ({ text, value }) => {
  if (text === "positive") {
    /* percentage sign  */
    return (
      <p>
        {text} {value} %
      </p>
    );
  }
  return (
    <p>
      {text} {value}
    </p>
  );
};

const App = () => {
  // tallenna napit omaan tilaansa
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const all_ratings = good + neutral + bad;
  const avarge = (good - bad) / all_ratings;
  const positive = (good / all_ratings) * 100;

  return (
    <div>
      <h1>Give feedback</h1>
      <Button onClick={() => setGood(good + 1)} text="good" />
      <Button onClick={() => setNeutral(neutral + 1)} text="neutral" />
      <Button onClick={() => setBad(bad + 1)} text="bad" />
      <h1>Statistics</h1>
      <Statistics
        good={good}
        neutral={neutral}
        bad={bad}
        all_ratings={all_ratings}
        avarge={avarge}
        positive={positive}
      />
    </div>
  );
};

export default App;
