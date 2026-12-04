"use client";
import { useState, useEffect } from "react";

interface Ticket {
  id: string;
  route: string;
  date: string;
  status: string;
}git 
export default function Dashboard() {
const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
  fetch("https://ticket-monitor-dashboard.onrender.com/api/tickets")
  .then((res) => res.json())
  .then((data) => setTickets(data))
  .catch((error) => console.error("Error fetching tickets:", error));
}, []);



  const [filter, setFilter] = useState("all");

  const [searchQuery, setSearchQuery] = useState("");

  const  filteredTickets = tickets.filter((ticket) => {
    const matchesFilter = filter === "all" || ticket.status === filter;
    const matchesSearch = ticket.route.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
    });
    
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      <input
      type="text"
      placeholder="Search tickets..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className="p-2 border rounded text-white-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <div className="co=l-span-1 md:col-spam-3 flex gap-4 mb-4"> 

        <button
        onClick={() => setFilter("all")}
        className={`px-4 py-2 rounded shadow ${filter === "all" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800 transition-all duration-300 font-bold shadow-md"   }`}>
          All 
        </button>

        <button
        onClick={() => setFilter("In Transit")}
        className={`px-4 py-2 rounded shadow ${filter === "In Transit" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800 transition-all duration-300 font-bold shadow-md"}`}>
          In Transit
        </button>
        </div>  

        {filteredTickets.map((ticket) => (
            <div key={ticket.id} className="bg-white p-6 rounded-xl shadow-lg text-gray-800 space-y-3 ">
                <p>Route: {ticket.route}</p>
                <p>Date: {ticket.date}</p>
                <p className={ticket.status === "In Transit" ? "text-blue-500" : "text-green-500"}>
                  Status: {ticket.status}
                </p>
            </div>
        ))}
    </div>
  );
}