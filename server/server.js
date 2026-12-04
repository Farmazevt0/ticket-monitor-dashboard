const express = require('express');
const cors = require('cors'); 

const app =express();
app.use(cors( { origin: ['https://ticket-monitor-dashboard-a9jy-1854iptp3.vercel.app/', 'http://localhost:3000'] } )); // Allow requests from the frontend
app.get('/api/tickets', (req, res) => {
    res.json( [
    {
        id:"235",
        route:"Киев - Варшава",
        date: "2026-06-15",
        status: "In Transit"
    },
    {
        id:"236",
        route:"Киев - Берлин",
        date: "2026-06-16",
        status: "delivered"
    },
    {
        id:"237",   
        route:"Киев - Париж",
        date: "2026-06-17",
        status: "In Transit"
    },
    
] );

});
app.listen(process.env.PORT || 5000, () => {
    console.log("Server is running on port 5000");
});