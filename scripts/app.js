document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const addBtn = document.getElementById("addBtn");
  const taskList = document.getElementById("taskList");

  addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if (taskText !== "") {
      const li = document.createElement("li");

      // 1. Create the task content structure
      li.innerHTML = `
                <span>${taskText}</span>
                <button class="remove-btn">&times;</button>
            `;

      // 2. Attach the removal event specifically to the new button
      const removeBtn = li.querySelector(".remove-btn");
      removeBtn.addEventListener("click", () => {
        li.remove();
      });

      taskList.appendChild(li);
      taskInput.value = "";
    }
  });

  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addBtn.click();
  });
});
