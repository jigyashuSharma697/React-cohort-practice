import React, { useState } from "react";

const App = () => {
  const submitHandler = (e) => {
    e.preventDefault();
  };

  const [username, setUsername] = useState("");

  return (
    <div>
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
      >
        <input
          type="text"
          placeholder="Enter your Name"
          value={username}
          onChange={(e)=>{

            setUsername(e.target.value)
          }
          }
        />

        <button>Submit</button>
      </form>
    </div>
  );
};

export default App;
