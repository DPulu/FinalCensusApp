const mongoose = require('mongoose');

const censusSchema = new mongoose.Schema({
    year: Number,
    takerName: String,
    people: Number,
    street: String,
    city: String,
    state: String,
    zip: String
});

module.exports = mongoose.model('Census', censusSchema);