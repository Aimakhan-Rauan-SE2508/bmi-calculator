const express = require('express');
const { validateInput, calculateBMI, getCategory } = require('../utils/bmi');
const renderPage = require('../views/page');

const router = express.Router();

// GET / - show the empty form
router.get('/', (req, res) => {
  res.send(renderPage());
});

// POST /calculate-bmi - validate input, calculate and show the result
router.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body || {};
  const error = validateInput(weight, height);

  if (error) {
    return res.status(400).send(renderPage({ weight, height, error }));
  }

  const bmi = calculateBMI(Number(weight), Number(height));

  // Extremely small or large values can produce 0 or Infinity
  if (!Number.isFinite(bmi) || bmi <= 0) {
    return res
      .status(400)
      .send(renderPage({ weight, height, error: 'Please enter realistic values.' }));
  }

  const result = { value: bmi.toFixed(2), ...getCategory(bmi) };
  res.send(renderPage({ weight, height, result }));
});

module.exports = router;
