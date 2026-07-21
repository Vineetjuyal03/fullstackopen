import { useState } from 'react'
const Button=({text,onClick})=> <button onClick={onClick}>{text}</button>
const StatisticLine=({text,value})=> <tr><td>{text}</td><td>{value}</td></tr>
const Statistics = ({good,neutral,bad})=>{
  const total=good+bad+neutral
  const avg=(good-bad)/total
  const positive=(good*100)/total
  if(good==0&&neutral==0&&bad==0) return <p>No feedback given</p>
  return(
    <>
    <h2>statistics</h2>
    <table>
      <tbody>
        <StatisticLine text={"good"} value={good}/>
        <StatisticLine text={"neutral"} value={neutral}/>
        <StatisticLine text={"bad"} value={bad}/>
        <StatisticLine text={"all"} value={total}/>
        <StatisticLine text={"average"} value={avg.toFixed(1)}/>
        <StatisticLine text={"positive"} value={positive.toFixed(1)+" %"}/>
      </tbody>
    </table>
    </>
  )
}
const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  return (
    <>
      <h2>give feedback</h2>
      <Button onClick={()=>setGood(good+1)} text={"good"}/>
      <Button onClick={()=>setNeutral(neutral+1)} text={"neutral"}/>
      <Button onClick={()=>setBad(bad+1)} text={"bad"}/>
      <Statistics good={good} neutral={neutral} bad={bad}/>
    </>
  )
}

export default App