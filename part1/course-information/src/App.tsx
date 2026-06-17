interface Part {
  name : string;
  exercises: number;
};

interface Course {
  name : string;
  parts : Array<Part>;
};

interface CourseObject {
  course : Course;
};

const Header = ({course} : CourseObject) => {

  return(
    <>
      <h1>{course.name}</h1>
    </>
  );

};

const Part = ({name, exercises } : Part) => {
  
  return(

    <>
      <p>{name}: {exercises}</p>
    </>

  );

};

const Content = ({ course: {parts} }: CourseObject) => {

  return(
    <>
      {parts.map( part => <Part name = {part.name} exercises={part.exercises} />)}
    </>
  );

};

const Total = ({ course: {parts} }: CourseObject) => {
  let total = 0;

  parts.forEach(part => {
    total += part.exercises;
  });


  return(
    <>
      <p>Number of exercises: {total}</p>
    </>
  );
};

const App = () => {
  const course = {
    name : 'Half Stack application development',
    parts: [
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
  };

  return (
    <div>
      <Header course={course} />
      <Content course={course}/>
      <Total course={course} />
    </div>
  );
};

export default App;