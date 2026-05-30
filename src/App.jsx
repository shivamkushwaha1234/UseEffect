import { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [toggle, setToggle] = useState(true);
  const [load, setLoad] = useState(false);
  const fetchData = () => {
    setLoad(true);
    fetch('https://api.github.com/users/shivamkushwaha1234')
      .then((data) => data.json())
      .then((data) => console.log(data))
      .finally(() => setLoad(false));
  };
  useEffect(() => {
    fetchData();
  }, [toggle]);
  return (
    <>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setToggle(!toggle)}>
        {toggle ? 'true' : 'false'}
      </button>
      <p>{count}</p>
    </>
  );
}

export default App;

// When we have no second argument in useEffect then on each and every render the callback functionin THAT USEeFFect WILL be called
// We can pass a dependency array into our useEffect hook as argument
// 1. We have empty dependency array: The call back function inside that useEffect would be called at initial load of the page
// 2. We have a value( may be a state variable) inside our dependency arraay: On change of the state of that variable you will get the callback function inside useEffect being called
