'use strict';

const express = require('express');
const router = express.Router();

// Mock data for careers
const careers = [
    { id: 1, title: 'Software Engineer', description: 'Develops applications and software solutions.' },
    { id: 2, title: 'Data Scientist', description: 'Analyzes and interprets complex data.' },
    { id: 3, title: 'Product Manager', description: 'Oversees product development and strategy.' }
];

// GET /careers - Retrieve all careers
router.get('/careers', (req, res) => {
    res.json(careers);
});

// GET /careers/:id - Retrieve a single career by ID
router.get('/careers/:id', (req, res) => {
    const career = careers.find(c => c.id === parseInt(req.params.id));
    if (!career) return res.status(404).send('Career not found.');
    res.json(career);
});

// GET /careers/:id/prediction - Predict future career prospects
router.get('/careers/:id/prediction', (req, res) => {
    const career = careers.find(c => c.id === parseInt(req.params.id));
    if (!career) return res.status(404).send('Career not found.');
    // Mock prediction data
    const prediction = { 
        id: career.id,
        title: career.title,
        futureProspects: 'High demand in the upcoming years.'
    };
    res.json(prediction);
});

module.exports = router;
