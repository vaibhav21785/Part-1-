import { useState } from 'react'

const App = () => {

const [good, setGood] = useState(0)
const [netural, setNetural] = useState(0)
const [bad, setBad] = useState(0)

const total=good + netural + bad

const average = total === 0 
  ? 0 
  : (good - bad) / total

const positive = total ===  0
?0
:(good/total)*100

return (

<div>
  <h1>Give FeedBack</h1>

  <button onClick={() => setGood (good +1)} >👍good</button>
  <button onClick={() => setNeutral (neutral +1)} >😐neutral</button>
  <button onClick={() => setBad (bad +1)} >👎bad</button>


  <h1>statistics</h1>

  <p>👍Good: {good}</p>
  <p>😐Neutral: {neutral}</p>
  <p>👎Bad: {bad}</p>
  <p>Total: {total}</p>
  <p>average: {average.toFixed(1)} %</p>
  <p>Positive: {positive.toFixed(1)} %</p>
  



</div>
)
}

export default App