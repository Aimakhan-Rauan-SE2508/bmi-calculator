// Client-side check: gives instant feedback (the server checks again)
const form = document.getElementById('bmi-form');
const errorBox = document.getElementById('error');

form.addEventListener('submit', (event) => {
  const weight = Number(form.elements.weight.value);
  const height = Number(form.elements.height.value);

  if (!(weight > 0) || !(height > 0)) {
    event.preventDefault();
    errorBox.textContent = 'Please enter positive numbers for weight and height.';
  }
});
