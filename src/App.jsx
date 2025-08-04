import './App.css'
import Counter from './Counter';
import Friends from './Friends';
import Team from './Team';
import Users from './Users';

function App() {

  function handleClick() {
    console.log('Button clicked!');
  }

  const handleClick2 = () => {
    alert('Button 2 clicked!');
  }

  const addToFive = (num) => {
    alert( num + 5);
  }

  return (
    <>
      <h1>React Core Concepts</h1>

      <Friends />

      <Users />

      <Team />

      <Counter />

      <button onClick={handleClick}>Click me</button>
      <button onClick={handleClick2}>Click 2</button>
      <button onClick={() => {alert('Third button clicked!')}}>Click 3</button>
      <button onClick={() => addToFive(5)}>Click 4</button>
    </>
  )
}

export default App;
