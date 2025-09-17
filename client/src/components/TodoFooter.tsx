import React from "react";
import "../assets/TodoFooter.css";

interface TodoFooterProps {
  onClearCompleted: () => void;
  onClearAll: () => void;
}

const TodoFooter: React.FC<TodoFooterProps> = ({
  onClearCompleted,
  onClearAll,
}) => {
  return (
    <div className="todo-footer">
      <button onClick={onClearCompleted}>Xóa công việc hoàn thành</button>
      <button onClick={onClearAll}>Xóa tất cả công việc</button>
    </div>
  );
};

export default TodoFooter;
