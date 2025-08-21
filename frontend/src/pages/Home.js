
import React, { useEffect, useState } from "react";

function Home() {
  const [chefs, setChefs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/chefs")
      .then(res => res.json())
      .then(data => setChefs(data));
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Available Chefs</h1>
      <ul>
        {chefs.map(chef => (
          <li key={chef._id} className="border p-2 my-2 rounded">
            <h2>{chef.name} - {chef.cuisine}</h2>
            <p>{chef.location}</p>
            <p>${chef.pricePerHour}/hr</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
