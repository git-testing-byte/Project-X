document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');

    addBtn.addEventListener('click', () => {
        const taskText = taskInput.value.trim();
        
        if (taskText !== "") {
            const li = document.createElement('li');
            li.textContent = taskText;
            
            // Add a click-to-remove feature
            li.addEventListener('click', () => li.remove());
            
            taskList.appendChild(li);
            taskInput.value = ""; // Clear input
        }
    });

    // Allow pressing "Enter" to add a task
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addBtn.click();
    });
});