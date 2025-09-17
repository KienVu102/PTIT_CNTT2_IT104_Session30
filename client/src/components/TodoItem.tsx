import React, { useState } from "react";
import { Modal } from "antd";
import "../assets/TodoItem.css";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

interface TodoItemProps {
  todo: Todo;
  onToggleTodo: (id: number) => void;
  onDeleteTodo: (id: number) => void;
  onEditTodo: (id: number, newTitle: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggleTodo,
  onDeleteTodo,
  onEditTodo,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(todo.title);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const [isModalVisible, setIsModalVisible] = useState(false);

  const showDeleteConfirm = () => {
    setIsModalVisible(true);
  };

  const handleDeleteConfirm = () => {
    setConfirmLoading(true);
    setTimeout(() => {
      onDeleteTodo(todo.id);
      setIsModalVisible(false);
      setConfirmLoading(false);
    }, 2000);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const handleEdit = () => {
    if (isEditing) {
      if (newTitle.trim()) {
        onEditTodo(todo.id, newTitle);
      }
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  return (
    <div className="todo-item">
      {isEditing ? (
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onBlur={handleEdit}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleEdit();
          }}
          autoFocus
        />
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggleTodo(todo.id)}
          />
          <span
            style={{ textDecoration: todo.completed ? "line-through" : "none" }}
          >
            {todo.title}
          </span>
        </>
      )}
      <button onClick={handleEdit}>{isEditing ? "✓" : "✏️"}</button>
      <button onClick={showDeleteConfirm}>🗑️</button>

      <Modal
        title="Xác nhận xóa"
        open={isModalVisible}
        onOk={handleDeleteConfirm}
        onCancel={handleCancel}
        okText="Xóa"
        cancelText="Hủy"
        confirmLoading={confirmLoading}
        okButtonProps={{ danger: true }}
      >
        <p>Bạn có chắc chắn muốn xóa công việc "{todo.title}" không?</p>
      </Modal>
    </div>
  );
};

export default TodoItem;
