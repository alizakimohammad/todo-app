import {
    input,
    button,
    list,
    searchInput,
    allBtn,
    doneBtn,
    activeBtn
} from '../elements.js';
import { loadTodos, saveTodos } from './storage.js';
import createTodoElement from './render.js';

let todos = loadTodos();



const renderTodos = (todoList = todos) => {
    list.innerHTML = "";

    todoList.forEach(todo => {
        const { li, span, editBtn, deleteBtn } = createTodoElement(todo);
        deleteBtn.addEventListener('click', () => {
            todos = todos.filter(item => item.id !== todo.id);
            saveTodos(todos);
            renderTodos();
        })

        editBtn.addEventListener('click', () => {
            const newText = prompt('متن جدید را وارد کنید', todo.text);
            if (newText === null) return;

            const text = newText.trim();
            if (text === '') return;

            todo.text = text;
            saveTodos(todos);
            renderTodos();
        });
        span.addEventListener('click', () => {
            todo.done = !todo.done;
            saveTodos(todos);
            renderTodos();

        })
    });
}
const searchHandler = event => {
    const searchText = event.target.value.trim().toLowerCase();
    if (searchText === "") {
        renderTodos();
        return;
    }
    const filteredTodos = todos.filter(todo => {
        return todo.text.toLowerCase().includes(searchText);
    });
    renderTodos(filteredTodos);
}

const clickHandler = () => {
    const text = input.value;

    if (text.trim() === "") return;

    const todo = {
        id: Date.now(),
        text,
        done: false
    };

    todos.push(todo);

    saveTodos(todos);

    renderTodos();

    input.value = "";
};
button.addEventListener('click', clickHandler);
input.addEventListener('keydown', event => {
    if (event.key === "Enter") {
        clickHandler();
    }
});
searchInput.addEventListener('input', searchHandler);
renderTodos();

allBtn.addEventListener('click', () => {
    renderTodos();
})
doneBtn.addEventListener('click', () => {
    const doneTodos = todos.filter(todo => {
        return todo.done
    });
    renderTodos(doneTodos);
})

activeBtn.addEventListener('click', () => {
    const activeTodos = todos.filter(todo => {
        return !todo.done
    });
    renderTodos(activeTodos);
});
