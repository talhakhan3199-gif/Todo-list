
const Input = document.querySelector("#T-input");
const ul = document.querySelector("#all-todo");

function addtask(event) {
    event.preventDefault();

    const task = Input.value;

    ul.innerHTML += `
        <li>
            <input type="radio">
            <span>${task}</span>
        </li>
    `;

    Input.value = "";
}

function clearall() {
    ul.innerHTML = "";
}