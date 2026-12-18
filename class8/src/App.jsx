import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

const App = () => {
  const [allData, setAllData] = useState([]);

  const getData = async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users",
    );
    console.log(response.data);
    setAllData(response.data);
  };

  useEffect(()=>{
    getData()
  },[])


  return (
    <div >

      <div className="all-card flex flex-wrap">
        {allData.map(function (elem, idx) {
          return <Card key={idx} elem={elem} />;
        })}
      </div>
    </div>
  );
};

export default App;
