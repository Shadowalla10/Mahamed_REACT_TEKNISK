import React, { useState } from "react";
import Count from "./Components/Count.jsx";
import './App.css';
 
function App() {
  const [count, setCount] = useState(0);
 
  return (
    <div>
      <h1>Shared Counter</h1>
      <Count count={count} setCount={setCount} />
      <Count count={count} setCount={setCount} />
      <Count count={count} setCount={setCount} />
    </div>
  );
}
 
export default App;