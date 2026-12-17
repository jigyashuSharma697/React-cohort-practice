import React, { useState } from "react";

const App = () => {
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("");
  const [imageURL, setImageURL] = useState("");
  const [userDesc, setUserDesc] = useState("");

  const localData = JSON.parse(localStorage.getItem("all-users")) || [];

  const [allUsers, setAllUsers] = useState(localData);

  const submitHandler = (e) => {
    e.preventDefault();

    const oldUsers = [...allUsers];
    oldUsers.push({ userName, userRole, userDesc, imageURL });

    setAllUsers(oldUsers);
    localStorage.setItem("all-users", JSON.stringify(oldUsers));

    setImageURL("");
    setUserName("");
    setUserRole("");
    setUserDesc("");
  };

  const deleteHandler = (idx) => {
    const copyUsers = [...allUsers];

    copyUsers.splice(idx, 1);

    setAllUsers(copyUsers);
    localStorage.setItem("all-users", JSON.stringify(copyUsers));
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <form
        onSubmit={submitHandler}
        className="flex flex-wrap justify-center px-2 py-10"
      >
        <input
          value={imageURL}
          onChange={(e) => setImageURL(e.target.value)}
          className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Image url"
        />

        <input
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter your name"
        />

        <input
          value={userRole}
          onChange={(e) => setUserRole(e.target.value)}
          className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter Role"
        />

        <input
          value={userDesc}
          onChange={(e) => setUserDesc(e.target.value)}
          className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter Description"
        />

        <button className="px-5 py-2 bg-emerald-600 rounded m-2 w-[92%] cursor-pointer active:scale-95">
          Create User
        </button>
      </form>

      <div className="px-4 py-10 flex flex-wrap justify-center gap-6">
        {allUsers.map(function (elem, idx) {
          return (
            <div
              key={idx}
              className="bg-zinc-900 p-5 rounded-lg w-64 flex flex-col items-center text-center"
            >
              <img
                src={elem.imageURL}
                alt=""
                className="w-16 h-16 rounded-full object-cover"
              />
              <h2 className="text-xl font-bold mt-2">{elem.userName}</h2>
              <p className="text-emerald-400 text-sm">{elem.userRole}</p>
              <p className="text-zinc-400 text-sm mt-1">{elem.userDesc}</p>

              <button
                onClick={() => deleteHandler(idx)}
                className="mt-4 px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded cursor-pointer active:scale-95"
              >
                Remove
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
