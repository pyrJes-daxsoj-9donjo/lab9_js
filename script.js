// Получаем элементы со страницы
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');

// Функция для создания новой задачи
function createTask(text) {
    // Создаём элементы
    const li = document.createElement('li');
    const span = document.createElement('span');
    const deleteBtn = document.createElement('button');

    // Наполняем их содержимым
    span.textContent = text;
    deleteBtn.textContent = 'Удалить';
    deleteBtn.classList.add('delete-btn');

    // Добавляем кнопку удаления
    deleteBtn.addEventListener('click', function() {
        li.remove(); // удаляем элемент
    });

    // Собираем всё вместе
    li.appendChild(span);
    li.appendChild(deleteBtn);

    return li;
}

// Обработчик кнопки "Добавить"
addButton.addEventListener('click', function() {
    // Получаем текст из поля и убираем пробелы
    const taskText = taskInput.value.trim();

    // Проверяем, не пустой ли текст
    if (taskText === '') {
        alert('Введите задачу!');
        return;
    }

    // Создаём новую задачу
    const newTask = createTask(taskText);

    // Добавляем в список
    taskList.appendChild(newTask);

    // Очищаем поле ввода
    taskInput.value = '';
});

// Добавляем возможность нажимать Enter вместо кнопки
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addButton.click();
    }
});