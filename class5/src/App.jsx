import React, { useState } from "react";

const App = () => {
  const [marks, setMarks] = useState([50, 13, 75, 34, 97, 56, 23, 29]);
  function graceStudent() {
    const newMarks = marks.map(function (elem) {
      if(elem<=33){
        return elem+5;
      } else{
        return elem;
      }
    });
    setMarks(newMarks);
  }
  return (
    <div>
      {marks.map(function (elem, idx) {
        return (
          <h1 key={idx} className="text-4xl">
            Student {idx + 1} = {elem} ({elem>33? 'pass': 'fail'})
          </h1>
        );
      })}

      <button onClick={graceStudent}>Give them grace</button>
    </div>
  );
};

export default App;
