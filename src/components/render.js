import {
    list
} from '../elements.js';
import { loadTodos, saveTodos } from './storage.js';

export const createTodoElement = todo => {

    const li = document.createElement('li');
    const deleteBtn = document.createElement('button');
    const span = document.createElement('span');
    const editBtn = document.createElement('button');

    // delete button 
    deleteBtn.textContent = 'حذف';
    editBtn.textContent = 'ویرایش';
    span.textContent = todo.text;
    
    deleteBtn.classList.add("delete-btn");
    editBtn.classList.add("edit-btn");

    li.append(span, editBtn, deleteBtn);
    list.appendChild(li);

    if (todo.done) {
        span.classList.add('done');
    }

    return { li, list, span, editBtn, deleteBtn };
}

export default createTodoElement;