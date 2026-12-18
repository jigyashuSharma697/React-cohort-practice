import React from "react";

const Card = ({ elem }) => {
  const clr1 = Math.floor(Math.random() * 256);
  const clr2 = Math.floor(Math.random() * 256);
  const clr3 = Math.floor(Math.random() * 256);

  return (
    <div
      className="card-user text-white flex flex-col justify-center"
      style={{ backgroundColor: `rgb(${clr1},${clr2},${clr3})` }}
    >
      <h2 className="text-2xl font-bold">{elem.name}</h2>
      <p className="text-sm mt-2">{elem.email}</p>
      <p className="text-sm mt-1">{elem.company.name}</p>
    </div>
  );
};

export default Card;
