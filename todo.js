let todoItemContainerElement = document.getElementById("todoItemContainer");
let addButtonElement = document.getElementById("addButton");
let saveButtonElement = document.getElementById("saveButton");


function getTodoListFromLocalStroage() {
    let stringifiedTodoList = localStorage.getItem("todoList");
    let parsedTodoList = JSON.parse(stringifiedTodoList);

    if (parsedTodoList === null) {
        return [];
    } else {
        return parsedTodoList;
    }
}



let todoList = getTodoListFromLocalStroage();

let todoCount = todoList.length;

function onTodoStatusChange(checkboxId, labelId, todoId) {
    let checkboxElement = document.getElementById(checkboxId);
    let labelElement = document.getElementById(labelId);
    labelElement.classList.toggle("checked");

    let index = todoList.findIndex(function(eachItem) {
        let id = "todo" + eachItem.no;
        if (id === todoId) {
            return true;
        } else {
            return false;
        }
    });
    let todoItem = todoList[index];
    if (todoItem.isChecked === true) {
        todoItem.isChecked = false;
    } else {
        todoItem.isChecked = true;
    }
}

function onclickedDelete(todoId) {
    let todoElement = document.getElementById(todoId);
    todoItemContainerElement.removeChild(todoElement);

    let index = todoList.findIndex(function(eachItem) {
        let id = "todo" + eachItem.no;
        if (id === todoId) {
            return true;
        } else {
            return false;
        }
    });
    todoList.splice(index, 1);
}


function createAndAppend(todo) {
    let labelId = "label" + todo.no;
    let checkboxId = "myCheckbox" + todo.no;
    let todoId = "todo" + todo.no;

    let todoElement = document.createElement("li");
    todoElement.classList.add("d-flex", "flex-row", "todo-item-container");
    todoElement.id = todoId;
    todoItemContainerElement.appendChild(todoElement);

    let checkboxElement = document.createElement("input");
    checkboxElement.type = "checkbox";
    checkboxElement.id = checkboxId;
    checkboxElement.onclick = function() {
        onTodoStatusChange(checkboxId, labelId, todoId);
    }
    checkboxElement.classList.add("checkbox-input");
    checkboxElement.checked = todo.isChecked;
    todoElement.appendChild(checkboxElement);

    let labelContainerElement = document.createElement("div");
    labelContainerElement.classList.add("d-flex", "flex-row", "label-container");
    todoElement.appendChild(labelContainerElement);


    let labelElement = document.createElement("label");
    labelElement.setAttribute("for", checkboxId);
    labelElement.classList.add("checkbox-label");
    labelElement.textContent = todo.text;
    labelElement.id = labelId;
    labelContainerElement.appendChild(labelElement);
    if (todo.isChecked === true) {
        labelElement.classList.add("checked");
    } else {
        labelElement.classList.remove("checked");
    }

    let deleteIconContainerElement = document.createElement("div");
    deleteIconContainerElement.classList.add("delete-icon-container");
    labelContainerElement.appendChild(deleteIconContainerElement);

    let deleteIconElement = document.createElement("i");
    deleteIconElement.classList.add("fas", "fa-trash-alt", "delete-icon");
    deleteIconElement.onclick = function() {
        onclickedDelete(todoId);
    }
    deleteIconContainerElement.appendChild(deleteIconElement);
}
addButtonElement.onclick = function() {
    let userInputElement = document.getElementById("userInput");
    let topic = userInputElement.value;
    todoCount = todoCount + 1;
    if (topic === "") {
        alert("enter valid text");
        return;
    }
    let todoObj = {
        text: topic,
        no: todoCount,
        isChecked: false
    };
    todoList.push(todoObj);
    createAndAppend(todoObj);
    userInputElement.value = "";
}

for (let todo of todoList) {
    createAndAppend(todo);
}

saveButtonElement.onclick = function() {
    localStorage.setItem("todoList", JSON.stringify(todoList));
}