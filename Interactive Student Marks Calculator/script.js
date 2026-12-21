function calculate(marks) {
  const total = marks.reduce((sum, m) => sum + m, 0);
  return { total, percentage: total / marks.length };
}

function getGrade(p) {
  if (p >= 90) return "A+";
  else if (p >= 80) return "A";
  else if (p >= 70) return "B";
  else if (p >= 60) return "C";
  else if (p >= 40) return "D";
  return "F";
}

document.getElementById("btn").addEventListener("click", () => {
  const out = document.getElementById("result");
  const name = document.getElementById("name").value.trim();
  const raw = [...document.querySelectorAll(".mark")].map(i => i.value);
  const marks = raw.map(Number);

  if (!name) { out.textContent = "Enter the student name."; return; }
  if (raw.some(v => v === "") || marks.some(m => m < 0 || m > 100)) {
    out.textContent = "Enter all five marks between 0 and 100.";
    return;
  }

  const { total, percentage } = calculate(marks);
  out.textContent = `Name: ${name}\nTotal: ${total} / 500\nPercentage: ${percentage.toFixed(2)}%\nGrade: ${getGrade(percentage)}`;
});