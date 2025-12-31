const input = document.getElementById('taskInput');
const button = document.getElementById('addbtn');
const list = document.getElementById('taskList');

button.addEventListener('click', () => {
    const taskText = input.value;
})
 if (taskText !== "") {
    const li =document.createElement('li');
    li.textContent = taskText;
 

 const deleteBtn = document.createElement('button');
 deleteBtn.textContent = "X";
 deleteBtn.onclick = () => li.remove();

 li.appendChild(deleteBtn);
 list.appendChild(li);

 input.value = "";
 }