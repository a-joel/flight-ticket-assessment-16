const express = require("express");
const dbConnection = require("./config/dbconnection");
const ticketBookingRoute = require("./routes/ticket-book-route");
const app = express();
const port = 8080;

// Middleware to parse JSON requests
app.use(express.json());

// Database connection function call
dbConnection();

// Linking the external router file. All routes in ticketBookingRoute will be prefixed with '/flights'.
app.use("/flights", ticketBookingRoute);

// This end point defines the home page
app.get("/", (req, res) => {
    res.status(200).send({
        message: "Welcome to the Flight Ticket API!",
        available_endpoints: {
            "GET /flights": "Get all travellers' details",
            "POST /flights/new-ticket": "Book a new ticket",
            "GET /flights/find/:id": "Find a passenger by ID",
            "DELETE /flights/delete-ticket/:id": "Delete a ticket by ID",
            // Add a path for the upcoming update route here.
        }
    });
});

// Making the the 8080 port to listen for the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});