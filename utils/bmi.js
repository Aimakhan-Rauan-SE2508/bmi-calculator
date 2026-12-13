function isPositiveNumber(value) {
  if (typeof value !== 'string' || value.trim() === '') return false;
  const number = Number(value);
  return Number.isFinite(number) && number > 0;
}

function validateInput(weight, height) {
  if (!isPositiveNumber(weight) || !isPositiveNumber(height)) {
    return 'Weight and height must be numbers greater than 0.';
  }
  return null;
}

function calculateBMI(weight, height) {
  return weight / (height * height);
}

function getCategory(bmi) {
  if (bmi < 18.5) return { category: 'Underweight', className: 'underweight' };
  if (bmi < 25) return { category: 'Normal weight', className: 'normal' };
  if (bmi < 30) return { category: 'Overweight', className: 'overweight' };
  return { category: 'Obese', className: 'obese' };
}

module.exports = { validateInput, calculateBMI, getCategory };
