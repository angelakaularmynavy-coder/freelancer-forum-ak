// --- STATE ---
let state = {
  bank: [],
  odd: [],
  even: [],
};

// --- STATE FUNCTIONS ---
function addNumber(num) {
  state.bank.push(num);
  render();
}

function sortOne() {
  if (state.bank.length === 0) return;
  const num = state.bank.shift();
  if (num % 2 === 0) {
    state.even.push(num);
  } else {
    state.odd.push(num);
  }
  render();
}

function sortAll() {
  while (state.bank.length > 0) {
    const num = state.bank.shift();
    if (num % 2 === 0) {
      state.even.push(num);
    } else {
      state.odd.push(num);
    }
  }
  render();
}

// --- COMPONENT FUNCTIONS ---
function FormComponent() {
  const form = document.createElement("form");

  const input = document.createElement("input");
  input.type = "number";
  input.placeholder = "Enter a number";

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.textContent = "Add Number";

  addBtn.addEventListener("click", () => {
    if (input.value === "") return;
    addNumber(Number(input.value));
    input.value = "";
  });

  form.appendChild(input);
  form.appendChild(addBtn);
  return form;
}

function BankComponent() {
  const div = document.createElement("div");

  const title = document.createElement("h2");
  title.textContent = "Number Bank: " + state.bank.join(", ");

  const sortOneBtn = document.createElement("button");
  sortOneBtn.textContent = "Sort 1";
  sortOneBtn.addEventListener("click", () => sortOne());

  const sortAllBtn = document.createElement("button");
  sortAllBtn.textContent = "Sort All";
  sortAllBtn.addEventListener("click", () => sortAll());

  div.appendChild(title);
  div.appendChild(sortOneBtn);
  div.appendChild(sortAllBtn);
  return div;
}

function CategoryComponent(label, numbers) {
  const div = document.createElement("div");

  const title = document.createElement("h2");
  title.textContent = label + ": " + numbers.join(", ");

  div.appendChild(title);
  return div;
}

// --- RENDER ---
function render() {
  document.body.innerHTML = "";

  document.body.appendChild(FormComponent());
  document.body.appendChild(BankComponent());
  document.body.appendChild(CategoryComponent("Odd", state.odd));
  document.body.appendChild(CategoryComponent("Even", state.even));
}

// --- INIT ---
render();
