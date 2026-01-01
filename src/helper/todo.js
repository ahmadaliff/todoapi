let todos = [];
let currentId = 1;
const nextId = () => currentId++;

export const createHelper = ({ title, status }) => {
  const todo = {
    id: nextId(),
    title,
    status,
  };
  todos.push(todo);
  return todo;
};

export const getAllHelper = (status) => {
  return status ? todos.filter((t) => t.status === status) : todos;
};

export const updateStatusHelper = (id, status) => {
  const todo = todos.find((t) => t.id === id);
  if (!todo) throw new Error("Todo not found");
  todo.status = status;
  return todo;
};

export const removeHelper = (id) => {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) throw new Error("Todo not found");
  todos.splice(index, 1);
};
