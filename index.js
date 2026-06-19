/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

// === 1. Function to generate a random freelancer object ===
const randomFreelancer = () => {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  const occupation = OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
  const rate = Math.floor(
    Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1) + PRICE_RANGE.min
  );
  return { name, occupation, rate };
};

// === 2. State: array of NUM_FREELANCERS freelancer objects ===
let freelancers = Array.from({ length: NUM_FREELANCERS }, randomFreelancer);

// === 3. Function to calculate average rate ===
const getAverageRate = (freelancerList) => {
  const total = freelancerList.reduce((sum, f) => sum + f.rate, 0);
  return (total / freelancerList.length).toFixed(2);
};

// === 4. State: average rate of all freelancers ===
let averageRate = getAverageRate(freelancers);

// === 5. Component: single freelancer row ===
const Freelancer = ({ name, occupation, rate }) => {
  const $tr = document.createElement("tr");
  $tr.innerHTML = `
    <td>${name}</td>
    <td>${occupation}</td>
    <td>$${rate}/hr</td>
  `;
  return $tr;
};

// === 6. Component: list of all freelancers ===
const FreelancerRows = () => {
  const $tbody = document.createElement("tbody");
  freelancers.forEach((freelancer) => {
    $tbody.append(Freelancer(freelancer));
  });
  return $tbody;
};

// === 7. Component: average rate banner ===
const AverageRate = () => {
  const $div = document.createElement("div");
  $div.className = "average-rate-banner";
  $div.innerHTML = `
    <p>📊 Average Hourly Rate across all freelancers: <strong>$${averageRate}/hr</strong></p>
  `;
  return $div;
};

// === 8. Render function ===
const render = () => {
  const $app = document.querySelector("#app");
  `;

  $app.querySelector("#AverageRate").replaceWith(AverageRate());
  $app.querySelector("#FreelancerRows").replaceWith(FreelancerRows());
};

render();