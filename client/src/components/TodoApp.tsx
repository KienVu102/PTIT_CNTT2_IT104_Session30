import React, { useState, useEffect } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import TodoFilter from "./TodoFilter";
import TodoFooter from "./TodoFooter";
import "../assets/TodoApp.css";
import axios from "axios";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const API_URL = "http://localhost:3001/todos";

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<"all" | "completed" | "active">("all");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await axios.get(API_URL);
        setTodos(response.data);
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu:", error);
      }
    };
    fetchTodos();
  }, []);

  // Validate và thêm công việc
  const addTodo = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      setError("Tên công việc không được để trống.");
      return false;
    }
    // Kiểm tra trùng tên (không phân biệt hoa thường)
    const isDuplicate = todos.some(
      (todo) => todo.title.trim().toLowerCase() === trimmed.toLowerCase()
    );
    if (isDuplicate) {
      setError("Tên công việc không được phép trùng.");
      return false;
    }
    setError("");
    // Gọi API
    const newTodo = { title: trimmed, completed: false };
    axios
      .post(API_URL, newTodo)
      .then((response) => {
        setTodos((prevTodos) => [...prevTodos, response.data]);
      })
      .catch((error) => {
        setError("Lỗi khi thêm công việc.");
        console.error("Lỗi khi thêm công việc:", error);
      });
    return true;
  };

  // Khi focus vào input thì ẩn lỗi
  const handleInputFocus = () => setError("");

  // ...giữ nguyên các hàm toggleTodo, deleteTodo, editTodo, clearCompleted, clearAll...

  const toggleTodo = async (id: number) => {
    const todoToToggle = todos.find((todo) => todo.id === id);
    if (todoToToggle) {
      const updatedTodo = {
        ...todoToToggle,
        completed: !todoToToggle.completed,
      };
      try {
        await axios.put(`${API_URL}/${id}`, updatedTodo);
        setTodos((prevTodos) =>
          prevTodos.map((todo) => (todo.id === id ? updatedTodo : todo))
        );
      } catch (error) {
        console.error("Lỗi khi cập nhật công việc:", error);
      }
    }
  };

  const deleteTodo = async (id: number) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error("Lỗi khi xóa công việc:", error);
    }
  };

  const editTodo = async (id: number, newText: string) => {
    const todoToUpdate = todos.find((todo) => todo.id === id);
    if (todoToUpdate) {
      const updatedTodo = { ...todoToUpdate, title: newText };
      try {
        await axios.put(`${API_URL}/${id}`, updatedTodo);
        setTodos((prevTodos) =>
          prevTodos.map((todo) => (todo.id === id ? updatedTodo : todo))
        );
      } catch (error) {
        console.error("Lỗi khi sửa công việc:", error);
      }
    }
  };

  const clearCompleted = async () => {
    const completedTodos = todos.filter((todo) => todo.completed);
    const deletePromises = completedTodos.map((todo) =>
      axios.delete(`${API_URL}/${todo.id}`)
    );
    try {
      await Promise.all(deletePromises);
      setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
    } catch (error) {
      console.error("Lỗi khi xóa các công việc đã hoàn thành:", error);
    }
  };

  const clearAll = async () => {
    const deletePromises = todos.map((todo) =>
      axios.delete(`${API_URL}/${todo.id}`)
    );
    try {
      await Promise.all(deletePromises);
      setTodos([]);
    } catch (error) {
      console.error("Lỗi khi xóa tất cả công việc:", error);
    }
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "active") return !todo.completed;
    return true;
  });

  return (
    <div className="todo-app">
      <h1>Quản lý công việc</h1>
      <TodoForm
        onAddTodo={addTodo}
        error={error}
        onInputFocus={handleInputFocus}
      />
      <TodoFilter currentFilter={filter} onSetFilter={setFilter} />
      <TodoList
        todos={filteredTodos}
        onToggleTodo={toggleTodo}
        onDeleteTodo={deleteTodo}
        onEditTodo={editTodo}
      />
      <TodoFooter onClearCompleted={clearCompleted} onClearAll={clearAll} />
    </div>
  );
};

export default TodoApp;
