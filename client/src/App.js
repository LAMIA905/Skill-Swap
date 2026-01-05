import React from 'react';
import './App.css'; 
import FileUpload from './components/FileUpload'; // Import the upload component
import FileView from './/components/FileView';     // Import the view component

function App() {
  
  return (
    <div className="App">
      <header>
        <h1>Skill Swap Cloud File Share</h1>
        <p>Upload files and view sharing links.</p>
      </header>
      
      <FileUpload /> 

      <FileView />
      
    </div>
  );
}

export default App;