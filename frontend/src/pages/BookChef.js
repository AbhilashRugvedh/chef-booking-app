
import React, { useState } from "react";

function BookChef() {
  const [form, setForm] = useState({
    chefId: "",
    customerName: "",
    date: "",
    hours: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then(res => res.json())
      .then(data => {
        alert("Booking Successful!");
      });
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Book a Chef</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-md">
        <input type="text" placeholder="Chef ID"
          onChange={e => setForm({...form, chefId: e.target.value})}/>
        <input type="text" placeholder="Your Name"
          onChange={e => setForm({...form, customerName: e.target.value})}/>
        <input type="date"
          onChange={e => setForm({...form, date: e.target.value})}/>
        <input type="number" placeholder="Hours"
          onChange={e => setForm({...form, hours: e.target.value})}/>
        <button className="bg-green-500 text-white p-2 rounded">Book</button>
      </form>
    </div>
  );
}

export default BookChef;
