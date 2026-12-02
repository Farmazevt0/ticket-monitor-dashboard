"use client";
import { useState } from "react";
import { tickets } from "../data/data";
export default function Dashboard() {
  const [filter, setFilter] = useState("all");

  const  filteredTickets = tickets.filter((ticket) => {
    if (filter === "In Transit") {
        return ticket.status === "In Transit";
        }
        return true;
    });
    
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      <div className="co=l-span-1 md:col-spam-3 flex gap-4 mb-4"> 

        <button
        onClick={() => setFilter("all")}
        className={`px-4 py-2 rounded shadow ${filter === "all" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"}`}>
          All 
        </button>

        <button
        onClick={() => setFilter("In Transit")}
        className={`px-4 py-2 rounded shadow ${filter === "In Transit" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"}`}>
          In Transit
        </button>
        </div>  

        {filteredTickets.map((ticket) => (
            <div key={ticket.id} className="bg-white p-4 rounded shadow text-gray-800">
                <p>Route: {ticket.route}</p>
                <p>Date: {ticket.date}</p>
                <p>Status: {ticket.status}</p>
            </div>
        ))}
    </div>
  );
}