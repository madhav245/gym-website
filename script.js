const bmiForm = document.getElementById("bmi-form");
const bmiResult = document.getElementById("bmi-result");
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "Dark Mode";
  }

  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
      themeToggle.textContent = "Dark Mode";
      localStorage.setItem("theme", "light");
    } else {
      themeToggle.textContent = "Light Mode";
      localStorage.setItem("theme", "dark");
    }
  });
}

if (bmiForm && bmiResult) {
  bmiForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const weight = parseFloat(document.getElementById("weight").value);
    const heightCm = parseFloat(document.getElementById("height").value);

    if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
      bmiResult.textContent = "Please enter valid weight and height.";
      return;
    }

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);
    let category = "Normal";

    if (bmi < 18.5) {
      category = "Underweight";
    } else if (bmi >= 25 && bmi < 30) {
      category = "Overweight";
    } else if (bmi >= 30) {
      category = "Obese";
    }

    bmiResult.textContent = `Your BMI is ${bmi.toFixed(1)} (${category}).`;
  });
}
