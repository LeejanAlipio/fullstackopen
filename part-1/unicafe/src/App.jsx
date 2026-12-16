import { useState } from "react";

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>;

const Statistics = ({
  good,
  bad,
  neutral,
  totalFeedback,
  average,
  positive,
}) => {
  if (totalFeedback === 0) {
    return <p>No feedback given.</p>;
  }

  return (
    <table>
      <tbody>
        <StatisticLine text="Good" value={good} />
        <StatisticLine text="Bad" value={bad} />
        <StatisticLine text="Neutral" value={neutral} />
        <StatisticLine text="All" value={totalFeedback} />
        <StatisticLine text="Average" value={average.toFixed(2)} />
        <StatisticLine text="Positive" value={`${positive.toFixed(2)} %`} />
      </tbody>
    </table>
  );
};

const StatisticLine = ({ text, value }) => {
  return (
    <tr>
      <td>{text}</td>
      <td>{value}</td>
    </tr>
  );
};

const App = () => {
  const [good, setGood] = useState(0);
  const [bad, setBad] = useState(0);
  const [neutral, setNeutral] = useState(0);

  const totalFeedback = good + bad + neutral;

  const average = totalFeedback === 0 ? 0 : (good - bad) / totalFeedback;

  const positive = totalFeedback === 0 ? 0 : (good / totalFeedback) * 100;

  const handleGoodFB = () => {
    setGood(good + 1);
  };

  const handleBadFB = () => {
    setBad(bad + 1);
  };

  const handleNeutralFB = () => {
    setNeutral(neutral + 1);
  };

  return (
    <>
      <h2>Give Feedback</h2>
      <div>
        <Button onClick={handleGoodFB} text="Good" />
        <Button onClick={handleBadFB} text="Bad" />
        <Button onClick={handleNeutralFB} text="Neutral" />
      </div>
      <h2>Statistics</h2>
      <Statistics
        good={good}
        bad={bad}
        neutral={neutral}
        totalFeedback={totalFeedback}
        average={average}
        positive={positive}
      />
    </>
  );
};

export default App;
