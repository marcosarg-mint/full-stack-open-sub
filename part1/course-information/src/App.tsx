interface HeaderProps {
  course_name : string;
};

interface PartProps {
  name : string;
  exercises: number;
};


interface TotalProps {
  total: number;
};

const Header = ({course_name} : HeaderProps) => {

  return(
    <>
      <h1>{course_name}</h1>
    </>
  );

};

const Content = ({name, exercises} : PartProps) => {
  
  return(

    <>
      <p>{name}: {exercises}</p>
    </>

  )

}

const Total = ({total}: TotalProps) => {
  return(
    <>
      <p>Number of exercises: {total}</p>
    </>

  )
}

const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  return (
    <div>
      <Header course_name={course} />
      <Content name={part1} exercises={exercises1} />
      <Content name={part2} exercises={exercises2} />
      <Content name={part3} exercises={exercises3} />
      <Total total={exercises1+exercises2+exercises3} />
    </div>
  )
}

export default App