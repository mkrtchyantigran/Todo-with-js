
let todos = [  ]

const input = document.getElementById("input");
const btn = document.getElementById("btn");

const todoList = document.getElementById("todo-list");


btn.addEventListener("click", () => {

  const title = input.value;

  if(title.trim() === "") {
    return alert("you need type your task")
    
  }

  const newTodo = {
    id:todos.id + 1,
    title: title,
    isCompleted: false,
  } 

 todos.push(newTodo);

 renderTodoTist(newTodo);

 input.value = "";

})

function renderTodoTist(todo) {

  const todoDiv = document.createElement("div");

  todoDiv.classList.add("TodoObject")

  todoDiv.setAttribute("todo-id", todo.id)

  const checkbox = document.createElement("input");
  checkbox.setAttribute("type", "checkbox")
  checkbox.checked = todo.isCompleted;

  const textTaskSpan = document.createElement("span")
  textTaskSpan.classList.add("text")
  textTaskSpan.textContent = todo.title;


  const DeleteTodoBtn = document.createElement("button");
  DeleteTodoBtn.classList.add("delete");
  DeleteTodoBtn.textContent = "delete";


  todoDiv.appendChild(checkbox)
  todoDiv.appendChild(textTaskSpan)
  todoDiv.appendChild(DeleteTodoBtn)

  todoList.appendChild(todoDiv)
}

todoList.addEventListener("click", (e) => {
  
  if(e.target.classList.contains("delete")) {
    
    const todoDiv = e.target.closest(".TodoObject")
    const DeleteId = parseInt(todoDiv.dataset.id);

    todoDiv.remove();

    todos = todos.filter(todo => todo.id !== DeleteId);
  }
})



