import { useState } from "react";

interface DisplayAnecdote {
    anecdote: string;
    votes: number;
}

interface DisplayTitle {
    title: string;
}

const DisplayTitle = ({ title }: DisplayTitle) => <h2>{ title }</h2>;

const DisplayAnecdote = ({anecdote, votes} : DisplayAnecdote) => {
    return(
        <>
            <p>{anecdote}</p>
            <p>Has {votes} votes</p>
        </>
    )
}

const App = () => {
    const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

    const [votes, setVotes] = useState(Array(anecdotes.length).fill(0));
    const [selected, setSelected] = useState(0);
    const [mostVoted, setMostVoted] = useState(0);
    
    const getRandomNumber = (min: number, max: number) => parseInt((Math.random() * (max-min) + min).toString());
    const getRandomAnecdote = () => setSelected(getRandomNumber(0, anecdotes.length));
    
    const getMostVoted = (votes: Array<number>, ) => {
        const votes_copy = [...votes]
        const ordered = votes_copy.sort((a, b)=>a-b);
        const most = ordered[ordered.length-1];

        return votes.indexOf(most);
    }
    
    const addVote = () => {
        const copy = [...votes];
        copy[selected]++;
        setVotes(copy);
        setMostVoted(getMostVoted(copy));
    };

  return (
    <div>
        <DisplayTitle title="Anecdote of the day" />
        <DisplayAnecdote anecdote={anecdotes[selected]} votes={votes[selected]} />
        <button onClick={addVote}>vote</button>
        <button onClick={getRandomAnecdote}>Random Anecdote</button>
        
        <DisplayTitle title="Anecdote with most votes" />
        <DisplayAnecdote anecdote={anecdotes[mostVoted]} votes={votes[mostVoted]} />
    </div>
  )
}

export default App;