const mongoose = require('mongoose');

const dbConnection =  async () => {
        try {
                await mongoose.connect('mongodb+srv://joel:joel-ticket-credential@cluster0.0jzocyn.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0');
                console.log("Database Connection Succesfull");
                
        } catch(error) {
                console.log("Connection Error", error);
        }
}

module.exports = dbConnection;