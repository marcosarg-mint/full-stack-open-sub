import { useState, type MouseEventHandler } from "react";
import './App.css'; 

interface Stats {
  good: number;
  neutral: number;
  bad: number;
}

interface StatsObject {
  stats: Stats;
}

interface StatLineProps {
  text: string;
  className: string;
  value: number;
}

interface ButtonProps {
  onClick: MouseEventHandler<HTMLButtonElement>;
  className: string;
  text: string;
}

const Button = ({ onClick, className, text }: ButtonProps) => <button onClick={onClick} className={className}>{text}</button>

const StatLine = ( { text, className, value } : StatLineProps ) => {

  return (
    <tr>
      <td className={className}>{text}</td>
      <td className={className}>{value}</td>
    </tr>
  )
}

const StatsDisplay = ( { stats: {good, neutral, bad} } : StatsObject) => {
  const total = good + neutral + bad;
  const average = parseFloat(((((good * 1) + (neutral * 0) + (bad * -1)) / total)).toFixed(2)) || 0;
  const positive = parseFloat((((good / total) * 100)).toFixed(2)) || 0;
  
  const averageClassSetter = (average: number) => {
    if(average > 0.6){
      return "good";
    }else if(average >= 0.4 && average<=0.6){
      return "neutral";
    }else{
      return "bad";
    }
  }

  const positiveClassSetter = (positive: number) => {
    if(positive > 60){
      return "good";
    }else if(positive >= 40 && positive<=60){
      return "neutral";
    }else{
      return "bad";
    }
  }

  if(total>0){
    return(
      <div id="stats-analytics">
        <h2>Statistics</h2>
        <table>
          <tbody>
            <StatLine text="good" className="good" value={good} />
            <StatLine text="neutral" className="neutral" value={neutral} />
            <StatLine text="bad" className="bad" value={bad} />
            <StatLine text="total" className="total" value={total} />
            <StatLine text="average" className={averageClassSetter(average)} value={average} />
            <StatLine text="positive" className={positiveClassSetter(positive)} value={positive} />
          </tbody>
        </table>
      </div>
    )
  }else{
    return(
      <div id="stats-analytics">
        <h2>Statistics</h2>
        <p>No Feedback Given</p>
      </div>
    )
  }
}

const App = () => {
  const [stats, setStats] = useState({
    good: 0,
    neutral: 0,
    bad: 0
  });
  
  const {good, neutral, bad} = stats;

  const addGood = () => setStats({...stats, good: good+1});
  const addNeutral = () => setStats({...stats, neutral: neutral+1})
  const addBad = () => setStats ({...stats, bad:bad+1})
  
  return(
    <>
      <div id="stats-feedback">
        <h1>Give Feedback</h1>
        <Button onClick={addGood} text="good" className="good-bttn" />
        <Button onClick={addNeutral} text="neutral" className="neutral-bttn" />
        <Button onClick={addBad} text="bad" className="bad-bttn" />
      </div>

      <StatsDisplay stats={stats}/>
    </>
  )
}


export default App;