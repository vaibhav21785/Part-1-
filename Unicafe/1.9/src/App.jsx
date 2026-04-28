import { useState } from 'react'

// ✅ Define component OUTSIDE App
const Statistics = ({ good, neutral, bad }) => {
  const total = good + neutral + bad

  if (total === 0) {
    return <p>No feedback given</p>
  }

  const average = (good - bad) / total
  const positive = (good / total) * 100

  return (
    <div>
      <p>👍 Good: {good}</p>
      <p>😐 Neutral: {neutral}</p>
      <p>👎 Bad: {bad}</p>
      <p>Total: {total}</p>
      <p>Average: {average.toFixed(1)}</p>
      <p>Positive: {positive.toFixed(1)} %</p>
    </div>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h1>Give Feedback</h1>

      <button onClick={() => setGood(good + 1)}>👍 Good</button>
      <button onClick={() => setNeutral(neutral + 1)}>😐 Neutral</button>
      <button onClick={() => setBad(bad + 1)}>👎 Bad</button>

      <h1>Statistics</h1>

      {/* ✅ Use component properly */}
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App