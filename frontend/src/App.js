import React from "react";

function App() {
  const handleBookChef = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "John Doe", date: "2025-08-22" }),
      });
      const data = await response.json();
      alert("Chef booked! ID: " + data.id);
    } catch (err) {
      console.error(err);
      alert("Booking failed!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-green-600 mb-2">Chef Booking App</h1>
      <p className="mb-4">Tailwind is working 🎉</p>
      <button
        onClick={handleBookChef}
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
      >
        Book a Chef
      </button>
    </div>
  );
}

export default App;
