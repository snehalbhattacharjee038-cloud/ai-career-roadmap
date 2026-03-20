const careers = [  // An array of career objects  { id: 1, name: 'Software Engineer', description: 'Develops applications and systems.' },  { id: 2, name: 'Data Scientist', description: 'Analyzes data to derive insights.' },  { id: 3, name: 'Product Manager', description: 'Oversees product development and strategy.' }];

// Function to get all careers
const getAllCareers = (req, res) => {
    res.status(200).json(careers);
};

// Function to get a specific career by id
const getCareerById = (req, res) => {
    const careerId = parseInt(req.params.id);
    const career = careers.find(c => c.id === careerId);
    if (career) {
        res.status(200).json(career);
    } else {
        res.status(404).json({ message: 'Career not found' });
    }
};

// Function to generate 5-year predictions
const generateFiveYearPredictions = (req, res) => {
    const predictions = careers.map(career => ({
        ...career,
        predictions: {  // Mock predictions for example  year_1: 'Higher demand', year_2: 'Stable growth', year_3: 'Increased salaries', year_4: 'Emerging technologies', year_5: 'Global opportunities' }
    }));
    res.status(200).json(predictions);
};

module.exports = { getAllCareers, getCareerById, generateFiveYearPredictions };