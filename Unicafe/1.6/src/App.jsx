import { useState } from 'react'

const App = () => {

const [good, setGood] = useState(0)
const [netural, setNetural] = useState(0)
const [bad, setBad] = useState(0)

return (

<div>
  <h1>Give FeedBack</h1>

  <button onClick={() => setGood (good +1)} >👍good</button>
  <button onClick={() => setNetural (netural +1)} >😐netural</button>
  <button onClick={() => setBad (bad +1)} >👎bad</button>

  <h1>statistics</h1>

  <p>👍Good: {good}</p>
  <p>😐Neutral: {netural}</p>
  <p>👎Bad: {bad}</p>


</div>
)
}

export default App