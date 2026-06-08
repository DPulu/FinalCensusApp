const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');

const app = express();

mongoose.connect('mongodb://127.0.0.1:27017/censusDB');

app.set('view engine', 'ejs');

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true}));
app.use(methodOverride('_method'));

const Census = require('./models/Census');

//READ
app.get('/', async (req, res) => {
    const records = await Census.find();
    res.render('index', { records });
});

//Create Page
app.get('/census-create', (req, res) => {
    res.render('create');
});

//Create
app.post('/census', async (req, res) => {
    await Census.create(req.body);
    res.redirect('/');
});

//Edit
app.get('/census/:id/edit', async (req, res) => {
    const record = await Census.findById(req.params.id);
    res.render('edit', { record });
});

//Update
app.put('/census/:id', async (req, res) => {
    await Census.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/');
});

//Delete
app.delete('/census/:id', async (req, res) => {
    await Census.findByIdAndDelete(req.params.id);
    res.redirect('/');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});