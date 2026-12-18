import React, { useState } from "react";

const App = () => {
  const [num, setNum] = useState("");
  const [AllUsers, setAllUsers] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const oldUsers = [...AllUsers];
    oldUsers.push(num);
    setAllUsers(oldUsers);
    console.log(oldUsers);
    setNum("");
  };

  return (
    <div>
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
      >
        <input
          type="text"
          placeholder="Enter your name"
          value={num}
          onChange={(e) => {
            setNum(e.target.value);
          }}
        />
        <button>Submit</button>
      </form>

      <div>
        {AllUsers.map((elem, idx) => {
          return <h3 key={idx}>{elem}</h3>;
        })}
      </div>
    </div>
  );
};

export default App;
