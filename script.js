let input = document.getElementById('input');

input.readOnly = true;

function show(val) {
  if (input.value === "Error") {
    input.value = "";
  }

  input.value += val;
}

function clearDisplay() {
  input.value = "";
}

function calculate() {
  let expression = input.value;

  if (expression === "") {
    return;
  }

  if (!/^[0-9+\-*/%.]+$/.test(expression)) {
    input.value = "Error";
    return;
  }

  try {
    let result = eval(expression);

    if (!Number.isFinite(result)) {
      input.value = "Error";
      return;
    }

    input.value = result;
  } catch {
    input.value = "Error";
  }
}

function clearLastElement() {
  if (input.value === "Error") {
    input.value = "";
    return;
  }

  input.value = input.value.slice(0, -1);
}
