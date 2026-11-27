import React from "react";
import Clock from "./clock";

const App = () => {
  let deadline = "June, 5, 2023";

  return (
    <div className="App">
      <Clock deadline={deadline} />
    </div>
  );
};

export default App;
