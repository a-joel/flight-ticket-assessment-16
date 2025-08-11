const express = require("express");
const FlightTicket = require("../model/bookTicket");
const router = express.Router();

// Get all travellers' details
router.get("/", async (req, res) => {
    try {
        const totalTickets = await FlightTicket.find();
        console.log("Data fetched from database.");
        res.status(200).send({ message: "Data fetched successfully.", data: totalTickets });
    } catch (error) {
        console.error("Error fetching data:", error);
        res.status(500).send({ message: "An error occurred while fetching data." });
    }
});

// Book a new ticket
router.post("/new-ticket", async (req, res) => {
    try {
        const bookNewTicket = await FlightTicket.insertMany(req.body);
        console.log("New ticket booked successfully.");
        res.status(201).send({ message: "Ticket booked successfully.", data: bookNewTicket });
    } catch (error) {
        console.error("Error booking new ticket:", error);
        // Corrected: send a 500 error response instead of just logging.
        res.status(500).send({ message: "An error occurred while booking the ticket." });
    }
});

// Find any data by ID
router.get("/find/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const passenger = await FlightTicket.findById(id);
        console.log(`Searching for passenger with ID: ${id}`);

        if (!passenger) {
            console.log(`Passenger with ID ${id} not found.`);
            return res.status(404).send({ message: "Passenger not found." });
        }

        console.log("Passenger found successfully.");
        res.status(200).send({ message: "Passenger found.", data: passenger });
    } catch (error) {
        // Corrected: `catch` block should handle unexpected errors, not `404`
        console.error("Error finding passenger:", error);
        res.status(500).send({ message: "An error occurred while finding the passenger." });
    }
});

// Update the details here .
router.put('/update-ticket/:id', async (req, res) => {
        try {
                const id = req.params.id;
                const updateTicketData = req.body;
                const updatedTicket = await FlightTicket.findByIdAndUpdate(id, updateTicketData);


                if(!updatedTicket) {
                        console.log(`Error updating ${id}`);
                        return res.status(404).send({message: "Data not found"});
                }

                console.log(`Data updated succesfully ${updatedTicket}`);
                res.status(204).send({data: updatedTicket});
        }catch(error) {
                console.log(`data updation error with id ${id}`);
                res.send({message: "data updateion error"})
        }
})

// Delete the traveller's details here
router.delete("/delete-ticket/:id", async (req, res) => {
    try {
        const id = req.params.id;
        // Corrected method name to findByIdAndDelete
        const deleteTicket = await FlightTicket.findByIdAndDelete(id);
        console.log(`Attempting to delete ticket with ID: ${id}`);

        if (!deleteTicket) {
            console.log(`Deletion failed: Ticket with ID ${id} not found.`);
            return res.status(404).send({ message: "Cannot find the data to delete." });
        }

        console.log(`Successfully deleted ticket with ID: ${id}`);
        // Corrected: using a 204 status code for successful deletion with no content.
        return res.status(204).send();
    } catch (error) {
        console.error("Deletion Error:", error);
        // Corrected: Using a 500 status code for unexpected server errors.
        return res.status(500).send({ message: "Unable to delete ticket due to an internal server error." });
    }
});


router.get('/pending-ticket', async (req, res) => {
    try {
        const pendingTcikets = await FlightTicket.find({bookingStatus: "Not confirmed"});
    console.log("Data fetched whose tickets are not confirmed");
    res.status(200).send({data: pendingTcikets});
    }catch(error) {
        console.log(error);
        res.send({message: "error"});
        
    }
    
})
// Corrected typo in exports statement.
module.exports = router;