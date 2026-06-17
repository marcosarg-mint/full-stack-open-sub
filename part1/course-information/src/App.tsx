interface HeaderProps {
  course_name : string;
};

interface PartProps {
  name : string;
  exercises: number;
};

interface ContentProps {
  content: Array<PartProps>;
}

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

const Part = ({name, exercises} : PartProps) => {
  
  return(

    <>
      <p>{name}: {exercises}</p>
    </>

  )

}

const Content = ({content}: ContentProps) => {

  return(
    <>
      {content.map( (part) => {
        return <Part name = {part.name} exercises={part.exercises} />
        }
      )}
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
  const content = [
    {
      name: 'Fundamentals of React',
      exercises: 10
    },

    {
      name: 'Using props to pass data',
      exercises: 7
    },

    {
      name: 'State of a component',
      exercises: 14
    },
  ]

  let total = 0;

  content.forEach(element => {
    total += element.exercises;
  });

  return (
    <div>
      <Header course_name={course} />
      <Content content={content}/>
      <Total total={total} />
    </div>
  )
}

export default App