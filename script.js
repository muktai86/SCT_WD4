document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    addTaskBtn.addEventListener('click', addTask);

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') return;

        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span>${taskText}</span>
            <div>
                <button class="completeBtn">Complete</button>
                <button class="editBtn">Edit</button>
                <button class="deleteBtn">Delete</button>
            </div>
        `;
        taskList.appendChild(listItem);
        taskInput.value = '';

        // Add event listeners for buttons
        listItem.querySelector('.completeBtn').addEventListener('click', () => {
            listItem.querySelector('span').classList.toggle('completed');
        });

        listItem.querySelector('.editBtn').addEventListener('click', () => {
            const currentText = listItem.querySelector('span').textContent;
            const newText = prompt('Edit task:', currentText);
            if (newText !== null && newText.trim() !== '') {
                listItem.querySelector('span').textContent = newText.trim();
            }
        });

        listItem.querySelector('.deleteBtn').addEventListener('click', () => {
            taskList.removeChild(listItem);
        });
    }
});