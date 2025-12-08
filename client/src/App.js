import React from 'react';
import './App.css'; // If you have an associated CSS file

// 1. Define the main component function
function App() {
  
  // 2. The return statement contains the JSX (HTML-like) structure
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to Skill Swap!</h1>
        <p>This is the start of your client application.</p>
        {/* You will add your <Routes /> and other components here */}
      </header>
    </div>
  );
}

// 3. Export the component so it can be used by index.js
export default App;