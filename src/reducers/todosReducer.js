import { v4 as uuidv4 } from "uuid";

export default function todosReducer(currentTodos, action) {
  switch (action.type) {
    case "added": {
      if (!action.payload.title.trim()) return;
      const newTodo = {
        id: uuidv4(),
        title: action.payload.title,
        details: action.payload.details,
        isCompleted: false,
      };
      const updatedTodos = [...currentTodos, newTodo];
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }
    case "deleted": {
      const updatedTodos = currentTodos.filter(
        (d) => d.id !== action.payload.id
      );
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }
    case "update": {
      const updatedTodos = currentTodos.map((u) => {
        const editTodos = action.payload;
        if (u.id === editTodos.id) {
          return { ...u, title: editTodos.title, details: editTodos.details };
        } else {
          return u;
        }
      });
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }
    case "get": {
      const storageTodo = JSON.parse(localStorage.getItem("todos")) ?? [];
      return storageTodo;
    }
    case "done": {
      const updatedTodos = currentTodos.map((c) => {
        if (c.id === action.payload.id) {
          return { ...c, isCompleted: !c.isCompleted };
        }
        return c;
      });
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }
    default: {
      throw Error("unknown action" + action.type);
    }
  }
}
