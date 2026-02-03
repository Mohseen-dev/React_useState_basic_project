import { useState } from "react";
import "./App.css";

function App() {
  // -------------------------------------------------------------- This Code doesn't change UI --------------------------------------------------------------
  // let counter = 15;
  // const updateValueCounter = ()=>{
  //   console.log("before click counter is ",counter);
  //   counter = counter + 1;
  //   console.log("after click counter is ",counter);
  // }
  // ---------------------------------------------------------------------------------------------------------------------------------------------------------




  // ---------------------------------------------------------------Power of React(i.e useState Hook)--------------------------------------------------------------
  
  let [counter, setCounter] = useState(0); // make sure useState import from React (GAME CHANGER)
  const IncrementValueCounter = () => {
    // this code is to restrict counter value to max 20.
    if (counter >= 20) {
    } else {
      setCounter(counter + 1);
    }
  };

  let decrementValueCounter = () => {
    // this code is to restrict counter value to min 0.
    if (counter <= 0) {
      setCounter(counter);
    } else {
      setCounter(counter - 1);
    }
  };

  return (
    <>
      <h1>Counter App</h1>

      <h2>Count : {counter}</h2>
      <br />

      <button className="btn-class" onClick={IncrementValueCounter}>
        Add
      </button>
      <button className="btn-class" onClick={decrementValueCounter}>
        Remove
      </button>
      <p>Note : Counter value is restricted between 0 to 20</p>
    </>
  );
}

export default App;
