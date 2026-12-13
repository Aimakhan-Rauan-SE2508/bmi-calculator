# Assignment 1: BMI Calculator with Routing in Node.js

**Name:** Aimakhan Rauan
**Group:** SE-2508

## Objective
Learn Node.js routing and HTTP request handling by building a BMI calculator web service with Express.

## How to run
```bash
npm install
npm start
```
Open http://localhost:3000

## Project structure
```
server.js             - Express setup and middleware
routes/bmi.js         - GET / and POST /calculate-bmi
utils/bmi.js          - validation, formula, categories
views/page.js         - HTML template
public/css/style.css  - styles
public/js/validate.js - client-side validation
```

## Steps

### Step 1. Project initialization
Ran `npm init -y` and `npm install express`.

![Project setup](screenshots/step1.png)

### Step 2. Express server
`server.js` creates the app and listens on port 3000.

![Running server](screenshots/step1.png)

![Page on localhost:3000](screenshots/step2.png)

### Step 3. Middleware and request parsing
`express.urlencoded({ extended: true })` puts POST form data into `req.body`. `express.static` serves CSS and JS.

![server.js](screenshots/step3.png)

### Step 4. Routes and form
`GET /` shows the form, `POST /calculate-bmi` processes it.

![Form](screenshots/1-form.png)

### Step 5. Calculation and categories
BMI = weight (kg) / height (m)^2

| BMI | Category |
|---|---|
| < 18.5 | Underweight |
| 18.5 to < 25 | Normal weight |
| 25 to < 30 | Overweight |
| >= 30 | Obese |

The assignment lists upper limits of 24.9 and 29.9. I use 25 and 30 so that values such as 24.95 still get a category.

![Underweight](screenshots/2-underweight.png)
![Normal weight](screenshots/3-normal.png)
![Overweight](screenshots/4-overweight.png)
![Obese](screenshots/5-obese.png)

### Step 6. Validation and interface
The browser and the server both check that the values are positive finite numbers. The server returns status 400 for invalid input. Results are color-coded and the layout is responsive.

![Validation](screenshots/6-validation.png)
![Mobile](screenshots/7-mobile.png)

## Summary
In this assignment I built a BMI calculator with Node.js and Express. I set up the server, created a GET route for the form and a POST route for the calculation, and moved the logic and HTML into separate modules. I added validation in the browser and on the server, and color-coded results for each category. While running the project on Windows, PowerShell blocked npm scripts, and I fixed it by changing the execution policy for my user. I learned how form data reaches the server through middleware and why input must always be checked on the server.
