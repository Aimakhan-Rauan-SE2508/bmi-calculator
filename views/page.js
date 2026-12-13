
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPage({ weight = '', height = '', error = '', result = null } = {}) {
  const resultBlock = result
    ? `<div class="result ${result.className}">
        <p>Your BMI: <strong>${result.value}</strong></p>
        <p>Category: <strong>${result.category}</strong></p>
      </div>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <main class="card">
    <h1>BMI Calculator</h1>
    <form id="bmi-form" action="/calculate-bmi" method="POST" novalidate>
      <label for="weight">Weight (kg)</label>
      <input type="number" id="weight" name="weight" step="any" min="0" placeholder="e.g. 70" value="${escapeHtml(weight)}">

      <label for="height">Height (m)</label>
      <input type="number" id="height" name="height" step="any" min="0" placeholder="e.g. 1.75" value="${escapeHtml(height)}">

      <p id="error" class="error" role="alert">${escapeHtml(error)}</p>
      <button type="submit">Calculate BMI</button>
    </form>
    ${resultBlock}
  </main>
  <script src="/js/validate.js"></script>
</body>
</html>`;
}

module.exports = renderPage;
