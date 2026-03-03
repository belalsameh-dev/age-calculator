// ============== Selectors ==============
const dateInput = document.querySelector("#birthDate");
const calculateBtn = document.querySelector(".btn");
const yearsEl = document.querySelector("#years");
const monthsEl = document.querySelector("#months");
const daysEl = document.querySelector("#days");

// ============== Functions ==============
function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function calculateAge() {
  const value = dateInput.value;

  if (!value) {
    alert("Please select your birth date first!");
    return;
  }

  const today = new Date();
  const birthDate = new Date(value);

  if (birthDate > today) {
    alert("Birth date cannot be in the future!");
    return;
  }

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    const previousMonthDays = getDaysInMonth(
      today.getFullYear(),
      today.getMonth(),
    );
    days += previousMonthDays;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  yearsEl.textContent = years;
  monthsEl.textContent = months;
  daysEl.textContent = days; 
}

// ============== Events ==============
calculateBtn.addEventListener("click", calculateAge);

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    calculateAge();
  }
});
