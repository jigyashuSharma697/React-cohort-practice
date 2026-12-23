import React, { useContext } from "react";
import { UserDataContext } from "./context/UserContext";

const App = () => {
  const { user, setUser } = useContext(UserDataContext);

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">Hello, {user}</h1>
      <button
        onClick={() => setUser("Jigyashu")}
        className="px-4 py-2 rounded-lg bg-sky-500 text-zinc-950 font-bold cursor-pointer"
      >
        Change Name
      </button>
    </div>
  );
};

export default App;
