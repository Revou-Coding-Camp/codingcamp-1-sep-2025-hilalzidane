///Variables to store todo items
let todoList = [];

function validateInput() {
    const todoInput = document.getElementById('todo-input').value;
    const todoDateInput = document.getElementById('todo-date-input').value;

    if (todoInput === "" || todoDateInput === "") {
        alert("Please fill in both the task and due date.");
    } else {
        addTodo(todoInput, todoDateInput);
    }

}

function addTodo(todo, dueDate) {
    // Add new todo item to the list
    const todoItem = {
        task: todo,
        dueDate: dueDate,
        completed: false
    };
    todoList.push(todoItem);
    renderTodoList();

}

function deleteAllTodos(){
    // Clear the todo list array
    todoList = [];
    renderTodoList();
}

function filterTodos() {
    const keyword = document.getElementById('filter-input').value.toLowerCase();
    const showCompleted = document.getElementById('filter-completed').checked;

    let filteredList = todoList.filter(item => {
        const matchKeyword = item.task.toLowerCase().includes(keyword);
        const matchCompleted = showCompleted ? item.completed : true;
        return matchKeyword && matchCompleted;
    });

    renderTodoList(filteredList);
}

function renderTodoList(list = todoList) {
    const todoListContainer = document.getElementById('todo-list');
    todoListContainer.innerHTML = '';

    if (list.length === 0) {
        todoListContainer.innerHTML = '<p>No tasks found.</p>';
        return;
    }

    list.forEach((item, index) => {
        const listItem = document.createElement('li');
        listItem.className = 'todo-item';
        listItem.innerHTML = `
            <span${item.completed ? ' style="text-decoration: line-through; color: gray;"' : ''}>
                ${item.task} - Due: ${item.dueDate}
                ${item.completed
                    ? `<strong style='cursor:pointer; color:green; margin-left:12px;' onclick='toggleComplete(${index})'> (Selesai)</strong>`
                    : `<span style='cursor:pointer; color:blue; margin-left:12px;' onclick='toggleComplete(${index})'> Selesai</span>`}
            </span>
            <button onclick="deleteTodo(${index})" class="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded ml-2 transition duration-200">Delete</button>
        `;
        todoListContainer.appendChild(listItem);
    });
}

// Fungsi untuk menandai todo sebagai selesai atau belum
// Fungsi untuk menghapus todo berdasarkan index
function deleteTodo(index) {
    todoList.splice(index, 1);
    renderTodoList();
}
function toggleComplete(index) {
    todoList[index].completed = !todoList[index].completed;
    renderTodoList();
}