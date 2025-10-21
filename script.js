async function loadStudents() {
  const response = await fetch("https://raw.githubusercontent.com/alo-for/nextt/main/telegram_bot/students.json");
  const data = await response.json();
  const tbody = document.querySelector("#studentsTable tbody");
  tbody.innerHTML = "";
  data.forEach(student => {
    const row = `
      <tr>
        <td>${student.name}</td>
        <td>${student.department}</td>
        <td>${student.stage}</td>
        <td>${student.age}</td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}
window.onload = loadStudents;