const taskInput = document.getElementById('task');
const addBtn = document.getElementById('add');
const list = document.getElementById('list');

// Add new task
addBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (text === '') return;

  const li = document.createElement('li');
  li.innerHTML = `
    <span>${text}</span>
    <button class="doneBtn">✔ Done </button>
    <button class="editBtn">✏️ Edit</button>
    <button class="delBtn">❌ Del</button>
  `;
  list.appendChild(li);
  taskInput.value = '';
});

// Handle Done, Edit, Delete
list.addEventListener('click', (e) => {
  const li = e.target.parentElement;

  // Mark done
  if (e.target.classList.contains('doneBtn')) {
    li.classList.toggle('done');
  }

  // Delete task
  else if (e.target.classList.contains('delBtn')) {
    li.remove();
  }

  // Edit task
  else if (e.target.classList.contains('editBtn')) {
    const span = li.querySelector('span');
    const newText = prompt('Edit your task:', span.textContent);
    if (newText !== null && newText.trim() !== '') {
      span.textContent = newText.trim();
    }
  }
});