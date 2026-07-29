// Función para añadir nuevos pasos dinámicamente a la tabla
function addFlowRow() {
  const tableBody = document.querySelector("#flowTable tbody");
  const rowCount = tableBody.rows.length + 1;

  const newRow = document.createElement("tr");

  newRow.innerHTML = `
    <td class="step-num">${rowCount}</td>
    <td><textarea rows="2" placeholder="Acción del actor..."></textarea></td>
    <td><textarea rows="2" placeholder="Respuesta del sistema..."></textarea></td>
  `;

  tableBody.appendChild(newRow);
}