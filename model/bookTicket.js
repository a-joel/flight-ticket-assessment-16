const mongoose = require('mongoose');

const ticketDetailsSchema = mongoose.Schema({
        name: {
                type: String,
                required: true
        },
        from: {
                type: String,
                required: true
        },
        destination: {
                type: String,
                required: true
        },
        bookedDate: {
                type: Date,
                required: true
        },
        bookingStatus: {
                type: String,
                required: true,
                enum: ["Not confirmed", "Confirmed", "Completed"]
        }
}, {timestamps: true});

module.exports = mongoose.model('FlightTicket', ticketDetailsSchema);