import React from "react";
import Form1 from "./components/Form1";
import Form2 from "./components/Form2";

function App() {
  return (
    <div className="flex  ">
      <Form1 />
      <div className="flex-1 ml-4">
        <Form2 />
      </div>
    </div>
  );
}

export default App;
