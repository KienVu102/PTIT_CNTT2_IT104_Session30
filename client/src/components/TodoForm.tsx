import React, { useState, useRef, type FormEvent } from "react";
import "../assets/TodoForm.css";

interface TodoFormProps {
  onAddTodo: (text: string) => boolean; // trả về true nếu thành công, false nếu lỗi
  error: string;
  onInputFocus?: () => void;
}

const TodoForm: React.FC<TodoFormProps> = ({
  onAddTodo,
  error,
  onInputFocus,
}) => {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = onAddTodo(text);
    if (ok) {
      setText("");
      inputRef.current?.focus();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form" id="todo-form">
      <input
        type="text"
        placeholder="Nhập tên công việc"
        value={text}
        onChange={(e) => setText(e.target.value)}
        id="todo-input"
        ref={inputRef}
        className={error ? "error" : ""}
        onFocus={onInputFocus}
      />
      {error && <div className="error-message">{error}</div>}
      <button type="submit" id="add-button">
        Thêm công việc
      </button>
    </form>
  );
};

export default TodoForm;
